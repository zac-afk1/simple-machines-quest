// Parent view: grown-up gate, per-kid progress per machine, badges, a copyable report and a safe reset.
// Everything stays on this device. No network calls.

import * as audio from '../core/audio.js';
import { commit } from '../core/state.js';
import { icon, machineIcon } from '../core/icons.js';
import { MACHINE_ORDER, MACHINES } from '../core/machines.js';
import { LESSONS, hasCompletedMachineLesson } from '../lessons/index.js';
import { PUZZLES } from '../puzzles/puzzleData.js';
import { BADGES, earnedBadgeList } from '../rewards/badges.js';
import { badgeArt } from '../rewards/badgeArt.js';
import { countLearned, countSolved, totalStars } from '../rewards/rewards.js';
import { avatarSVG, AVATAR_ITEMS } from '../rewards/avatar.js';
import { UNLOCKABLES, earnedUnlockableList } from '../rewards/unlockables.js';
import { esc, pageHeader, starsHtml, openModal, toast } from '../core/ui.js';
import { buildReport, copyText } from './report.js';
import * as gate from './gate.js';

// Passed for this page session only. A reload asks the gate question again.
let gatePassed = false;

/** Clear one child's progress. Keeps the name and the free character choice. */
export function resetProfileProgress(profile) {
  if (!profile) return null;
  const freeCharacters = ['fox', 'robo', 'cat'];
  const character = freeCharacters.includes(profile.avatar?.character) ? profile.avatar.character : 'fox';
  profile.coins = 0;
  profile.lessons = {};
  profile.puzzles = {};
  profile.badges = {};
  profile.unlockedItems = [];
  profile.unlockables = {};
  profile.builder = { runs: 0, successes: 0, bestBoost: 0, lastAt: null };
  profile.history = [];
  profile.avatar = { character, color: 'coral', hat: 'explorer', face: 'none', body: 'none', back: 'none', held: 'none', feet: 'none' };
  return profile;
}

function dateKey(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function buildWeek(history) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      key: dateKey(d.getTime()),
      short: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3),
      long: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      count: 0,
    });
  }
  const byKey = new Map(days.map((d) => [d.key, d]));
  (history || []).forEach((entry) => {
    if (!entry || !['lesson', 'puzzle', 'builder'].includes(entry.type)) return;
    const day = byKey.get(dateKey(entry.ts));
    if (day) day.count += 1;
  });
  return days;
}

const ACTIVITY_ICONS = {
  lesson: 'book',
  puzzle: 'puzzle',
  builder: 'wrench',
  shop: 'palette',
};

export function renderParent(root, ctx) {
  const profiles = ctx.state.profiles;
  let selectedId = ctx.profile?.id || profiles[0]?.id || null;
  if (!profiles.some((p) => p.id === selectedId)) selectedId = profiles[0]?.id || null;
  let gateState = null;

  function keyLabel(d) {
    if (d === '.') return 'Decimal point';
    if (d === '-') return 'Minus';
    return 'Digit ' + d;
  }

  function ensureGate(avoid) {
    if (gateState && !avoid) return gateState;
    const level = gate.getLevel();
    const prev = avoid || (gateState ? gateState.question.prompt : null);
    const q = gate.generate(level, prev);
    gateState = { level, question: q, entry: '' };
    gate.setCurrentQuestion(q);
    return gateState;
  }

  function renderGateQuestion() {
    const qEl = root.querySelector('[data-testid="parent-gate-question"]');
    const aEl = root.querySelector('[data-testid="parent-gate-answer"]');
    if (qEl && gateState) qEl.textContent = gateState.question.prompt;
    if (aEl && gateState) aEl.textContent = gateState.entry === '' ? '?' : gateState.entry;
  }

  function showGateError(text) {
    const err = root.querySelector('[data-testid="parent-gate-error"]');
    if (err) { err.hidden = false; err.textContent = text; }
  }

  function clearGateError() {
    const err = root.querySelector('[data-testid="parent-gate-error"]');
    if (err) { err.hidden = true; err.textContent = ''; }
  }

  function shakeGate() {
    const gateCard = root.querySelector('[data-testid="parent-gate"]');
    if (gateCard) {
      gateCard.classList.remove('is-shake');
      void gateCard.offsetWidth;
      gateCard.classList.add('is-shake');
    }
  }

  function drawGate() {
    if (!gateState) ensureGate(null);
    const gs = gateState;
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '-'];
    const keysHtml = digits
      .map(
        (d) =>
          `<button type="button" class="key-btn parent-gate-key" data-action="gate-digit" data-digit="${d}" data-testid="parent-gate-key-${d === '.' ? 'dot' : d === '-' ? 'minus' : d}" aria-label="${keyLabel(d)}">${d}</button>`,
      )
      .join('') +
      `<button type="button" class="key-btn parent-gate-key parent-gate-clear" data-action="gate-clear" data-testid="parent-gate-clear" aria-label="Clear">Clear</button>` +
      `<button type="button" class="key-btn parent-gate-key parent-gate-backspace" data-action="gate-backspace" data-testid="parent-gate-backspace" aria-label="Backspace">Del</button>` +
      `<button type="button" class="key-btn parent-gate-key parent-gate-enter" data-action="gate-enter" data-testid="parent-gate-enter" aria-label="Enter">Enter</button>`;

    root.innerHTML = `<div class="parent-screen parent-gate-screen" data-testid="parent-gate-screen">
      ${pageHeader({ title: 'Parent View', subtitle: 'Grown-ups', backHash: '#/profiles', backLabel: 'Back to kids and grown-ups' })}
      <section class="card parent-gate" data-testid="parent-gate">
        <span class="parent-gate-icon">${icon('lock', { size: 30 })}</span>
        <h2>Grown-ups only</h2>
        <p>Answer this question to open the parent view. Ask a grown-up if you need help.</p>
        <p class="parent-gate-question" data-testid="parent-gate-question" aria-live="polite">${esc(gs.question.prompt)}</p>
        <div class="parent-gate-answer" data-testid="parent-gate-answer" data-gate-answer-display aria-live="polite">${gs.entry === '' ? '?' : esc(gs.entry)}</div>
        <div class="parent-gate-keypad column-keypad" role="group" aria-label="Number pad" data-testid="parent-gate-keypad">
          ${keysHtml}
        </div>
        <p class="parent-gate-error" data-testid="parent-gate-error" role="alert" hidden>Not quite. Try again.</p>
      </section>
    </div>`;

    const setEntry = (v) => {
      if (!gateState) return;
      gateState.entry = v;
      renderGateQuestion();
    };

    root.addEventListener('click', (event) => {
      const btn = event.target.closest('button');
      if (!btn || btn.disabled) return;
      const action = btn.dataset.action;
      if (action === 'gate-digit') {
        const d = btn.dataset.digit;
        if (!gateState) return;
        if (gateState.entry.length >= 12) return;
        if (d === '.') {
          if (gateState.entry.indexOf('.') !== -1) return;
          if (gateState.entry === '' || gateState.entry === '-') gateState.entry += '0';
          gateState.entry += '.';
        } else if (d === '-') {
          if (gateState.entry !== '') return;
          gateState.entry = '-';
        } else {
          gateState.entry += d;
        }
        clearGateError();
        setEntry(gateState.entry);
        audio.playSfx('tap');
        return;
      }
      if (action === 'gate-clear') {
        if (!gateState) return;
        gateState.entry = '';
        clearGateError();
        setEntry(gateState.entry);
        audio.playSfx('tap');
        return;
      }
      if (action === 'gate-backspace') {
        if (!gateState) return;
        gateState.entry = gateState.entry.slice(0, -1);
        clearGateError();
        setEntry(gateState.entry);
        audio.playSfx('tap');
        return;
      }
      if (action === 'gate-enter') {
        if (!gateState) return;
        const value = Number(gateState.entry);
        if (gateState.entry === '' || !isFinite(value)) {
          showGateError('Not quite. Try again.');
          audio.playSfx('wrong');
          shakeGate();
          return;
        }
        if (Math.abs(value - gateState.question.answer) < 1e-9) {
          gatePassed = true;
          audio.playSfx('correct');
          gateState = null;
          gate.setCurrentQuestion(null);
          draw();
          window.scrollTo(0, 0);
          return;
        }
        audio.playSfx('wrong');
        const prev = gateState.question.prompt;
        const next = ensureGate(prev);
        // ensureGate with avoid generates new question but keeps entry? reset entry
        gateState.entry = '';
        const q = gateState.question;
        // ensure gateState already updated
        clearGateError();
        renderGateQuestion();
        showGateError('Not quite. Try again.');
        shakeGate();
        return;
      }
    });

    // Keyboard support
    root.addEventListener('keydown', (event) => {
      if (event.key >= '0' && event.key <= '9') {
        const btn = root.querySelector(`[data-digit="${event.key}"]`);
        if (btn) { event.preventDefault(); btn.click(); }
      } else if (event.key === '.') {
        const btn = root.querySelector('[data-digit="."]');
        if (btn) { event.preventDefault(); btn.click(); }
      } else if (event.key === '-') {
        const btn = root.querySelector('[data-digit="-"]');
        if (btn) { event.preventDefault(); btn.click(); }
      } else if (event.key === 'Backspace') {
        const btn = root.querySelector('[data-action="gate-backspace"]');
        if (btn) { event.preventDefault(); btn.click(); }
      } else if (event.key === 'Enter') {
        const btn = root.querySelector('[data-action="gate-enter"]');
        if (btn) { event.preventDefault(); btn.click(); }
      } else if (event.key === 'Escape' || event.key.toLowerCase() === 'c') {
        const btn = root.querySelector('[data-action="gate-clear"]');
        if (btn && event.key.toLowerCase() === 'c' && !(event.target && event.target.tagName === 'INPUT')) { event.preventDefault(); btn.click(); }
      }
    });
  }

  function draw() {
    if (!gatePassed) {
      drawGate();
      return;
    }
    const profile = profiles.find((p) => p.id === selectedId) || profiles[0];
    if (!profile) {
      ctx.navigate('#/profiles');
      return;
    }
    selectedId = profile.id;
    const solved = countSolved(profile);
    const machinesLearned = MACHINE_ORDER.filter((id) => hasCompletedMachineLesson(profile, id)).length;
    const stars = totalStars(profile);
    const totalPuzzles = PUZZLES.length;
    const totalStarsMax = PUZZLES.length * 3;
    const badges = earnedBadgeList(profile);
    const ownedIds = new Set(badges.map((b) => b.id));
    const unlocks = earnedUnlockableList(profile);
    const unlockIds = new Set(unlocks.map((u) => u.id));
    const hasFrame = unlockIds.has('champion-frame');
    const week = buildWeek(profile.history);
    const maxCount = Math.max(1, ...week.map((d) => d.count));
    const weekTotal = week.reduce((sum, d) => sum + d.count, 0);
    const builder = profile.builder || {};
    const builderRuns = Math.max(0, Math.floor(Number(builder.runs) || 0));
    const builderSuccesses = Math.max(0, Math.floor(Number(builder.successes) || 0));
    const builderBoost = Math.round((Number(builder.bestBoost) || 0) * 10) / 10;
    const builderText =
      builderSuccesses > 0
        ? `${builderSuccesses} finished from ${builderRuns} ${builderRuns === 1 ? 'try' : 'tries'} · best boost ${builderBoost}×`
        : builderRuns > 0
          ? `0 finished from ${builderRuns} ${builderRuns === 1 ? 'try' : 'tries'}`
          : 'No builder challenges yet';

    const kidTabs = profiles
      .map(
        (p) => `<button type="button" class="kid-tab${p.id === selectedId ? ' is-active' : ''}" data-kid="${p.id}" data-testid="parent-kid-tab-${p.id}" aria-pressed="${p.id === selectedId}">
          <span class="kid-tab-avatar">${avatarSVG(p.avatar, { size: 34, bg: true, frame: !!(p.unlockables && p.unlockables['champion-frame']) })}</span><span>${esc(p.name)}</span>
        </button>`,
      )
      .join('');

    const progressRows = MACHINE_ORDER.map((id) => {
      const meta = MACHINES[id];
      const machineLessons = LESSONS.filter((l) => (l.machineId || l.id) === id);
      const machineLessonStates = machineLessons.map((l) => profile.lessons?.[l.id]).filter(Boolean);
      const completedCount = machineLessonStates.filter((s) => s.completed).length;
      const lessonState = profile.lessons?.[id] || machineLessonStates[0];
      const lessonDone = completedCount > 0;
      const lessonTotal = lessonState?.total || (LESSONS.find((l) => l.id === id)?.quiz.length || 3);
      const lessonBest = lessonState?.bestScore ?? 0;
      const machinePuzzles = PUZZLES.filter((p) => p.machineId === id);
      const puzzleSolvedCount = machinePuzzles.filter((p) => !!profile.puzzles?.[p.id]?.solved).length;
      const machineStars = machinePuzzles.reduce((sum, p) => sum + (profile.puzzles?.[p.id]?.bestStars || 0), 0);
      const machinePuzzleSolved = puzzleSolvedCount > 0;
      return `<div class="pmp-row" data-testid="parent-machine-progress-${id}">
        <span class="parent-row-icon">${machineIcon(id, { size: 40 })}</span>
        <div class="grow">
          <strong>${esc(meta.name)}</strong>
          <div class="pmp-parts">
            <span class="pmp-part ${lessonDone ? 'is-done' : 'is-todo'}" data-testid="parent-progress-lesson-${id}">${icon(lessonDone ? 'check' : 'book', { size: 13 })} Lesson: ${lessonDone ? `${completedCount}/${machineLessons.length} done, best ${lessonBest}/${lessonTotal}` : 'not yet'}</span>
            <span class="pmp-part ${machinePuzzleSolved ? 'is-done' : 'is-todo'}" data-testid="parent-progress-puzzle-${id}">${icon(machinePuzzleSolved ? 'check' : 'puzzle', { size: 13 })} Puzzles: ${puzzleSolvedCount}/${machinePuzzles.length} solved · ${machineStars} of ${machinePuzzles.length * 3} stars</span>
          </div>
        </div>
      </div>`;
    }).join('');

    const machineRows = MACHINE_ORDER.map((id) => {
      const meta = MACHINES[id];
      const lesson = LESSONS.find((l) => l.id === id);
      const state = profile.lessons?.[id] || LESSONS.filter((l) => (l.machineId || l.id) === id).map((l) => profile.lessons?.[l.id]).find((s) => s?.completed);
      const done = !!state?.completed || LESSONS.some((l) => (l.machineId || l.id) === id && !!profile.lessons?.[l.id]?.completed);
      const best = state?.bestScore ?? 0;
      const total = state?.total || lesson?.quiz.length || 3;
      return `<div class="parent-row" data-testid="parent-machine-${id}">
        <span class="parent-row-icon">${machineIcon(id, { size: 42 })}</span>
        <div class="grow">
          <strong>${esc(meta.name)}</strong>
          <span>${done ? `Quiz best ${best}/${total} · ${state.plays || 1} lesson${(state.plays || 1) === 1 ? '' : 's'}` : 'Not started yet'}</span>
        </div>
        <span class="pill ${done ? 'pill-mint' : 'pill-gray'}">${done ? `${icon('check', { size: 13 })} Learned` : 'Not yet'}</span>
      </div>`;
    }).join('');

    const puzzleRows = PUZZLES.map((puzzle) => {
      const meta = MACHINES[puzzle.machineId];
      const state = profile.puzzles?.[puzzle.id];
      const isSolved = !!state?.solved;
      const wrong = state?.bestWrongTries ?? 0;
      const detail = isSolved
        ? `Solved after ${wrong} wrong ${wrong === 1 ? 'try' : 'tries'} · ${state.plays || 1} play${(state.plays || 1) === 1 ? '' : 's'}`
        : 'Not solved yet';
      return `<div class="parent-row" data-testid="parent-puzzle-${puzzle.id}">
        <span class="parent-row-icon">${machineIcon(puzzle.machineId, { size: 42 })}</span>
        <div class="grow">
          <strong>${esc(puzzle.title)} <small>· ${esc(meta.shortName)}</small></strong>
          <span>${esc(detail)}</span>
        </div>
        <span class="parent-row-stars">${isSolved ? starsHtml(state.bestStars || 0, 3, { size: 18 }) : '<span class="pill pill-gray">To do</span>'}</span>
      </div>`;
    }).join('');

    const badgeRows = BADGES.map((badge) => {
      const earned = ownedIds.has(badge.id);
      return `<div class="parent-badge${earned ? ' is-earned' : ' is-locked'}" data-testid="parent-badge-${badge.id}">
        <span class="parent-badge-art">${badgeArt(badge, { size: 46, locked: !earned })}</span>
        <div class="grow">
          <strong>${esc(badge.name)}</strong>
          <span>${earned ? esc(badge.description) : `Locked. ${esc(badge.hint || badge.description)}`}</span>
        </div>
        ${earned ? `<span class="pill pill-sun">${icon('check', { size: 12 })} Earned</span>` : ''}
      </div>`;
    }).join('');

    const chart = `<div class="parent-chart" data-testid="parent-chart" role="img" aria-label="Learning activity in the last 7 days: ${week.map((d) => `${d.long}: ${d.count}`).join(', ')}">
      ${week
        .map((d) => {
          const pct = d.count === 0 ? 6 : Math.max(16, Math.round((d.count / maxCount) * 100));
          return `<div class="chart-col">
            <span class="chart-count">${d.count}</span>
            <div class="chart-track"><span class="chart-bar${d.count === 0 ? ' is-zero' : ''}" style="height:${pct}%"></span></div>
            <span class="chart-day">${esc(d.short)}</span>
          </div>`;
        })
        .join('')}
    </div>
    <p class="chart-note">${weekTotal === 0 ? 'No lessons, puzzles or builder runs in the last 7 days yet.' : `${weekTotal} learning step${weekTotal === 1 ? '' : 's'} in the last 7 days.`}</p>`;

    const recent = (profile.history || []).slice(-6).reverse();
    const recentList = recent.length
      ? `<ul class="activity-list">${recent
          .map((entry) => {
            const when = new Date(entry.ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            return `<li class="activity-item">
              <span class="activity-icon">${icon(ACTIVITY_ICONS[entry.type] || 'sparkle', { size: 18 })}</span>
              <div class="grow"><strong>${esc(entry.label || 'Activity')}</strong><span>${esc(entry.detail || '')} · ${when}</span></div>
              ${entry.coins ? `<span class="activity-coins">${entry.coins > 0 ? '+' : ''}${entry.coins} ${icon('coin', { size: 14 })}</span>` : ''}
            </li>`;
          })
          .join('')}</ul>`
      : '<p class="panel-empty">No activity yet. Lessons, puzzle results and builder runs will show up here.</p>';

    root.innerHTML = `<div class="parent-screen" data-testid="parent-screen">
      ${pageHeader({ title: 'Parent View', subtitle: 'Grown-ups', backHash: '#/profiles', backLabel: 'Back to kids and grown-ups' })}
      <p class="screen-intro">See what each kid has learned and how their puzzles went. This page is private to this device.</p>

      <div class="kid-tabs" role="group" aria-label="Choose a kid">${kidTabs}</div>

      <section class="card parent-kid-card" data-testid="parent-kid-card" data-kid="${esc(profile.id)}">
        <div class="parent-kid-head">
          <span class="parent-kid-avatar">${avatarSVG(profile.avatar, { size: 74, bg: true, frame: hasFrame })}</span>
          <div class="grow">
            <h2>${esc(profile.name)}</h2>
            <p>Exploring since ${new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          </div>
          <span class="pill pill-sun">${icon('trophy', { size: 13 })} ${badges.length}/${BADGES.length} badges</span>
        </div>
        <div class="parent-stats">
          <div><strong>${machinesLearned}/${MACHINE_ORDER.length}</strong><span>Machines learned</span></div>
          <div><strong>${solved}/${totalPuzzles}</strong><span>Puzzles solved</span></div>
          <div><strong>${stars}/${totalStarsMax}</strong><span>Stars earned</span></div>
          <div><strong>${profile.coins}</strong><span>Coins saved</span></div>
        </div>
      </section>

      <h2 class="section-title">${icon('chart', { size: 19 })} Progress by machine</h2>
      <div class="card parent-list parent-progress-list" data-testid="parent-machine-progress">
        ${progressRows}
        <div class="parent-row pmp-builder-row" data-testid="parent-builder-progress">
          <span class="pmp-builder-icon">${icon('wrench', { size: 22 })}</span>
          <div class="grow">
            <strong>Builder challenges <small>· all machines</small></strong>
            <span>${esc(builderText)}</span>
          </div>
          <span class="pill ${builderSuccesses > 0 ? 'pill-mint' : 'pill-gray'}">${builderSuccesses > 0 ? `${builderSuccesses} done` : 'None yet'}</span>
        </div>
      </div>

      <h2 class="section-title">${icon('trophy', { size: 19 })} Badges <span class="count">${badges.length} of ${BADGES.length} earned</span></h2>
      <div class="card parent-list parent-badge-list" data-testid="parent-badges">${badgeRows}</div>

      <h2 class="section-title">${icon('sparkle', { size: 19 })} Big Unlocks <span class="count">${unlocks.length} of ${UNLOCKABLES.length} earned</span></h2>
      <div class="card parent-list" data-testid="parent-unlockables">
        ${UNLOCKABLES.map((u) => {
          const earned = unlockIds.has(u.id);
          return `<div class="parent-badge${earned ? ' is-earned' : ' is-locked'}" data-testid="parent-unlockable-${u.id}">
            <span class="parent-badge-art">${badgeArt({ id: 'first-discovery', color: u.color, bg: u.bg }, { size: 46, locked: !earned })}</span>
            <div class="grow">
              <strong>${esc(u.name)}</strong>
              <span>${earned ? esc(u.description) : `Locked. ${esc(u.hint)}`}</span>
            </div>
            ${earned ? `<span class="pill pill-sun">${icon('check', { size: 12 })} Earned</span>` : ''}
          </div>`;
        }).join('')}
      </div>

      <h2 class="section-title">${icon('palette', { size: 19 })} Looks owned <span class="count">${(profile.unlockedItems || []).length}</span></h2>
      <div class="card parent-list" data-testid="parent-looks">
        ${(profile.unlockedItems || []).length
          ? (profile.unlockedItems || []).map((id) => {
              const item = (AVATAR_ITEMS || []).find((x) => x.id === id);
              // AVATAR_ITEMS not imported here; fallback to id
              return `<div class="parent-row"><div class="grow"><strong>${esc(item ? item.name : id)}</strong><span>${esc(item ? item.blurb : '')}</span></div></div>`;
            }).join('')
          : '<p class="panel-empty">No bought looks yet.</p>'}
      </div>

      <h2 class="section-title">${icon('book', { size: 19 })} Machines learned</h2>
      <div class="card parent-list">${machineRows}</div>

      <h2 class="section-title">${icon('puzzle', { size: 19 })} Puzzle results</h2>
      <div class="card parent-list">${puzzleRows}</div>

      <h2 class="section-title">${icon('chart', { size: 19 })} Progress over time</h2>
      <div class="card parent-chart-card">
        ${chart}
      </div>

      <h2 class="section-title">${icon('clock', { size: 19 })} Recent activity</h2>
      <div class="card parent-activity">${recentList}</div>

      <section class="card parent-tools" data-testid="parent-tools">
        <h2 class="card-heading">${icon('shield', { size: 20 })} Grown-up tools</h2>
        <p class="parent-tools-note">Copy a plain-text report for ${esc(profile.name)}. It is built on this phone and works with no internet.</p>
        <div class="parent-tool-actions">
          <button type="button" class="btn btn-primary parent-copy-btn" data-testid="parent-copy-report">${icon('flag', { size: 18 })} Copy report</button>
          <button type="button" class="btn btn-ghost parent-reset-btn" data-testid="parent-reset-progress">${icon('rotate', { size: 18 })} Reset ${esc(profile.name)}'s progress</button>
        </div>
        <p class="parent-tool-status" data-testid="parent-report-status" role="status" aria-live="polite"></p>
      </section>

      <section class="card parent-gate-difficulty" data-testid="gate-difficulty">
        <h2 class="card-heading">${icon('shield', { size: 20 })} Gate difficulty</h2>
        <p class="parent-tools-note">Choose how hard the grown-up question is. Applies the next time the gate opens.</p>
        <div class="gate-difficulty" role="group" aria-label="Gate difficulty">
          ${['easy', 'standard', 'hard'].map((level) => {
            const on = gate.getLevel() === level;
            const label = level === 'easy' ? 'Easier' : level === 'standard' ? 'Standard' : 'Harder';
            return `<button type="button" class="mini-btn${on ? ' is-selected' : ''}" data-action="gate-difficulty" data-level="${level}" aria-pressed="${on ? 'true' : 'false'}" data-testid="gate-difficulty-${level}">${label}</button>`;
          }).join('')}
        </div>
      </section>

      <p class="privacy-note">${icon('lock', { size: 15 })} Progress is saved automatically on this device. No data is sent anywhere.</p>
    </div>`;

    root.querySelectorAll('[data-kid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = btn.dataset.kid;
        audio.playSfx('tap');
        draw();
        window.scrollTo(0, 0);
      });
    });

    const copyBtn = root.querySelector('[data-testid="parent-copy-report"]');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        audio.playSfx('tap');
        const reportText = buildReport(profile);
        const ok = await copyText(reportText);
        const status = root.querySelector('[data-testid="parent-report-status"]');
        if (ok) {
          if (status) status.textContent = 'Report copied for this kid.';
          toast('Report copied. Paste it anywhere.', { tone: 'success' });
          return;
        }
        if (status) status.textContent = 'Could not copy automatically. Copy the text from the box.';
        openModal({
          title: 'Copy report',
          body: `<p>Copy the text below by hand.</p><textarea class="report-text-area" data-testid="parent-report-text" readonly rows="12">${esc(reportText)}</textarea>`,
          actions: [{ label: 'Close', value: 'close', variant: 'primary', testId: 'modal-close-report' }],
        });
      });
    }

    const resetBtn = root.querySelector('[data-testid="parent-reset-progress"]');
    if (resetBtn) {
      resetBtn.addEventListener('click', async () => {
        audio.playSfx('tap');
        const name = profile.name;
        const choice = await openModal({
          title: `Reset ${name}'s progress?`,
          body: `<p>This clears <strong>${esc(name)}</strong>'s lessons, puzzles, stars, coins, badges, builder runs and bought looks.</p><p>The name and character stay.</p><p><strong>This cannot be undone.</strong></p>`,
          actions: [
            { label: 'Keep progress', value: 'keep', variant: 'primary', testId: 'modal-keep-progress' },
            { label: `Reset ${name}`, value: 'reset', variant: 'danger', testId: 'modal-reset-progress' },
          ],
        });
        if (choice !== 'reset') return;
        commit((state) => {
          const target = state.profiles.find((p) => p.id === profile.id);
          if (target) resetProfileProgress(target);
        });
        audio.playSfx('pop');
        ctx.refreshChrome();
        draw();
        window.scrollTo(0, 0);
        toast(`${name}'s progress was reset.`, { tone: 'success' });
      });
    }

    root.querySelectorAll('[data-action="gate-difficulty"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const level = btn.dataset.level;
        if (!gate.setLevel(level)) return;
        audio.playSfx('tap');
        toast(`Gate difficulty set to ${btn.textContent}.`, { tone: 'success' });
        draw();
        window.scrollTo(0, 0);
      });
    });
  }

  draw();
  return null;
}
