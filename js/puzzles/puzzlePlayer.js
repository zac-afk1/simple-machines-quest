// Puzzle flow: learn-first concept card, tap-to-place machine, wrong-answer coaching,
// solved animation, stars and result card. Puzzle data lives in puzzleData.js.

import * as audio from '../core/audio.js';
import { icon, machineIcon } from '../core/icons.js';
import { MACHINES, MACHINE_ORDER } from '../core/machines.js';
import { esc, confetti } from '../core/ui.js';
import { getPuzzle, getNextPuzzleId, isPuzzleUnlocked, PUZZLE_MAP } from './puzzleData.js';
import { checkSetup, hasSetupChoice, setupSpots } from './setupRules.js';
import { getBadge } from '../rewards/badges.js';

function machineName(id) {
  return MACHINES[id]?.name || id;
}

export function renderPuzzlePlayer(root, ctx, puzzleId) {
  const puzzle = getPuzzle(puzzleId);
  if (!puzzle) {
    ctx.navigate('#/puzzles');
    return null;
  }
  if (!isPuzzleUnlocked(ctx.profile, puzzle.id)) {
    ctx.navigate('#/puzzles');
    return null;
  }
  const meta = MACHINES[puzzle.machineId];
  // Extra levels ask the child to pick the right setup spot as well as the right machine.
  const multiSpot = hasSetupChoice(puzzle);
  let phase = 'concept';
  let selected = null;
  let attempts = 0;
  let hintShown = false;
  let solved = false;
  let reward = null;
  let els = null;
  let timers = [];

  function later(fn, ms) {
    const id = window.setTimeout(() => {
      timers = timers.filter((t) => t !== id);
      fn();
    }, ms);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function feedbackIcon(tone) {
    if (tone === 'success') return 'check';
    if (tone === 'error') return 'close';
    return 'bulb';
  }

  function setFeedback(html, tone = 'info') {
    if (!els?.feedback) return;
    els.feedback.className = `puzzle-feedback is-${tone}`;
    els.feedback.innerHTML = `<span class="feedback-icon">${icon(feedbackIcon(tone), { size: 19 })}</span><span>${html}</span>`;
  }

  function playerEl() {
    return root.querySelector('.puzzle-player');
  }

  function backButton() {
    return `<button type="button" class="icon-btn" data-testid="puzzle-back" aria-label="Back to puzzles">${icon('back', { size: 24 })}</button>`;
  }

  function renderConcept() {
    phase = 'concept';
    root.innerHTML = `<div class="puzzle-player" data-testid="puzzle-screen" data-phase="concept" data-puzzle="${puzzle.id}">
      <div class="puzzle-head">
        ${backButton()}
        <div class="grow">
          <p class="eyebrow">Mission · ${esc(puzzle.sceneTitle)}</p>
          <h1 class="puzzle-heading">${esc(puzzle.title)}</h1>
        </div>
      </div>
      <div class="concept-card card" data-testid="puzzle-concept" style="--lesson-color:${meta.color};--lesson-soft:${meta.soft}">
        <div class="concept-banner">
          <span class="concept-icon">${machineIcon(puzzle.machineId, { size: 82 })}</span>
          <div>
            <span class="pill" style="background:#fff;color:${meta.dark}">Learn first</span>
            <h2>${esc(puzzle.conceptTitle)}</h2>
          </div>
        </div>
        <p class="concept-text">${esc(puzzle.conceptText)}</p>
        <div class="remember-box">
          <span class="remember-icon">${icon('bulb', { size: 22 })}</span>
          <div><strong>Remember</strong><span>${esc(puzzle.remember)}</span></div>
        </div>
        <button type="button" class="btn btn-primary btn-lg btn-block mt-14" data-testid="puzzle-concept-start">
          I'm ready. Let's solve it! ${icon('play', { size: 22 })}
        </button>
      </div>
      <div class="concept-mission card">
        <span class="pill pill-sun">Mission</span>
        <p>${esc(puzzle.mission)}</p>
      </div>
    </div>`;

    root.querySelector('[data-testid="puzzle-back"]').addEventListener('click', () => {
      audio.playSfx('tap');
      ctx.navigate('#/puzzles');
    });
    root.querySelector('[data-testid="puzzle-concept-start"]').addEventListener('click', () => {
      audio.playSfx('tap');
      attempts = 0;
      selected = null;
      solved = false;
      hintShown = false;
      reward = null;
      renderPlaying();
      window.scrollTo(0, 0);
    });
  }

  function trayButton(id) {
    const m = MACHINES[id];
    return `<button type="button" class="tray-item" data-testid="puzzle-machine-${id}" data-machine="${id}" aria-pressed="false" aria-label="${esc(m.name)}">
      <span class="tray-icon">${machineIcon(id, { size: 44 })}</span>
      <span class="tray-name">${esc(m.shortName)}</span>
    </button>`;
  }

  function renderPlaying() {
    phase = 'playing';
    const spots = setupSpots(puzzle);
    const spotsHtml = spots
      .map(
        (spot, index) => `<button type="button" class="puzzle-slot${multiSpot ? ' is-spot' : ''}" data-testid="puzzle-slot-${index}" data-spot="${index}" style="left:${(spot.x / 360) * 100}%;top:${(spot.y / 240) * 100}%" aria-label="${esc(spot.label || spot.caption || 'Place it here')}">
          <span class="slot-ring">${icon('plus', { size: multiSpot ? 24 : 28 })}</span>
          <span class="slot-caption">${esc(multiSpot ? spot.caption || 'Here' : 'Place it here')}</span>
        </button>`,
      )
      .join('');
    root.innerHTML = `<div class="puzzle-player" data-testid="puzzle-screen" data-phase="playing" data-puzzle="${puzzle.id}" data-solved="false" data-attempts="0">
      <div class="puzzle-head">
        ${backButton()}
        <div class="grow">
          <p class="eyebrow">Mission · ${esc(puzzle.sceneTitle)}</p>
          <h1 class="puzzle-heading">${esc(puzzle.title)}</h1>
        </div>
        <button type="button" class="icon-btn hint-btn" data-testid="puzzle-hint" aria-label="Show a hint">${icon('bulb', { size: 24 })}</button>
      </div>

      <div class="puzzle-stage" data-scene="${puzzle.id}" data-testid="puzzle-stage" data-solved="false">
        ${puzzle.scene()}
        ${spotsHtml}
      </div>

      <div class="puzzle-feedback is-info" data-testid="puzzle-feedback" role="status" aria-live="polite">
        <span class="feedback-icon">${icon('bulb', { size: 19 })}</span>
        <span>${multiSpot ? 'Pick a machine, then tap the best glowing spot in the scene.' : 'Pick a machine, then tap the glowing spot in the scene.'}</span>
      </div>

      <div class="tray-card card">
        <div class="tray-head">
          <h2>Pick a machine</h2>
          <span class="tray-tip" data-testid="tray-tip">${multiSpot ? 'Then tap the best spot.' : 'Then tap the spot.'}</span>
        </div>
        <div class="puzzle-tray" role="group" aria-label="Simple machines">
          ${MACHINE_ORDER.map(trayButton).join('')}
        </div>
      </div>

      <div class="puzzle-result-slot" data-testid="puzzle-result-slot"></div>
    </div>`;

    els = {
      stage: root.querySelector('[data-testid="puzzle-stage"]'),
      slots: [...root.querySelectorAll('.puzzle-slot')],
      rings: [...root.querySelectorAll('.puzzle-slot .slot-ring')],
      feedback: root.querySelector('[data-testid="puzzle-feedback"]'),
      trayTip: root.querySelector('[data-testid="tray-tip"]'),
      resultSlot: root.querySelector('[data-testid="puzzle-result-slot"]'),
    };

    root.querySelector('[data-testid="puzzle-back"]').addEventListener('click', () => {
      audio.playSfx('tap');
      ctx.navigate('#/puzzles');
    });
    root.querySelector('[data-testid="puzzle-hint"]').addEventListener('click', showHint);
    els.slots.forEach((slotEl, index) => slotEl.addEventListener('click', () => tryPlace(index)));
    root.querySelectorAll('.tray-item').forEach((btn) => {
      btn.addEventListener('click', () => selectMachine(btn.dataset.machine));
    });
  }

  function syncSelection() {
    if (!els) return;
    root.querySelectorAll('.tray-item').forEach((btn) => {
      const machine = btn.dataset.machine;
      const on = machine === selected;
      btn.classList.toggle('is-selected', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('is-hinted', hintShown && machine === puzzle.machineId && !solved);
    });
    els.slots.forEach((slotEl) => slotEl.classList.toggle('has-machine', !!selected));
    els.rings.forEach((ring) => {
      ring.innerHTML = selected
        ? machineIcon(selected, { size: multiSpot ? 34 : 40 })
        : icon('plus', { size: multiSpot ? 24 : 28 });
    });
    els.trayTip.textContent = selected
      ? multiSpot
        ? 'Now tap the best spot!'
        : 'Now tap the spot!'
      : multiSpot
        ? 'Then tap the best spot.'
        : 'Then tap the spot.';
  }

  function selectMachine(id) {
    if (solved || !els) return;
    selected = selected === id ? null : id;
    syncSelection();
    audio.playSfx(selected ? 'select' : 'tap');
    if (selected) {
      setFeedback(`<strong>${esc(machineName(selected))}</strong> picked. Now tap the glowing spot in the scene.`, 'info');
    } else {
      setFeedback('Pick a machine, then tap the glowing spot in the scene.', 'info');
    }
  }

  function showHint() {
    if (solved || !els) return;
    hintShown = true;
    syncSelection();
    setFeedback(`<strong>Clue:</strong> ${esc(puzzle.hint)}`, 'hint');
    audio.playSfx('tap');
  }

  function shakeSlot(index = 0) {
    const target = els?.slots?.[index] || els?.slots?.[0];
    if (!target) return;
    target.classList.remove('is-shaking');
    // Restart the CSS animation even when two wrong tries happen quickly.
    void target.offsetWidth;
    target.classList.add('is-shaking');
    later(() => target.classList.remove('is-shaking'), 500);
  }

  function tryPlace(spotIndex = 0) {
    if (solved || !els) return;
    if (!selected) {
      setFeedback('Pick a machine from the tray first, then tap the glowing spot.', 'warn');
      audio.playSfx('tap');
      shakeSlot(spotIndex);
      return;
    }
    const chosen = selected;
    const result = checkSetup(puzzle, chosen, spotIndex);
    if (!result.ok) {
      attempts += 1;
      const player = playerEl();
      if (player) player.dataset.attempts = String(attempts);
      if (result.reason === 'setup') {
        setFeedback(`<strong>Almost!</strong> ${esc(result.message)}`, 'error');
      } else {
        setFeedback(
          `<strong>Not quite!</strong> A ${esc(machineName(chosen).toLowerCase())} is not the best tool here. ${esc(puzzle.hint)}`,
          'error',
        );
      }
      audio.playSfx('wrong');
      shakeSlot(spotIndex);
      selected = null;
      syncSelection();
      return;
    }
    solve(chosen);
  }

  function solve(chosen) {
    solved = true;
    const player = playerEl();
    if (player) {
      player.dataset.solved = 'true';
      player.dataset.attempts = String(attempts);
    }
    els.stage.classList.add('is-solved');
    els.stage.dataset.solved = 'true';
    els.slots.forEach((slotEl) => {
      slotEl.disabled = true;
    });
    root.querySelectorAll('.tray-item').forEach((btn) => {
      btn.disabled = true;
      btn.classList.remove('is-hinted', 'is-selected');
      btn.setAttribute('aria-pressed', 'false');
    });
    root.querySelector('[data-testid="puzzle-hint"]').disabled = true;
    setFeedback(`<strong>Whoa, it works!</strong> ${esc(puzzle.explanation)}`, 'success');
    reward = ctx.actions.solvePuzzle(puzzle.id, { wrongTries: attempts });
    audio.playSfx('place');
    later(() => audio.playSfx('whoosh'), 110);
    later(showResult, puzzle.resultDelay || 1700);
  }

  function badgeChips(ids) {
    return (ids || [])
      .map((id) => getBadge(id))
      .filter(Boolean)
      .map((badge) => `<span class="result-badge">${icon(badge.icon, { size: 18 })} ${esc(badge.name)}</span>`)
      .join('');
  }

  function showResult() {
    if (!els?.resultSlot || !reward) return;
    const nextId = getNextPuzzleId(puzzle.id);
    const next = nextId ? PUZZLE_MAP[nextId] : null;
    const heading =
      reward.stars === 3
        ? 'Three stars! Perfect solve!'
        : reward.stars === 2
          ? 'Two stars! Great thinking!'
          : 'One star! You solved it!';
    const coinsLine =
      reward.coinsEarned > 0
        ? `+${reward.coinsEarned} coins!`
        : `Best score kept: ${reward.bestStars} of 3 stars`;
    const badges = badgeChips(reward.newBadges);

    els.resultSlot.innerHTML = `<div class="puzzle-result card" data-testid="puzzle-result" data-stars="${reward.stars}" data-best-stars="${reward.bestStars}" data-coins="${reward.coinsEarned}">
      <p class="eyebrow">Puzzle complete</p>
      <div class="result-stars" aria-label="${reward.stars} of 3 stars">
        ${[0, 1, 2]
          .map(
            (i) =>
              `<span class="big-star ${i < reward.stars ? 'is-on' : ''}" style="animation-delay:${i * 0.14}s">${icon('star', { size: 46 })}</span>`,
          )
          .join('')}
      </div>
      <h2>${heading}</h2>
      <p class="result-sub">${esc(puzzle.title)} · ${esc(puzzle.sceneTitle)}</p>
      <div class="result-coin-line">${icon('coin', { size: 23 })}<span>${coinsLine}</span></div>
      ${badges ? `<div class="result-badges"><p class="eyebrow">New badge${(reward.newBadges || []).length > 1 ? 's' : ''}!</p><div class="result-badge-list">${badges}</div></div>` : ''}
      <div class="science-note"><strong>Science moment</strong><span>${esc(puzzle.explanation)}</span></div>
      <div class="puzzle-result-actions">
        ${next
          ? `<button type="button" class="btn btn-primary btn-lg btn-block" data-testid="puzzle-next">Next: ${esc(next.title)} ${icon('next', { size: 22 })}</button>
             <button type="button" class="btn btn-ghost btn-block" data-testid="puzzle-finish">Back to all puzzles</button>`
          : `<button type="button" class="btn btn-primary btn-lg btn-block" data-testid="puzzle-finish">Back to all puzzles</button>`}
        <button type="button" class="text-btn" data-testid="puzzle-retry">Play again for more stars</button>
      </div>
    </div>`;

    const finishBtn = els.resultSlot.querySelector('[data-testid="puzzle-finish"]');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => {
        audio.playSfx('tap');
        ctx.navigate('#/puzzles');
      });
    }
    const nextBtn = els.resultSlot.querySelector('[data-testid="puzzle-next"]');
    if (nextBtn && nextId) {
      nextBtn.addEventListener('click', () => {
        audio.playSfx('tap');
        ctx.navigate(`#/puzzle/${nextId}`);
      });
    }
    els.resultSlot.querySelector('[data-testid="puzzle-retry"]').addEventListener('click', () => {
      audio.playSfx('tap');
      clearTimers();
      attempts = 0;
      selected = null;
      hintShown = false;
      solved = false;
      reward = null;
      renderPlaying();
      window.scrollTo(0, 0);
    });

    audio.playSfx('win');
    confetti({ count: 42 });
    try {
      els.resultSlot.scrollIntoView({ block: 'nearest' });
    } catch (err) {
      // Older Safari can ignore smooth scrolling options. The card is still on the page.
    }
  }

  renderConcept();
  return () => {
    clearTimers();
  };
}
