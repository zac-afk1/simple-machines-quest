// End-to-end browser tests for Simple Machines Quest, at phone size (390 x 844).
// Playwright is test tooling only; the game itself has no npm packages or build step.
// Usage: node tests/run-tests.mjs [base-url]   (default http://127.0.0.1:3000)
// Install Playwright first if needed: npm install --no-save playwright && npx playwright install chromium

import assert from 'node:assert/strict';
import { MACHINE_ORDER } from '../js/core/machines.js';
import { LESSONS } from '../js/lessons/index.js';
import { PUZZLES } from '../js/puzzles/puzzleData.js';

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch (err) {
  console.error('Browser tests need Playwright (test tooling only). Run:');
  console.error('  npm install --no-save playwright');
  console.error('  npx playwright install chromium');
  console.error('Then run: node tests/run-tests.mjs http://127.0.0.1:3000');
  process.exit(2);
}

const base = (process.argv[2] || process.env.SMQ_BASE_URL || 'http://127.0.0.1:3000').replace(/\/+$/, '');
const T = (id) => `[data-testid="${id}"]`;
const clean = (s) => String(s).replace(/\s+/g, ' ').trim();

let browser;
let passed = 0;
const failures = [];
const pageErrors = [];
const consoleErrors = [];

async function step(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`ok ${passed} - ${name}`);
  } catch (err) {
    failures.push({ name, message: err.message });
    console.error(`FAIL - ${name}\n      ${err.message.split('\n')[0]}`);
    throw err;
  }
}

browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();
page.setDefaultTimeout(15000);
page.setDefaultNavigationTimeout(30000);
page.on('pageerror', (err) => pageErrors.push(err.message));
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text());
});

const text = async (sel) => clean(await page.locator(sel).innerText());
const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('smq.save.v1')));
const profile = () => page.evaluate(() => window.SMQ.getActiveProfile());
const audioState = () => page.evaluate(() => window.SMQ.getAudioState());

async function dismissCelebration() {
  for (let i = 0; i < 5; i += 1) {
    const overlay = page.locator(T('badge-celebration'));
    if (!(await overlay.count())) return;
    await page.click(T('badge-celebration-close'));
    await overlay.first().waitFor({ state: 'detached', timeout: 5000 });
    await page.waitForTimeout(80);
  }
}

async function typeGateAnswer(answer) {
  const str = String(answer);
  for (const ch of str) {
    if (ch === '.') await page.click(T('parent-gate-key-dot'));
    else if (ch === '-') await page.click(T('parent-gate-key-minus'));
    else await page.click(T(`parent-gate-key-${ch}`));
    await page.waitForTimeout(30);
  }
  await page.click(T('parent-gate-enter'));
}

async function passParentGate() {
  await page.waitForSelector(T('parent-gate'));
  assert.equal(await page.locator(T('parent-screen')).count(), 0, 'parent view is blocked by the gate');
  const q = await page.evaluate(() => window.SMQ.gate.getCurrentQuestion());
  assert.ok(q && q.prompt, 'gate question present');
  await typeGateAnswer(q.answer);
  await page.waitForSelector(T('parent-screen'));
}

try {
  const name = 'Test Kid';

  await step('first run shows onboarding and creates a kid profile', async () => {
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    await page.waitForSelector(T('welcome-screen'));
    await page.fill(T('profile-name-input'), name);
    await page.click(T('welcome-char-robo'));
    const pressed = await page.locator(T('welcome-char-robo')).getAttribute('aria-pressed');
    assert.equal(pressed, 'true');
    await page.click(T('welcome-start'));
    await page.waitForSelector(T('home-screen'));
    assert.equal(await text(T('topbar-name')), name);
    assert.equal(await text(T('topbar-coins')), '0');
    const s = await saved();
    assert.equal(s.profiles.length, 1);
    assert.equal(s.profiles[0].name, name);
    assert.equal(s.profiles[0].avatar.character, 'robo');
  });

  const kidId = (await saved()).profiles[0].id;

  await step('home shows six machines and the next action', async () => {
    assert.equal(await page.locator('[data-testid^="home-machine-"]').count(), MACHINE_ORDER.length);
    assert.ok((await text(T('home-next-action'))).length > 3);
    assert.equal(await page.locator('[data-testid^="nav-"]').count(), 5);
  });

  await step('lever lesson: 3 slides, 3 quiz questions, wrong-answer coaching, +5 coins', async () => {
    await page.click(T('nav-learn'));
    await page.waitForSelector(T('learn-screen'));
    assert.equal(await page.locator('[data-testid^="lesson-card-"]').count(), LESSONS.length);
    await page.click(T('lesson-card-lever'));
    await page.waitForSelector(T('lesson-screen'));
    assert.equal(await text('.lesson-step-label'), '1 / 6');
    for (let i = 0; i < 3; i += 1) {
      await page.click(T('lesson-slide-next'));
      await page.waitForTimeout(120);
    }
    assert.equal(await text('.lesson-step-label'), '4 / 6');
    assert.ok((await text('.quiz-card .eyebrow')).toLowerCase().includes('question 1 of 3'));
    // Q1: answer wrong first to check the teaching feedback.
    await page.click(T('quiz-option-1'));
    await page.waitForSelector(T('quiz-feedback'));
    assert.ok((await text(T('quiz-feedback'))).includes('Not quite yet.'));
    assert.ok((await page.locator(T('quiz-option-1')).getAttribute('class')).includes('is-wrong'));
    assert.ok((await page.locator(T('quiz-option-0')).getAttribute('class')).includes('is-correct'));
    await page.click(T('quiz-next'));
    await page.waitForTimeout(120);
    assert.equal(await text('.lesson-step-label'), '5 / 6');
    await page.click(T('quiz-option-1'));
    await page.waitForSelector(T('quiz-feedback'));
    assert.ok((await text(T('quiz-feedback'))).includes('Yes! Great thinking.'));
    await page.click(T('quiz-next'));
    await page.waitForTimeout(120);
    assert.equal(await text('.lesson-step-label'), '6 / 6');
    await page.click(T('quiz-option-2'));
    await page.waitForSelector(T('quiz-feedback'));
    await page.click(T('quiz-next'));
    await page.waitForSelector(T('lesson-result'));
    assert.equal(await page.locator(T('lesson-result')).getAttribute('data-score'), '2');
    assert.equal(await page.locator('.score-pip.is-good').count(), 2);
    assert.equal(await page.locator('.score-pip.is-miss').count(), 1);
    assert.ok((await text(T('lesson-result'))).includes('+5 coins!'));
    const p = await profile();
    assert.equal(p.coins, 5);
    assert.equal(p.lessons.lever.completed, true);
    assert.equal(p.lessons.lever.bestScore, 2);
    assert.ok(p.badges['first-discovery']);
    assert.ok(!p.badges['quiz-whiz']);
    await page.waitForSelector(T('badge-celebration'));
    await dismissCelebration();
    await page.click(T('lesson-finish'));
    await page.waitForSelector(T('learn-screen'));
  });

  await step('pulley lesson: perfect quiz earns Quiz Whiz and 5 more coins', async () => {
    await page.click(T('lesson-card-pulley'));
    await page.waitForSelector(T('lesson-screen'));
    for (let i = 0; i < 3; i += 1) {
      await page.click(T('lesson-slide-next'));
      await page.waitForTimeout(100);
    }
    for (const answer of [0, 1, 2]) {
      await page.click(T(`quiz-option-${answer}`));
      await page.waitForSelector(T('quiz-feedback'));
      assert.ok((await text(T('quiz-feedback'))).includes('Yes! Great thinking.'));
      await page.click(T('quiz-next'));
      await page.waitForTimeout(100);
    }
    await page.waitForSelector(T('lesson-result'));
    assert.equal(await page.locator(T('lesson-result')).getAttribute('data-score'), '3');
    const p = await profile();
    assert.equal(p.coins, 10);
    assert.ok(p.badges['quiz-whiz']);
    await dismissCelebration();
    await page.click(T('lesson-finish'));
    await page.waitForSelector(T('learn-screen'));
  });

  await step('puzzle log-jam: concept first, wrong machine costs a star, lever solve gives 2 stars', async () => {
    await page.click(T('nav-puzzles'));
    await page.waitForSelector(T('puzzles-screen'));
    assert.equal(await page.locator('[data-testid^="puzzle-card-"]').count(), PUZZLES.length);
    await page.click(T('puzzle-card-log-jam'));
    await page.waitForSelector(T('puzzle-concept'));
    assert.ok((await text(T('puzzle-concept'))).length > 80);
    await page.click(T('puzzle-concept-start'));
    await page.waitForSelector(T('puzzle-stage'));
    // Wrong machine first.
    await page.click(T('puzzle-machine-pulley'));
    await page.click(T('puzzle-slot-0'));
    await page.waitForSelector(T('puzzle-screen') + '[data-attempts="1"]');
    assert.ok((await text(T('puzzle-feedback'))).includes('Not quite!'));
    assert.equal(await page.locator(T('puzzle-stage')).getAttribute('data-solved'), 'false');
    assert.equal((await profile()).coins, 10);
    // Correct machine.
    await page.click(T('puzzle-machine-lever'));
    await page.click(T('puzzle-slot-0'));
    await page.waitForSelector('[data-testid="puzzle-stage"].is-solved');
    await page.waitForSelector(T('puzzle-result'), { timeout: 8000 });
    assert.equal(await page.locator(T('puzzle-result')).getAttribute('data-stars'), '2');
    assert.equal(await page.locator(T('puzzle-result')).getAttribute('data-coins'), '20');
    assert.ok((await text(T('puzzle-result'))).includes('Two stars!'));
    const p = await profile();
    assert.equal(p.coins, 30);
    assert.equal(p.puzzles['log-jam'].solved, true);
    assert.equal(p.puzzles['log-jam'].bestStars, 2);
    assert.ok(p.badges['puzzle-pioneer']);
    await dismissCelebration();
    await page.click(T('puzzle-finish'));
    await page.waitForSelector(T('puzzles-screen'));
  });

  await step('builder: machine boost 2x moves a 20 N crate with 10 N and pays 5 coins', async () => {
    await page.click(T('nav-build'));
    await page.waitForSelector(T('builder-screen'));
    const bench = page.locator(T('builder-screen'));
    assert.equal(await text(T('builder-needed')), '20 N');
    assert.equal(await text(T('builder-boost')), '1×');
    await page.click(T('builder-machine-pulley'));
    await page.waitForTimeout(150);
    assert.equal(await bench.getAttribute('data-machines'), 'pulley');
    assert.equal(await text(T('builder-needed')), '10 N');
    assert.equal(await text(T('builder-boost')), '2×');
    await page.click(T('builder-apply'));
    await page.waitForSelector(T('builder-result'), { timeout: 8000 });
    await page.waitForTimeout(150);
    assert.equal(await bench.getAttribute('data-status'), 'success');
    assert.equal(await page.locator(T('builder-result')).getAttribute('data-boost'), '2×');
    assert.ok(Math.abs(parseFloat(await page.locator(T('builder-result')).getAttribute('data-effort-needed')) - 10) < 0.001);
    assert.ok((await text(T('builder-feedback'))).includes('Your 10 N push moved the 20 N crate'));
    assert.ok((await text(T('builder-result'))).includes('Your effort travels about 2 m while the crate moves 1 m'));
    const p = await profile();
    assert.equal(p.coins, 35);
    assert.equal(p.builder.runs, 1);
    assert.equal(p.builder.successes, 1);
    assert.ok(p.badges['contraption-captain']);
    await dismissCelebration();
  });

  await step('builder: no machine at 10 N fails with coaching and no reward', async () => {
    const bench = page.locator(T('builder-screen'));
    await page.click(T('builder-clear'));
    await page.waitForTimeout(150);
    assert.equal(await bench.getAttribute('data-machines'), '');
    assert.equal(await text(T('builder-needed')), '20 N');
    await page.click(T('builder-apply'));
    await page.waitForSelector(T('builder-screen') + '[data-status="failed"]', { timeout: 8000 });
    await page.waitForTimeout(150);
    assert.ok((await text(T('builder-feedback'))).includes('Not enough push!'));
    assert.ok((await text(T('builder-feedback'))).includes('your effort is 10 N'));
    assert.equal(await page.locator(T('builder-result')).count(), 0);
    const p = await profile();
    assert.equal(p.coins, 35);
    assert.equal(p.builder.runs, 2);
    assert.equal(p.builder.successes, 1);
  });

  await step('builder: load, effort stepper and rounded-up "needs" text agree (13 N fails, 14 N succeeds)', async () => {
    const bench = page.locator(T('builder-screen'));
    await page.click(T('builder-machine-lever'));
    await page.waitForTimeout(150);
    await page.click(T('builder-load-40'));
    await page.waitForTimeout(150);
    await page.click(T('builder-effort-pull'));
    await page.waitForTimeout(150);
    assert.equal(await text(T('builder-needed')), '13.4 N');
    assert.equal(await text(T('builder-apply')).then((s) => s.includes('Pull! (10 N)')), true);
    for (let i = 0; i < 3; i += 1) {
      await page.click(T('builder-effort-plus'));
      await page.waitForTimeout(70);
    }
    assert.equal(await text(T('builder-effort-value')), '13 N');
    await page.click(T('builder-apply'));
    await page.waitForSelector(T('builder-screen') + '[data-status="failed"]', { timeout: 8000 });
    await page.waitForTimeout(150);
    const failMsg = await text(T('builder-feedback'));
    assert.ok(failMsg.includes('The crate needs 13.4 N, but your effort is 13 N'));
    assert.ok(failMsg.includes('Not enough pull!'));
    await page.click(T('builder-effort-plus'));
    await page.waitForTimeout(150);
    assert.equal(await text(T('builder-effort-value')), '14 N');
    await page.click(T('builder-apply'));
    await page.waitForSelector(T('builder-result'), { timeout: 8000 });
    await page.waitForTimeout(150);
    assert.equal(await bench.getAttribute('data-status'), 'success');
    assert.ok((await text(T('builder-feedback'))).includes('Your 14 N pull moved the 40 N crate with a 3× boost'));
    assert.equal(await text(T('builder-boost')), '3×');
    const p = await profile();
    assert.equal(p.coins, 35);
    assert.equal(p.builder.runs, 4);
    assert.equal(p.builder.successes, 2);
  });

  await step('builder: three-machine chain multiplies the boost (70.2×)', async () => {
    const bench = page.locator(T('builder-screen'));
    await page.click(T('builder-clear'));
    await page.waitForTimeout(150);
    // The crate weight stays where the last test left it (40 N), so set it back to 20 N.
    await page.click(T('builder-load-20'));
    await page.waitForTimeout(150);
    for (const id of ['screw', 'wedge', 'inclined-plane']) {
      await page.click(T(`builder-machine-${id}`));
      await page.waitForTimeout(130);
    }
    assert.equal(await bench.getAttribute('data-machines'), 'screw,wedge,inclined-plane');
    assert.equal(await text(T('builder-boost')), '70.2×');
    assert.equal(await text(T('builder-needed')), '0.29 N');
    await page.click(T('builder-clear'));
    await page.waitForTimeout(150);
    assert.equal(await text(T('builder-boost')), '1×');
  });

  await step('rewards: buying a hat spends coins, equips it, and earns Style Star', async () => {
    await page.click(T('nav-rewards'));
    await page.waitForSelector(T('rewards-screen'));
    assert.equal(await page.locator('.badge-card').count(), 12);
    await page.click(T('avatar-tab-hat'));
    await page.waitForSelector(T('avatar-item-hat-hardhat'));
    assert.ok((await text(T('avatar-item-hat-hardhat'))).includes('15'));
    await page.click(T('avatar-item-hat-hardhat'));
    await page.waitForTimeout(250);
    const p = await profile();
    assert.equal(p.coins, 20);
    assert.equal(p.avatar.hat, 'hardhat');
    assert.ok(p.unlockedItems.includes('hat:hardhat'));
    assert.ok(p.badges['style-star']);
    assert.equal(await text(T('topbar-coins')), '20');
    assert.ok((await text(T('avatar-item-hat-hardhat'))).includes('Wearing'));
    await dismissCelebration();
  });

  await step('profiles: add a second kid, switch back, and see per-kid progress in parent view', async () => {
    await page.click(T('topbar-profile'));
    await page.waitForSelector(T('profiles-screen'));
    await page.fill(T('new-profile-name'), 'Leo');
    await page.click(T('new-profile-char-robo'));
    await page.waitForTimeout(100);
    // The character click re-renders the add form; put the name back in.
    await page.fill(T('new-profile-name'), 'Leo');
    await page.click(T('profile-add'));
    await page.waitForTimeout(250);
    let s = await saved();
    assert.equal(s.profiles.length, 2);
    const leo = s.profiles.find((p) => p.name === 'Leo');
    assert.ok(leo, 'Leo profile exists');
    assert.equal(s.activeProfileId, leo.id);
    assert.equal(await page.locator('[data-testid^="profile-card-"]').count(), 2);
    assert.equal(await text(T('topbar-name')), 'Leo');
    // Switch back to the first kid.
    await page.click(T(`profile-play-${kidId}`));
    await page.waitForSelector(T('home-screen'));
    assert.equal(await text(T('topbar-name')), name);
    // Parent view.
    await page.click(T('topbar-profile'));
    await page.waitForSelector(T('profiles-screen'));
    await page.click(T('profiles-parent-link'));
    await passParentGate();
    await page.click(T(`parent-kid-tab-${kidId}`));
    await page.waitForTimeout(200);
    assert.equal(await page.locator(T('parent-kid-card')).getAttribute('data-kid'), kidId);
    const card = await text(T('parent-kid-card'));
    assert.ok(card.includes(`2/${MACHINE_ORDER.length}`), `machines learned in: ${card}`);
    assert.ok(card.includes(`1/${PUZZLES.length}`), 'puzzles solved');
    assert.ok(card.includes(`2/${PUZZLES.length * 3}`), 'stars earned');
    assert.ok(card.includes('5/12'), 'badges');
    assert.ok((await text(T('parent-machine-lever'))).includes('Quiz best 2/3'));
    assert.ok((await text(T('parent-puzzle-log-jam'))).includes('Solved after 1 wrong try'));
    assert.equal(await page.locator(T('parent-chart') + ' .chart-col').count(), 7);
    assert.ok((await text(T('parent-screen'))).includes('Recent activity'));
    // The other kid has no progress.
    await page.click(T(`parent-kid-tab-${leo.id}`));
    await page.waitForTimeout(200);
    const leoCard = await text(T('parent-kid-card'));
    assert.ok(leoCard.includes('0/6'), 'Leo starts at zero');
    assert.ok(leoCard.includes(`0/${PUZZLES.length * 3}`), 'Leo has no stars');
  });

  await step('mute toggles, save persists across reload, and sound turns back on', async () => {
    await page.click(T('nav-home'));
    await page.waitForSelector(T('home-screen'));
    await page.click(T('mute-button'));
    await page.waitForTimeout(150);
    assert.equal(await page.locator(T('mute-button')).getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator(T('mute-button')).getAttribute('aria-label'), 'Turn sound on');
    assert.equal((await saved()).settings.muted, true);
    assert.equal((await audioState()).muted, true);
    assert.equal((await audioState()).musicPlaying, false);

    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector(T('home-screen'));
    assert.equal(await text(T('topbar-name')), name);
    assert.equal(await text(T('topbar-coins')), '20');
    assert.equal(await page.locator(T('mute-button')).getAttribute('aria-pressed'), 'true');
    const p = await profile();
    assert.equal(p.name, name);
    assert.equal(p.avatar.hat, 'hardhat');
    assert.equal(p.lessons.lever.completed, true);
    assert.equal(p.lessons.pulley.completed, true);
    assert.equal(p.puzzles['log-jam'].bestStars, 2);
    const s = await saved();
    assert.equal(s.profiles.length, 2);
    assert.equal(s.activeProfileId, kidId);
    assert.equal(s.settings.muted, true);
    assert.equal((await audioState()).muted, true);
    assert.equal((await audioState()).musicPlaying, false);

    await page.click(T('mute-button'));
    await page.waitForTimeout(250);
    assert.equal(await page.locator(T('mute-button')).getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator(T('mute-button')).getAttribute('aria-label'), 'Mute sound');
    const a = await audioState();
    assert.equal(a.muted, false);
    assert.equal(a.musicEnabled, true);
    assert.equal(a.musicPlaying, true);
    assert.equal(a.contextState, 'running');
    assert.equal((await saved()).settings.muted, false);
  });

  await step('offline: after one online visit, home and a lesson still load with no network', async () => {
    const swReady = await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      return { controlled: !!navigator.serviceWorker.controller, keys: await caches.keys() };
    });
    assert.ok(swReady.keys.some((k) => k.startsWith('smq-v')), `cache keys: ${swReady.keys.join(', ')}`);
    if (!swReady.controlled) {
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForSelector(T('home-screen'));
    }
    assert.equal(await page.evaluate(() => !!navigator.serviceWorker.controller), true);
    try {
      await context.setOffline(true);
      await page.goto(base + '/?offline=1#/home', { waitUntil: 'load', timeout: 15000 });
      await page.waitForSelector(T('home-screen'), { timeout: 8000 });
      await page.waitForTimeout(400);
      assert.equal(await text(T('topbar-name')), name);
      const styled = await page.evaluate(() => {
        const top = document.querySelector('#topbar');
        const nav = document.querySelector('#bottom-nav');
        return { topH: top.getBoundingClientRect().height, navDisplay: getComputedStyle(nav).display, bg: getComputedStyle(top).backgroundColor };
      });
      assert.ok(styled.topH > 40, 'topbar is styled offline');
      assert.notEqual(styled.navDisplay, 'none');
      assert.notEqual(styled.bg, 'rgba(0, 0, 0, 0)');
      assert.equal(await page.locator('[data-testid^="home-machine-"]').count(), MACHINE_ORDER.length);
      await page.click(T('nav-learn'));
      await page.waitForSelector(T('learn-screen'));
      await page.click(T('lesson-card-lever'));
      await page.waitForSelector(T('lesson-screen'));
      assert.equal(await text('.lesson-step-label'), '1 / 6');
      assert.equal(await page.locator('.art-frame svg').count(), 1);
      await page.click(T('lesson-slide-next'));
      await page.waitForTimeout(180);
      assert.equal(await text('.lesson-step-label'), '2 / 6');
    } finally {
      await context.setOffline(false);
    }
    await page.goto(base + '/#/home', { waitUntil: 'networkidle' });
    await page.waitForSelector(T('home-screen'));
  });

  await step('no page errors or console errors occurred during the run', async () => {
    assert.deepEqual(pageErrors, [], `page errors: ${pageErrors.join(' | ')}`);
    assert.deepEqual(consoleErrors, [], `console errors: ${consoleErrors.join(' | ')}`);
  });
} catch (err) {
  // The failing step has already been reported; still show collected browser errors.
  if (pageErrors.length) console.error('Page errors:', pageErrors.join(' | '));
  if (consoleErrors.length) console.error('Console errors:', consoleErrors.join(' | '));
} finally {
  await browser.close();
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
