// Fast data and physics checks. No npm, no browser needed: run `node tests/unit-tests.mjs`.
import assert from 'node:assert/strict';
import { MACHINE_ORDER, MACHINES } from '../js/core/machines.js';
import { LESSONS, getLesson } from '../js/lessons/index.js';
import {
  BASE_PUZZLE_ORDER,
  EXTRA_PUZZLES,
  PUZZLES,
  getPuzzle,
  getUnlockRequirement,
  isPuzzleUnlocked,
  PUZZLE_MAP,
} from '../js/puzzles/puzzleData.js';
import { checkSetup, hasSetupChoice, setupSpots } from '../js/puzzles/setupRules.js';
import {
  EFFORT_TYPES,
  LOAD_OPTIONS,
  MAX_MACHINES,
  addMachine,
  computeContraption,
  defaultConfigId,
  formatBoost,
  formatDistance,
  formatNewtons,
  getConfigs,
  machineMA,
  makeMachine,
  normalizeMachines,
  rampMA,
  removeMachineAt,
  setMachineConfig,
} from '../js/builder/physics.js';
import {
  applyBuilderReward,
  applyLessonReward,
  applyPuzzleReward,
  buyOrEquipAvatarItem,
  starsForTries,
} from '../js/rewards/rewards.js';
import { AVATAR_COLORS, AVATAR_HATS, AVATAR_CHARACTERS, AVATAR_ITEMS, avatarItemPreview, avatarSVG, ownsAvatarItem } from '../js/rewards/avatar.js';
import { BADGES, evaluateBadges } from '../js/rewards/badges.js';
import { badgeArt } from '../js/rewards/badgeArt.js';
import { SHOP_ITEMS } from '../js/rewards/shop.js';
import { buildReport } from '../js/profiles/report.js';
import * as gate from '../js/profiles/gate.js';

let passed = 0;
const failures = [];
function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`ok ${passed} - ${name}`);
  } catch (err) {
    failures.push({ name, message: err.message });
    console.error(`FAIL - ${name}\n      ${err.message}`);
  }
}
const close = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} is not close to ${b}`);

/* ---------- Lessons ---------- */

test('there are twelve lessons, two per simple machine', () => {
  assert.equal(LESSONS.length, 12);
  for (const id of MACHINE_ORDER) assert.ok(getLesson(id), `missing lesson ${id}`);
  for (const id of MACHINE_ORDER) {
    const series = LESSONS.filter((l) => (l.machineId || l.id) === id);
    assert.equal(series.length, 2, `${id} should have 2 lessons`);
  }
});

test('every lesson has three teaching slides, art, and a 3-question quiz', () => {
  for (const lesson of LESSONS) {
    assert.ok(lesson.slides.length >= 3 && lesson.slides.length <= 6, `${lesson.id} slides`);
    for (const slide of lesson.slides) {
      assert.ok(slide.title.length > 4);
      assert.ok(slide.text.length > 30);
      assert.equal(typeof slide.art, 'function');
      const svg = slide.art();
      assert.ok(svg.includes('<svg') && svg.includes('viewBox="0 0 320 200"'), `${lesson.id}/${slide.id} art`);
    }
    assert.ok(lesson.quiz.length === 3 || lesson.quiz.length === 5, `${lesson.id} quiz length`);
    for (const q of lesson.quiz) {
      assert.equal(q.options.length, 3, `${lesson.id} options`);
      assert.ok(q.answer >= 0 && q.answer < q.options.length, `${lesson.id} answer index`);
      assert.equal(new Set(q.options).size, 3, `${lesson.id} unique options`);
      assert.ok(q.explain.length > 15);
    }
  }
});

/* ---------- Puzzles ---------- */

test('there are eighteen puzzles: a first puzzle and two extra levels per machine, with a teach-first concept', () => {
  assert.equal(BASE_PUZZLE_ORDER.length, 6);
  assert.equal(EXTRA_PUZZLES.length, 12);
  assert.equal(PUZZLES.length, 18);
  assert.deepEqual([...BASE_PUZZLE_ORDER.map((p) => p.machineId)].sort(), [...MACHINE_ORDER].sort());
  for (const id of MACHINE_ORDER) {
    const series = PUZZLES.filter((p) => p.machineId === id);
    assert.equal(series.length, 3, `${id} should have 3 levels`);
    assert.equal(series[0].id, BASE_PUZZLE_ORDER.find((p) => p.machineId === id).id, `${id} first puzzle stays first`);
  }
  assert.equal(new Set(PUZZLES.map((p) => p.id)).size, 18, 'puzzle ids are unique');
  for (const puzzle of PUZZLES) {
    assert.ok(PUZZLE_MAP[puzzle.id] && getPuzzle(puzzle.id));
    assert.ok(puzzle.conceptTitle.length > 10);
    assert.ok(puzzle.conceptText.length > 60);
    assert.ok(puzzle.remember.length > 10);
    assert.ok(puzzle.hint.length > 10);
    assert.ok(puzzle.explanation.length > 20);
    assert.ok(puzzle.slot.x > 0 && puzzle.slot.x < 360, `${puzzle.id} slot x`);
    assert.ok(puzzle.slot.y > 0 && puzzle.slot.y < 240, `${puzzle.id} slot y`);
    assert.ok(MACHINES[puzzle.machineId], `${puzzle.id} machine meta`);
  }
});

test('every puzzle scene draws SVG and contains the animation group for its machine', () => {
  const animClass = {
    lever: 'anim-lever',
    pulley: 'anim-pulley',
    'wheel-axle': 'anim-wheels',
    'inclined-plane': 'anim-ramp',
    wedge: 'anim-wedge',
    screw: 'anim-screw',
  };
  for (const puzzle of PUZZLES) {
    const svg = puzzle.scene().trim();
    assert.ok(svg.startsWith('<svg') && svg.includes('viewBox="0 0 360 240"'), `${puzzle.id} svg`);
    assert.ok(svg.includes(animClass[puzzle.machineId]), `${puzzle.id} has ${animClass[puzzle.machineId]}`);
    assert.ok(svg.includes('aria-label='), `${puzzle.id} aria label`);
    assert.ok(svg.includes('</svg>'), `${puzzle.id} closes svg`);
  }
});

test('extra levels unlock in order after the first puzzle of their machine', () => {
  const profile = { puzzles: {} };
  for (const id of MACHINE_ORDER) {
    const series = PUZZLES.filter((p) => p.machineId === id);
    assert.equal(isPuzzleUnlocked(profile, series[0].id), true, `${series[0].id} is always open`);
    assert.equal(isPuzzleUnlocked(profile, series[1].id), false, `${series[1].id} waits for level 1`);
    assert.equal(isPuzzleUnlocked(profile, series[2].id), false, `${series[2].id} waits for level 2`);
    assert.equal(getUnlockRequirement(series[1].id).id, series[0].id);
    assert.equal(getUnlockRequirement(series[2].id).id, series[1].id);
    assert.equal(getUnlockRequirement(series[0].id), null);
  }
  // Solving level 1 opens level 2 only, and solving level 2 opens level 3.
  profile.puzzles['log-jam'] = { solved: true };
  assert.equal(isPuzzleUnlocked(profile, 'stone-lift'), true);
  assert.equal(isPuzzleUnlocked(profile, 'high-step'), false);
  assert.equal(isPuzzleUnlocked(profile, 'well-wishes'), true, 'other machines are unaffected');
  profile.puzzles['stone-lift'] = { solved: true };
  assert.equal(isPuzzleUnlocked(profile, 'high-step'), true);
  assert.equal(getUnlockRequirement('stone-lift').id, 'log-jam');
});

test('every extra level: wrong machine fails, wrong setup fails, the right setup passes', () => {
  for (const puzzle of EXTRA_PUZZLES) {
    assert.equal(hasSetupChoice(puzzle), true, `${puzzle.id} has a setup choice`);
    const spots = setupSpots(puzzle);
    assert.ok(spots.length >= 2 && spots.length <= 4, `${puzzle.id} offers 2 to 4 spots`);
    const rightSpots = spots.map((spot, i) => (spot.correct ? i : -1)).filter((i) => i >= 0);
    assert.equal(rightSpots.length, 1, `${puzzle.id} has exactly one right spot`);
    const rightIndex = rightSpots[0];
    assert.equal(puzzle.slot.x, spots[rightIndex].x, `${puzzle.id} slot matches the right spot`);
    assert.equal(puzzle.slot.y, spots[rightIndex].y, `${puzzle.id} slot matches the right spot`);
    // Wrong machine on the right spot fails.
    for (const machineId of MACHINE_ORDER) {
      if (machineId === puzzle.machineId) continue;
      const wrongMachine = checkSetup(puzzle, machineId, rightIndex);
      assert.equal(wrongMachine.ok, false, `${puzzle.id} rejects ${machineId}`);
      assert.equal(wrongMachine.reason, 'machine');
    }
    // Right machine on a wrong spot fails with a friendly message that explains the idea.
    for (const i of spots.map((_, index) => index)) {
      if (i === rightIndex) continue;
      assert.equal(spots[i].correct, false, `${puzzle.id} spot ${i} is not correct`);
      assert.ok(String(spots[i].fail || '').length > 30, `${puzzle.id} spot ${i} explains why it fails`);
      const wrongSpot = checkSetup(puzzle, puzzle.machineId, i);
      assert.equal(wrongSpot.ok, false, `${puzzle.id} rejects spot ${i}`);
      assert.equal(wrongSpot.reason, 'setup');
      assert.equal(wrongSpot.message, spots[i].fail);
    }
    // The right machine on the right spot passes.
    const win = checkSetup(puzzle, puzzle.machineId, rightIndex);
    assert.equal(win.ok, true, `${puzzle.id} solves with the right setup`);
    assert.equal(win.reason, 'solve');
  }
  // First puzzles keep the single-spot rule.
  for (const puzzle of BASE_PUZZLE_ORDER) {
    assert.equal(hasSetupChoice(puzzle), false);
    assert.equal(setupSpots(puzzle).length, 1);
    assert.equal(checkSetup(puzzle, puzzle.machineId, 0).ok, true);
    const wrong = MACHINE_ORDER.find((m) => m !== puzzle.machineId);
    assert.equal(checkSetup(puzzle, wrong, 0).ok, false);
  }
});

/* ---------- Physics ---------- */

test('no machine means a direct lift: 20 N load needs 20 N effort', () => {
  const r = computeContraption({ machines: [], loadN: 20, effortN: 10, effortType: 'push' });
  assert.equal(r.steps.length, 0);
  close(r.effortNeededN, 20);
  close(r.totalMA, 1);
  close(r.effortDistanceM, 1);
  assert.equal(r.success, false);
});

test('adding any one machine with its default setup succeeds with 10 N for a 20 N crate', () => {
  for (const id of MACHINE_ORDER) {
    const r = computeContraption({ machines: [makeMachine(id)], loadN: 20, effortN: 10, effortType: 'pull' });
    assert.equal(r.success, true, `${id} should succeed`);
    assert.ok(r.effortNeededN <= 10 + 1e-9, `${id} needed ${r.effortNeededN}`);
    assert.ok(r.totalMA > 1, `${id} boost ${r.totalMA}`);
    assert.equal(r.steps.length, 1);
  }
});

test('documented mechanical advantages are real physics values', () => {
  close(machineMA('lever', 'middle'), 1);
  close(machineMA('lever', 'near-load'), 2);
  close(machineMA('lever', 'very-near'), 3);
  close(machineMA('pulley', 'fixed'), 1, 1e-9);
  close(machineMA('pulley', 'movable'), 2);
  close(machineMA('wheel-axle', 'small'), 2);
  close(machineMA('wheel-axle', 'big'), 3);
  close(machineMA('inclined-plane', 'steep'), rampMA(45));
  close(machineMA('inclined-plane', 'medium'), rampMA(30));
  close(machineMA('inclined-plane', 'gentle'), rampMA(20));
  close(rampMA(30), 2, 1e-9);
  close(rampMA(20), 2.9238044, 1e-6);
  close(machineMA('wedge', 'wide'), 2);
  close(machineMA('wedge', 'sharp'), 4);
  close(machineMA('screw', 'wide-thread'), 3);
  close(machineMA('screw', 'fine-thread'), 6);
});

test('a movable pulley halves the push and doubles the pull distance', () => {
  const movable = computeContraption({ machines: [{ type: 'pulley', config: 'movable' }], loadN: 20, effortN: 10 });
  close(movable.effortNeededN, 10);
  close(movable.totalMA, 2);
  close(movable.effortDistanceM, 2);
  assert.equal(movable.success, true);
  const fixed = computeContraption({ machines: [{ type: 'pulley', config: 'fixed' }], loadN: 20, effortN: 10 });
  close(fixed.effortNeededN, 20);
  close(fixed.totalMA, 1);
  close(fixed.effortDistanceM, 1);
  assert.equal(fixed.success, false);
  assert.match(fixed.steps[0].fact, /direction only/i);
});

test('a ramp makes lifting easier but longer: gentle is easier and longer than steep', () => {
  const gentle = computeContraption({ machines: [{ type: 'inclined-plane', config: 'gentle' }], loadN: 30, effortN: 20 });
  const steep = computeContraption({ machines: [{ type: 'inclined-plane', config: 'steep' }], loadN: 30, effortN: 20 });
  assert.ok(gentle.effortNeededN < steep.effortNeededN);
  assert.ok(gentle.effortDistanceM > steep.effortDistanceM);
  close(gentle.effortNeededN, 30 / rampMA(20));
  close(steep.effortNeededN, 30 / rampMA(45));
  assert.equal(gentle.success, true);
});

test('forces multiply through a chain and effort distance grows by the same total MA', () => {
  const twoPulleys = computeContraption({
    machines: [
      { type: 'pulley', config: 'movable' },
      { type: 'pulley', config: 'movable' },
    ],
    loadN: 20,
    effortN: 5,
  });
  close(twoPulleys.totalMA, 4);
  close(twoPulleys.effortNeededN, 5);
  close(twoPulleys.effortDistanceM, 4);
  assert.equal(twoPulleys.success, true);
  const notEnough = computeContraption({
    machines: [
      { type: 'pulley', config: 'movable' },
      { type: 'pulley', config: 'movable' },
    ],
    loadN: 20,
    effortN: 4,
  });
  assert.equal(notEnough.success, false);
  const triple = computeContraption({
    machines: [
      { type: 'screw', config: 'fine-thread' },
      { type: 'wedge', config: 'sharp' },
      { type: 'inclined-plane', config: 'gentle' },
    ],
    loadN: 20,
    effortN: 1,
  });
  close(triple.totalMA, 6 * 4 * rampMA(20));
  close(triple.effortNeededN, 20 / (6 * 4 * rampMA(20)));
  close(triple.effortDistanceM, triple.totalMA);
  assert.equal(triple.steps.length, 3);
  assert.equal(triple.success, true);
  close(triple.steps[0].effortOutN, triple.steps[1].effortInN);
  close(triple.steps[1].effortOutN, triple.steps[2].effortInN);
});

test('the bench holds at most three machines and supports every machine type', () => {
  let list = [];
  for (const id of MACHINE_ORDER) list = addMachine(list, id);
  assert.equal(list.length, MAX_MACHINES);
  assert.equal(MAX_MACHINES, 3);
  assert.deepEqual(list.map((m) => m.type), ['lever', 'pulley', 'wheel-axle']);
  assert.deepEqual(removeMachineAt(list, 1).map((m) => m.type), ['lever', 'wheel-axle']);
  assert.deepEqual(setMachineConfig(list, 0, 'middle'), [
    { type: 'lever', config: 'middle' },
    { type: 'pulley', config: 'movable' },
    { type: 'wheel-axle', config: 'big' },
  ]);
  assert.equal(normalizeMachines([{ type: 'bogus' }, { type: 'screw', config: 'nope' }]).length, 1);
  assert.equal(addMachine(list, 'screw').length, 3);
  for (const id of MACHINE_ORDER) {
    assert.equal(defaultConfigId(id), getConfigs(id)[getConfigs(id).length - 1].id);
    assert.ok(getConfigs(id).length >= 2);
  }
});

test('effort kinds include push, pull and weight; loads include the defaults', () => {
  assert.deepEqual(EFFORT_TYPES.map((e) => e.id), ['push', 'pull', 'weight']);
  assert.ok(LOAD_OPTIONS.includes(20));
  assert.equal(new Set(LOAD_OPTIONS).size, LOAD_OPTIONS.length);
});

test('number formatting stays child-friendly', () => {
  assert.equal(formatNewtons(20), '20 N');
  assert.equal(formatNewtons(6.6666), '6.7 N');
  assert.equal(formatNewtons(13.3333), '13.4 N');
  assert.equal(formatNewtons(10.26), '10.3 N');
  assert.equal(formatNewtons(0.285), '0.29 N');
  // The shown "needs" value must never look equal to a smaller whole-number effort that fails.
  assert.ok(parseFloat(formatNewtons(40 / 3)) > 13 && parseFloat(formatNewtons(30 / rampMA(20))) > 10);
  assert.equal(formatBoost(3), '3×');
  assert.equal(formatBoost(2.9238), '2.9×');
  assert.equal(formatBoost(1.4142), '1.4×');
  assert.equal(formatDistance(1), '1 m');
  assert.equal(formatDistance(2.9238), '2.9 m');
});

/* ---------- Rewards, badges and avatar ---------- */

function blankProfile() {
  return {
    id: 'test',
    name: 'Tester',
    avatar: { character: 'fox', color: 'coral', hat: 'explorer' },
    coins: 0,
    lessons: {},
    puzzles: {},
    badges: {},
    unlockedItems: [],
    builder: { runs: 0, successes: 0, bestBoost: 0, lastAt: null },
    history: [],
  };
}

test('avatar catalog has unique ids and only real looks', () => {
  assert.equal(new Set(AVATAR_ITEMS.map((i) => i.id)).size, AVATAR_ITEMS.length);
  for (const item of AVATAR_ITEMS) {
    if (item.slot === 'character') assert.ok(AVATAR_CHARACTERS[item.value], item.id);
    if (item.slot === 'color') assert.ok(AVATAR_COLORS[item.value], item.id);
    if (item.slot === 'hat') assert.ok(AVATAR_HATS[item.value], item.id);
  }
  assert.ok(avatarSVG({ character: 'robo', color: 'sky', hat: 'crown' }, { size: 80, bg: true }).includes('<svg'));
  assert.equal(BADGES.length, 12);
});

test('there are 12 badges with unique ids, hints and a picture drawn in code', () => {
  assert.equal(BADGES.length, 12);
  assert.equal(new Set(BADGES.map((b) => b.id)).size, BADGES.length);
  for (const badge of BADGES) {
    assert.ok(badge.name.length > 3, badge.id);
    assert.ok(badge.description.length > 8, badge.id);
    assert.ok(badge.hint && badge.hint.length > 8, badge.id);
    const earnedArt = badgeArt(badge, { size: 64 });
    assert.ok(earnedArt.includes('<svg') && earnedArt.includes('</svg>'), `${badge.id} art`);
    assert.ok(!earnedArt.includes('badge-art-lock'), `${badge.id} earned art has no lock`);
    assert.ok(badgeArt(badge, { locked: true }).includes('badge-art-lock'), `${badge.id} locked art has a lock`);
  }
});

test('Master Builder unlocks after 3 builder successes', () => {
  const p = blankProfile();
  applyBuilderReward(p, { success: true, boost: 2 });
  applyBuilderReward(p, { success: false, boost: 1 });
  applyBuilderReward(p, { success: true, boost: 3 });
  assert.equal(p.badges['master-builder'], undefined);
  const third = applyBuilderReward(p, { success: true, boost: 4 });
  assert.ok(third.newBadges.includes('master-builder'));
  assert.ok(p.badges['master-builder']);
});

test('Seven-Day Streak needs play on 7 days in a row (6 is not enough)', () => {
  const makeDays = (count) => {
    const history = [];
    for (let i = 0; i < count; i += 1) {
      const d = new Date();
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() - i);
      history.push({ ts: d.getTime(), type: 'puzzle', label: 'Played' });
    }
    return history;
  };
  const six = blankProfile();
  six.history = makeDays(6);
  assert.ok(!evaluateBadges(six).includes('seven-day-streak'));
  const seven = blankProfile();
  seven.history = makeDays(7);
  assert.ok(evaluateBadges(seven).includes('seven-day-streak'));
  const gap = blankProfile();
  gap.history = makeDays(7).filter((e, i) => i !== 3);
  assert.ok(!evaluateBadges(gap).includes('seven-day-streak'));
});

test('Stellar Solver unlocks after 3 stars on 3 different puzzles', () => {
  const p = blankProfile();
  applyPuzzleReward(p, PUZZLES[0].id, { wrongTries: 0 });
  applyPuzzleReward(p, PUZZLES[1].id, { wrongTries: 0 });
  assert.equal(p.badges['stellar-solver'], undefined);
  const third = applyPuzzleReward(p, PUZZLES[2].id, { wrongTries: 0 });
  assert.ok(third.newBadges.includes('stellar-solver'));
});

test('Quest Champion needs all six lessons and all six puzzles', () => {
  const p = blankProfile();
  for (const lesson of LESSONS) applyLessonReward(p, lesson.id, { score: 2, total: 3 });
  for (const puzzle of PUZZLES) applyPuzzleReward(p, puzzle.id, { wrongTries: 1 });
  assert.ok(p.badges['quest-champion']);
  assert.ok(p.badges['puzzle-pro']);
  assert.ok(p.badges['machine-master']);
  assert.equal(p.badges['stellar-solver'], undefined);
});

test('shop looks: new items draw, buy with coins, equip and persist in the profile', () => {
  assert.ok(SHOP_ITEMS.length >= 6);
  for (const item of SHOP_ITEMS) {
    assert.ok(avatarItemPreview(item, 54).includes('<svg'), item.id);
  }
  const p = blankProfile();
  p.coins = 100;
  const hat = buyOrEquipAvatarItem(p, 'hat:wizard');
  assert.equal(hat.ok, true);
  assert.equal(hat.purchased, true);
  assert.equal(p.coins, 70);
  assert.equal(p.avatar.hat, 'wizard');
  assert.ok(p.unlockedItems.includes('hat:wizard'));
  const owl = buyOrEquipAvatarItem(p, 'char:owl');
  assert.equal(owl.ok, true);
  assert.equal(p.avatar.character, 'owl');
  assert.equal(p.coins, 40);
  const color = buyOrEquipAvatarItem(p, 'color:ocean');
  assert.equal(color.ok, true);
  assert.equal(p.avatar.color, 'ocean');
  assert.equal(p.coins, 25);
  const poor = blankProfile();
  poor.coins = 5;
  const short = buyOrEquipAvatarItem(poor, 'hat:wizard');
  assert.equal(short.ok, false);
  assert.equal(short.reason, 'coins');
});

test('parent report text lists totals, per-machine progress, badges and next steps', () => {
  const p = blankProfile();
  p.name = 'Maya';
  applyLessonReward(p, 'lever', { score: 2, total: 3 });
  applyPuzzleReward(p, 'log-jam', { wrongTries: 1 });
  applyBuilderReward(p, { success: true, boost: 3 });
  const report = buildReport(p, { now: new Date(2026, 11, 19) });
  assert.ok(report.startsWith('Simple Machines Quest - Progress Report'));
  assert.ok(report.includes('Kid: Maya'));
  assert.ok(report.includes('Date: Dec 19, 2026'));
  assert.ok(report.includes('Lessons finished: 1 of 12'));
  assert.ok(report.includes('Puzzles solved: 1 of 18'));
  assert.ok(report.includes('Stars: 2 of 54'));
  assert.ok(report.includes('Coins: 30'));
  assert.ok(report.includes('Builder challenges: 1 finished from 1 try (best boost 3x)'));
  assert.ok(report.includes('Badges: 3 of 12'));
  assert.ok(report.includes('Lever: lesson done, quiz best 2/3; puzzle Log Jam: solved, 2 of 3 stars'));
  assert.ok(report.includes('Pulley: lesson not done yet; puzzle Well Wishes: not solved yet'));
  assert.ok(report.includes('First Discovery: Finish your first lesson.'));
  assert.ok(report.includes('Badges to go'));
  assert.ok(report.includes('Seven-Day Streak'));
  const empty = buildReport(blankProfile(), { now: new Date(2026, 0, 2) });
  assert.ok(empty.includes('Badges earned\n- None yet'));
  assert.ok(empty.includes('Coins: 0'));
});

test('puzzle stars: 0 wrong tries = 3, 1 = 2, 2 or more = 1', () => {
  assert.equal(starsForTries(0), 3);
  assert.equal(starsForTries(1), 2);
  assert.equal(starsForTries(2), 1);
  assert.equal(starsForTries(9), 1);
});

test('lesson reward: first finish pays 5 coins and evaluates badges', () => {
  const p = blankProfile();
  const r1 = applyLessonReward(p, 'lever', { score: 3, total: 3 });
  assert.equal(r1.firstTime, true);
  assert.equal(r1.coinsEarned, 5);
  assert.equal(p.coins, 5);
  assert.equal(p.lessons.lever.completed, true);
  assert.equal(p.lessons.lever.bestScore, 3);
  assert.ok(r1.newBadges.includes('first-discovery'));
  assert.ok(r1.newBadges.includes('quiz-whiz'));
  const r2 = applyLessonReward(p, 'lever', { score: 3, total: 3 });
  assert.equal(r2.firstTime, false);
  assert.equal(r2.coinsEarned, 0);
  assert.equal(p.coins, 5);
  assert.equal(p.lessons.lever.plays, 2);
});

test('puzzle reward: first 3-star solve pays 30 coins; replays never double-pay for lower stars', () => {
  const p = blankProfile();
  const first = applyPuzzleReward(p, 'log-jam', { wrongTries: 0 });
  assert.equal(first.stars, 3);
  assert.equal(first.coinsEarned, 30);
  assert.equal(p.coins, 30);
  assert.ok(first.newBadges.includes('puzzle-pioneer'));
  assert.ok(first.newBadges.includes('three-star-hero'));
  const replayWorse = applyPuzzleReward(p, 'log-jam', { wrongTries: 2 });
  assert.equal(replayWorse.stars, 1);
  assert.equal(replayWorse.bestStars, 3);
  assert.equal(replayWorse.coinsEarned, 0);
  assert.equal(p.coins, 30);
  const second = applyPuzzleReward(p, 'well-wishes', { wrongTries: 1 });
  assert.equal(second.stars, 2);
  assert.equal(second.coinsEarned, 20);
  assert.equal(p.coins, 50);
  const improve = applyPuzzleReward(p, 'well-wishes', { wrongTries: 0 });
  assert.equal(improve.stars, 3);
  assert.equal(improve.coinsEarned, 10);
  assert.equal(p.coins, 60);
});

test('solving all six puzzles earns Puzzle Pro', () => {
  const p = blankProfile();
  for (const puzzle of BASE_PUZZLE_ORDER) applyPuzzleReward(p, puzzle.id, { wrongTries: 0 });
  assert.ok(p.badges['puzzle-pro']);
  assert.equal(p.coins, 180);
});

test('extra levels pay stars and coins with the same rules as first puzzles', () => {
  const p = blankProfile();
  const first = applyPuzzleReward(p, 'stone-lift', { wrongTries: 0 });
  assert.equal(first.stars, 3);
  assert.equal(first.coinsEarned, 30);
  const second = applyPuzzleReward(p, 'high-step', { wrongTries: 1 });
  assert.equal(second.stars, 2);
  assert.equal(second.coinsEarned, 20);
  p.puzzles['log-jam'] = { solved: true, bestStars: 3 };
  p.puzzles['stone-lift'] = { solved: true, bestStars: 3 };
  assert.equal(isPuzzleUnlocked(p, 'high-step'), true);
  assert.equal(p.coins, 50);
});

test('builder reward: first success pays 5 coins and earns Contraption Captain', () => {
  const p = blankProfile();
  const fail = applyBuilderReward(p, { success: false, boost: 1 });
  assert.equal(fail.coinsEarned, 0);
  assert.equal(p.builder.runs, 1);
  assert.equal(p.builder.successes, 0);
  const win = applyBuilderReward(p, { success: true, boost: 2 });
  assert.equal(win.firstSuccess, true);
  assert.equal(win.coinsEarned, 5);
  assert.ok(win.newBadges.includes('contraption-captain'));
  assert.equal(p.coins, 5);
  assert.equal(p.builder.bestBoost, 2);
  const again = applyBuilderReward(p, { success: true, boost: 4 });
  assert.equal(again.coinsEarned, 0);
  assert.equal(p.builder.bestBoost, 4);
  assert.equal(p.coins, 5);
});

test('avatar shop: rejects when short on coins, then buys, equips and earns Style Star', () => {
  const p = blankProfile();
  const poor = buyOrEquipAvatarItem(p, 'hat:crown');
  assert.equal(poor.ok, false);
  assert.equal(poor.reason, 'coins');
  assert.equal(poor.short, 20);
  p.coins = 30;
  const bought = buyOrEquipAvatarItem(p, 'hat:hardhat');
  assert.equal(bought.ok, true);
  assert.equal(bought.purchased, true);
  assert.equal(bought.coinsSpent, 15);
  assert.equal(p.coins, 15);
  assert.equal(p.avatar.hat, 'hardhat');
  assert.ok(bought.newBadges.includes('style-star'));
  const free = buyOrEquipAvatarItem(p, 'char:robo');
  assert.equal(free.ok, true);
  assert.equal(free.purchased, false);
  assert.equal(free.coinsSpent, 0);
  assert.equal(p.avatar.character, 'robo');
  assert.equal(p.coins, 15);
  const again = buyOrEquipAvatarItem(p, 'hat:hardhat');
  assert.equal(again.purchased, false);
  assert.equal(p.coins, 15);
  assert.ok(ownsAvatarItem(p, AVATAR_ITEMS.find((i) => i.id === 'hat:hardhat')));
  assert.equal(ownsAvatarItem(p, AVATAR_ITEMS.find((i) => i.id === 'hat:crown')), false);
});

test('finishing all six lessons earns Machine Master', () => {
  const p = blankProfile();
  for (const lesson of LESSONS.slice(0, 6)) applyLessonReward(p, lesson.id, { score: 2, total: 3 });
  assert.ok(p.badges['machine-master']);
  assert.ok(p.badges['first-discovery']);
  assert.equal(p.badges['quiz-whiz'], undefined);
  assert.equal(evaluateBadges(p).length, 0);
  assert.equal(p.coins, 30);
});

/* ---------- Grown-up gate ---------- */

function makeGateStorage() {
  const data = new Map();
  return {
    getItem(k) { return data.has(k) ? data.get(k) : null; },
    setItem(k, v) { data.set(k, String(v)); },
    removeItem(k) { data.delete(k); },
  };
}

const gateStorage = makeGateStorage();
global.localStorage = gateStorage;

test('gate storage key is smq.gate.v1', () => {
  assert.equal(gate.STORAGE_KEY, 'smq.gate.v1');
});

test('gate defaults to standard difficulty', () => {
  gateStorage.removeItem(gate.STORAGE_KEY);
  assert.equal(gate.getLevel(), 'standard');
});

test('gate setLevel saves and reloads the difficulty', () => {
  gateStorage.removeItem(gate.STORAGE_KEY);
  assert.equal(gate.setLevel('hard'), true);
  assert.equal(gate.getLevel(), 'hard');
  const raw = JSON.parse(gateStorage.getItem(gate.STORAGE_KEY));
  assert.equal(raw.version, 1);
  assert.equal(raw.level, 'hard');
  assert.equal(gate.setLevel('nope'), false);
});

test('gate keeps old saves without a version field', () => {
  gateStorage.setItem(gate.STORAGE_KEY, JSON.stringify({ level: 'easy' }));
  assert.equal(gate.getLevel(), 'easy');
});

test('gate generate returns a valid question for every level', () => {
  for (const level of gate.LEVELS) {
    for (let i = 0; i < 50; i += 1) {
      const q = gate.generate(level);
      assert.ok(q && typeof q.prompt === 'string' && q.prompt.length > 0, level);
      assert.equal(typeof q.answer, 'number', level);
      assert.ok(gate.validAnswer(q.answer), `${level}: ${q.answer}`);
    }
  }
});

test('gate generate can avoid repeating the last question', () => {
  const first = gate.generate('standard');
  const second = gate.generate('standard', first.prompt);
  assert.notEqual(second.prompt, first.prompt);
});

test('gate validAnswer accepts whole numbers and simple decimals only', () => {
  assert.equal(gate.validAnswer(42), true);
  assert.equal(gate.validAnswer(0.75), true);
  assert.equal(gate.validAnswer(0.12345), false);
  assert.equal(gate.validAnswer(NaN), false);
  assert.equal(gate.validAnswer('5'), false);
});

/* ---------- Summary ---------- */

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) {
  for (const f of failures) console.error(`- ${f.name}: ${f.message}`);
  process.exit(1);
}
