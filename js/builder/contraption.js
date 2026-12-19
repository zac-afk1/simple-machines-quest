// Contraption Lab: drag parts from the tray onto a stage, watch real cause and effect,
// and solve 8 challenges with a star rating. The machine and results are saved per kid.

import * as audio from '../core/audio.js';
import { icon } from '../core/icons.js';
import { MACHINES } from '../core/machines.js';
import { esc, confetti, starsHtml, toast } from '../core/ui.js';
import {
  MAX_MACHINES,
  MAX_EFFORT,
  MIN_EFFORT,
  computeContraption,
  effortTypeMeta,
  formatBoost,
  formatNewtons,
} from './physics.js';
import {
  CRATE_SIZE,
  GOAL_TARGETS,
  GROUND_Y,
  HOME_CRATE,
  PARTS,
  PART_LIST,
  STAGE_H,
  STAGE_W,
  applyPartFrame,
  clampPartX,
  getPart,
  partArt,
  partCrateAt,
  partHalfWidth,
  partHitBox,
  partIcon,
  partToMachine,
  partConfigOptions,
  partFact,
} from './parts.js';
import { CHALLENGES, evaluateChallenge, getChallenge } from './challenges.js';
import { buildTimeline, playTimeline } from './sim.js';
import {
  loadChallengeResults,
  loadLabMachine,
  saveChallengeResult,
  saveLabMachine,
} from './store.js';

let uidCounter = 0;

function nextUid() {
  uidCounter += 1;
  return `part-${Date.now().toString(36)}-${uidCounter}`;
}

const round2 = (n) => Math.round(n * 100) / 100;

function clientToSvg(svg, clientX, clientY) {
  const rect = svg.getBoundingClientRect();
  if (!rect.width || !rect.height) return { x: 180, y: 200 };
  return {
    x: ((clientX - rect.left) / rect.width) * STAGE_W,
    y: ((clientY - rect.top) / rect.height) * STAGE_H,
  };
}

function insideRect(rect, x, y) {
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

function starHeadline(stars, pass) {
  if (!pass) return 'Try again!';
  if (stars >= 3) return 'Three stars — you passed!';
  if (stars === 2) return 'Two stars — you passed!';
  return 'One star — you passed!';
}

function goalArt(goalType) {
  if (goalType === 'lift') {
    return `
      <rect x="286" y="100" width="70" height="11" rx="5.5" fill="#FFD9A8" stroke="#1E2B4F" stroke-width="3.5"/>
      <path d="M294 111 V252 M350 111 V252" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>
      <path d="M294 184 H350" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      <text class="stage-label" x="321" y="92" text-anchor="middle">shelf</text>`;
  }
  const flag = `
    <path d="M342 252V148" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>
    <path d="M342 150 312 162 342 174Z" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="342" cy="253" rx="14" ry="4" fill="#6FC55F" opacity=".6"/>`;
  if (goalType === 'over-wall') {
    return `
      <rect x="244" y="176" width="44" height="76" rx="4" fill="#E7D5BF" stroke="#1E2B4F" stroke-width="3.5"/>
      <path d="M244 200 H288 M244 226 H288 M266 176 V200 M255 200 V226 M277 226 V252" stroke="#BFA588" stroke-width="3"/>
      <text class="stage-label" x="266" y="170" text-anchor="middle">wall</text>
      ${flag}`;
  }
  return flag;
}

export function renderContraptionLab(root, ctx) {
  const saved = loadLabMachine();
  let results = loadChallengeResults();
  let challengeId = saved?.challengeId || CHALLENGES[0].id;
  let effortN = saved?.effortN ?? getChallenge(challengeId)?.effortN ?? 10;
  let parts = saved?.parts ? saved.parts.slice(0, MAX_MACHINES) : [];
  let selectedUid = null;
  let armedPartId = null;
  let running = false;
  let lastOutcome = null;
  let showHint = false;
  let rafCleanup = null;
  let alive = true;

  effortN = Math.max(MIN_EFFORT, Math.min(MAX_EFFORT, Math.round(Number(effortN) || 10)));

  function currentChallenge() {
    return getChallenge(challengeId) || CHALLENGES[0];
  }

  function currentResult() {
    const ch = currentChallenge();
    return computeContraption({
      machines: parts.map(partToMachine).filter(Boolean),
      loadN: ch.loadN,
      effortN,
      effortType: ch.effortType,
    });
  }

  function persist() {
    saveLabMachine({ challengeId, effortN, parts });
  }

  /* ---------- Markup ---------- */

  function stageMarkup() {
    const ch = currentChallenge();
    const settled = !!lastOutcome?.pass;
    const target = GOAL_TARGETS[ch.goalType] || HOME_CRATE;
    const cratePos = settled ? target : HOME_CRATE;
    const partsHtml = parts
      .map((part) => {
        const hw = partHalfWidth(part.partId);
        const box = partHitBox(part.partId, part.config);
        const selected = part.uid === selectedUid ? ' is-selected' : '';
        return `<g class="lab-part${selected}" data-uid="${esc(part.uid)}" data-part="${part.partId}" data-config="${part.config}" transform="translate(${round2(part.x)} ${GROUND_Y})">
          ${partArt(part.partId, part.config)}
          <rect class="lab-part-hit" x="${-hw}" y="${box.top}" width="${hw * 2}" height="${box.bottom - box.top}" rx="16"/>
        </g>`;
      })
      .join('');

    return `<svg class="lab-stage${armedPartId ? ' is-armed' : ''}" data-testid="lab-stage" viewBox="0 0 ${STAGE_W} ${STAGE_H}" role="img" aria-label="Contraption stage. ${parts.length} part${parts.length === 1 ? '' : 's'} on the stage.">
      <circle cx="318" cy="30" r="18" fill="#FFE27A"/>
      <g fill="#FFFFFF" opacity=".9"><ellipse cx="72" cy="30" rx="26" ry="10"/><ellipse cx="98" cy="26" rx="17" ry="8"/></g>
      <g fill="#FFFFFF" opacity=".8"><ellipse cx="196" cy="22" rx="18" ry="7"/></g>
      <path d="M0 252 Q90 244 180 252 T360 252V300H0Z" fill="#B9E8A2"/>
      <path d="M0 270H360V300H0Z" fill="#93D57D"/>
      <path d="M0 270H360" stroke="#6FC55F" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>
      <path d="M34 258V276" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round" opacity=".28"/>
      <text class="stage-label" x="34" y="292" text-anchor="middle">start</text>
      <g class="lab-goal-art${settled ? ' is-done' : ''}">${goalArt(ch.goalType)}</g>
      ${partsHtml}
      <g class="lab-crate" data-testid="lab-crate" transform="translate(${round2(cratePos.x - CRATE_SIZE / 2)} ${round2(cratePos.y - CRATE_SIZE / 2)})">
        <rect x="0" y="0" width="${CRATE_SIZE}" height="${CRATE_SIZE}" rx="7" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4"/>
        <path d="M0 12h36M0 24h36M18 0v36" stroke="#B9854B" stroke-width="3" opacity=".65"/>
      </g>
      ${settled ? '<g class="lab-cheer"><path d="M262 60l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM286 78l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFD447"/></g>' : ''}
      ${armedPartId ? `<g class="lab-place-hint"><rect x="72" y="8" width="216" height="30" rx="15" fill="#FFFFFF" stroke="#2F8BFF" stroke-width="2.5"/><text x="180" y="28" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1E2B4F">Tap the stage to place it</text></g>` : ''}
    </svg>`;
  }

  function feedbackMarkup() {
    const ch = currentChallenge();
    const res = currentResult();
    const meta = effortTypeMeta(ch.effortType);
    if (running) {
      return `<div class="builder-feedback is-info" data-testid="lab-feedback" role="status" aria-live="polite">
        <span class="feedback-icon">${icon('bulb', { size: 19 })}</span><span><strong>Here goes!</strong> Watch your contraption move...</span>
      </div>`;
    }
    if (lastOutcome) {
      const tone = lastOutcome.pass ? 'success' : 'error';
      return `<div class="builder-feedback is-${tone}" data-testid="lab-feedback" role="status" aria-live="polite">
        <span class="feedback-icon">${icon(lastOutcome.pass ? 'check' : 'close', { size: 19 })}</span>
        <span><strong>${lastOutcome.pass ? 'Pass!' : 'Try again.'}</strong> ${esc(lastOutcome.message)}</span>
      </div>`;
    }
    if (!parts.length) {
      return `<div class="builder-feedback is-info" data-testid="lab-feedback" role="status" aria-live="polite">
        <span class="feedback-icon">${icon('bulb', { size: 19 })}</span>
        <span><strong>Start here:</strong> Drag a part onto the stage, then press Test it! With no machines, a ${formatNewtons(ch.loadN)} crate needs ${formatNewtons(ch.loadN)} of ${esc(meta.noun)}.</span>
      </div>`;
    }
    if (res.success) {
      return `<div class="builder-feedback is-info" data-testid="lab-feedback" role="status" aria-live="polite">
        <span class="feedback-icon">${icon('bulb', { size: 19 })}</span>
        <span><strong>Ready to test!</strong> Your ${formatNewtons(effortN)} ${esc(meta.noun)} can move the ${formatNewtons(ch.loadN)} crate. Press Test it and watch.</span>
      </div>`;
    }
    return `<div class="builder-feedback is-warn" data-testid="lab-feedback" role="status" aria-live="polite">
      <span class="feedback-icon">${icon('bulb', { size: 19 })}</span>
      <span><strong>Check the numbers.</strong> The crate needs ${formatNewtons(res.effortNeededN)}, but your ${esc(meta.noun)} is ${formatNewtons(effortN)}. Add a part, change a setup, or raise your effort.</span>
    </div>`;
  }

  function resultMarkup() {
    if (!lastOutcome) return '';
    const { pass, stars, message, savedBest, newBest } = lastOutcome;
    return `<div class="lab-result card ${pass ? 'is-pass' : 'is-fail'}" data-testid="lab-result" data-pass="${pass}" data-stars="${stars}">
      <div class="lab-result-stars">${starsHtml(stars, 3, { size: 30 })}</div>
      <h2>${starHeadline(stars, pass)}</h2>
      <p>${esc(message)}</p>
      ${pass ? `<p class="lab-result-best">${newBest ? 'New best score for this challenge!' : `Best for this challenge: ${savedBest} of 3 stars.`}</p>` : ''}
    </div>`;
  }

  function partPanelMarkup() {
    const part = parts.find((p) => p.uid === selectedUid);
    if (!part) {
      return `<p class="panel-empty lab-part-empty">Tap a part on the stage to change its setup or pick it up. Drag it to move it.</p>`;
    }
    const def = PARTS[part.partId];
    const options = partConfigOptions(part.partId);
    const optsHtml = options.length > 1
      ? `<div class="tune-options" role="group" aria-label="${esc(def.name)} setup">${options
          .map(
            (c) => `<button type="button" class="tune-option lab-config-opt${c.id === part.config ? ' is-active' : ''}" data-lab-config="${c.id}" data-testid="lab-config-${c.id}" aria-pressed="${c.id === part.config}">
              <span>${esc(c.label)}</span><small>${esc(formatBoost(c.ma))}</small>
            </button>`,
          )
          .join('')}</div>`
      : '';
    return `<div class="lab-part-panel" data-testid="lab-part-panel" data-part="${part.partId}">
      <div class="tune-head">
        <span class="tune-icon">${partIcon(part.partId, { size: 40 })}</span>
        <div class="grow"><strong>${esc(def.name)}</strong><span>${esc(partFact(part))}</span></div>
        <button type="button" class="icon-btn tune-remove" data-testid="lab-remove-part" aria-label="Remove ${esc(def.name)}">${icon('trash', { size: 19 })}</button>
      </div>
      ${optsHtml}
    </div>`;
  }

  function renderAll() {
    const ch = currentChallenge();
    const chIdx = CHALLENGES.findIndex((c) => c.id === ch.id);
    const meta = effortTypeMeta(ch.effortType);
    const res = currentResult();
    const best = results[ch.id]?.bestStars || 0;
    const status = running ? 'running' : lastOutcome ? (lastOutcome.pass ? 'success' : 'failed') : 'idle';
    const full = parts.length >= MAX_MACHINES;
    const totalStars = CHALLENGES.reduce((sum, c) => sum + (results[c.id]?.bestStars || 0), 0);

    const chips = CHALLENGES.map((c, i) => {
      const b = results[c.id]?.bestStars || 0;
      return `<button type="button" class="lab-challenge-chip${c.id === ch.id ? ' is-active' : ''}" data-lab-challenge="${c.id}" data-testid="lab-challenge-${c.id}" data-stars="${b}" aria-pressed="${c.id === ch.id}">
        <span class="lab-chip-num">${i + 1}</span>
        <span class="lab-chip-name">${esc(c.title)}</span>
        <span class="lab-chip-stars">${starsHtml(b, 3, { size: 11 })}</span>
      </button>`;
    }).join('');

    const tray = PART_LIST.map(
      (def) => `<button type="button" class="lab-tray-item${armedPartId === def.id ? ' is-armed' : ''}" data-lab-part="${def.id}" data-testid="lab-part-${def.id}" aria-label="Drag ${esc(def.name)} onto the stage" aria-pressed="${armedPartId === def.id}" ${full ? 'disabled' : ''}>
        ${partIcon(def.id, { size: 46 })}
        <span>${esc(def.shortName)}</span>
      </button>`,
    ).join('');

    root.innerHTML = `<div class="lab-player${running ? ' is-running' : ''}" data-testid="lab-screen" data-status="${status}" data-challenge="${ch.id}" data-parts="${parts.map((p) => p.partId).join(',')}" data-effort="${effortN}" data-challenge-stars="${totalStars}">
      <div class="lab-head">
        <div>
          <p class="eyebrow">Contraption Lab</p>
          <h1 class="page-title">Build it. Test it.</h1>
        </div>
        <span class="pill pill-grape">${icon('star', { size: 14 })} ${totalStars} / 24</span>
      </div>

      <div class="lab-strip" role="group" aria-label="Challenges">${chips}</div>

      <section class="lab-goal card" data-testid="lab-goal" data-challenge="${ch.id}">
        <div class="lab-goal-head">
          <div class="grow">
            <p class="eyebrow">Challenge ${chIdx + 1} of ${CHALLENGES.length}</p>
            <h2>${esc(ch.title)}</h2>
          </div>
          <div class="lab-goal-stars" data-testid="lab-best-stars" aria-label="Best stars: ${best} of 3">${starsHtml(best, 3, { size: 18 })}</div>
        </div>
        <p class="lab-goal-text">${esc(ch.goal)}</p>
        <div class="lab-goal-foot">
          <span class="lab-fact">${icon('weight', { size: 15 })} ${ch.loadN} N crate</span>
          <span class="lab-fact">${icon(meta.icon, { size: 15 })} ${esc(meta.label)}</span>
          <button type="button" class="text-btn lab-hint-btn" data-testid="lab-hint-btn">${showHint ? 'Hide hint' : 'Need a hint?'}</button>
        </div>
        ${showHint ? `<p class="lab-hint" data-testid="lab-hint">${icon('bulb', { size: 17 })}<span>${esc(ch.hint)}</span></p>` : ''}
      </section>

      <div class="lab-stage-card">
        ${stageMarkup()}
      </div>

      ${feedbackMarkup()}
      <div class="lab-result-slot" data-testid="lab-result-slot">${resultMarkup()}</div>

      <section class="builder-panel card lab-parts-panel">
        <div class="panel-head">
          <h2><span class="step-dot">1</span> Drag parts onto the stage</h2>
          <span class="panel-count">${parts.length} / ${MAX_MACHINES}</span>
        </div>
        <div class="lab-tray" role="group" aria-label="Parts tray">${tray}</div>
        <p class="lab-tray-tip">Drag a part up to the stage, or tap a part and then tap the stage. Up to 3 parts.</p>
        ${partPanelMarkup()}
      </section>

      <section class="builder-panel card">
        <div class="panel-head">
          <h2><span class="step-dot">2</span> Set the effort and test it</h2>
        </div>
        <div class="stepper-row">
          <span class="stepper-label">Your ${esc(meta.noun)}</span>
          <div class="stepper">
            <button type="button" class="stepper-btn" data-testid="lab-effort-minus" aria-label="Less effort" ${effortN <= MIN_EFFORT ? 'disabled' : ''}>${icon('minus', { size: 22 })}</button>
            <strong class="stepper-value" data-testid="lab-effort-value">${effortN} N</strong>
            <button type="button" class="stepper-btn" data-testid="lab-effort-plus" aria-label="More effort" ${effortN >= MAX_EFFORT ? 'disabled' : ''}>${icon('plus', { size: 22 })}</button>
          </div>
        </div>
        <div class="math-strip" data-testid="lab-math">
          <div><span>Your effort</span><strong>${formatNewtons(effortN)}</strong></div>
          <div><span>Effort needed</span><strong data-testid="lab-needed">${formatNewtons(res.effortNeededN)}</strong></div>
          <div><span>Machine boost</span><strong data-testid="lab-boost">${esc(formatBoost(res.totalMA))}</strong></div>
        </div>
        <button type="button" class="btn btn-primary btn-lg btn-block" data-testid="lab-run">${esc(meta.action)} Test it! (${effortN} N)</button>
        <div class="builder-foot-row">
          <button type="button" class="text-btn" data-testid="lab-clear" ${parts.length === 0 ? 'disabled' : ''}>Clear stage</button>
        </div>
      </section>
    </div>`;

    // Show placed parts at rest, or at their end pose after a pass.
    const settled = !!lastOutcome?.pass;
    const svg = root.querySelector('.lab-stage');
    if (svg) {
      parts.forEach((part) => {
        const g = svg.querySelector(`.lab-part[data-uid="${part.uid}"]`);
        if (g) applyPartFrame(g, part, settled ? 1 : 0);
      });
    }
    bind();
  }

  /* ---------- Actions ---------- */

  function armPart(partId) {
    if (running || !alive) return;
    if (parts.length >= MAX_MACHINES) {
      toast('The stage holds 3 parts. Remove one first.', { tone: 'warn' });
      return;
    }
    armedPartId = armedPartId === partId ? null : partId;
    selectedUid = null;
    audio.playSfx('tap');
    renderAll();
  }

  function placePart(partId, svgX) {
    if (running || !alive) return;
    if (parts.length >= MAX_MACHINES) {
      toast('The stage holds 3 parts. Remove one first.', { tone: 'warn' });
      return;
    }
    const def = getPart(partId);
    if (!def) return;
    const part = {
      uid: nextUid(),
      partId,
      config: def.defaultConfig,
      x: clampPartX(partId, svgX),
    };
    parts = [...parts, part];
    selectedUid = part.uid;
    armedPartId = null;
    lastOutcome = null;
    persist();
    audio.playSfx('place');
    renderAll();
  }

  function selectChallenge(id) {
    const ch = getChallenge(id);
    if (!ch || running) return;
    challengeId = ch.id;
    effortN = ch.effortN;
    lastOutcome = null;
    selectedUid = null;
    armedPartId = null;
    persist();
    audio.playSfx('tap');
    renderAll();
  }

  function startTrayDrag(event, partId) {
    if (running || !alive) return;
    if (parts.length >= MAX_MACHINES) {
      toast('The stage holds 3 parts. Remove one first.', { tone: 'warn' });
      return;
    }
    if (event.button && event.button !== 0) return;
    event.preventDefault();
    const startX = event.clientX;
    const startY = event.clientY;
    let moved = false;
    let ghost = null;

    const onMove = (ev) => {
      if (!alive) return;
      const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
      if (!moved && dist > 8) {
        moved = true;
        ghost = document.createElement('div');
        ghost.className = 'lab-ghost';
        ghost.innerHTML = partIcon(partId, { size: 64 });
        document.body.appendChild(ghost);
        audio.playSfx('tap');
      }
      if (moved && ghost) {
        ghost.style.left = `${ev.clientX}px`;
        ghost.style.top = `${ev.clientY}px`;
        const svg = root.querySelector('.lab-stage');
        const card = root.querySelector('.lab-stage-card');
        if (svg && card) card.classList.toggle('is-drop-target', insideRect(svg.getBoundingClientRect(), ev.clientX, ev.clientY));
      }
    };

    const onUp = (ev) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (ghost) ghost.remove();
      const card = root.querySelector('.lab-stage-card');
      if (card) card.classList.remove('is-drop-target');
      if (!alive) return;
      if (moved) {
        const svg = root.querySelector('.lab-stage');
        if (svg && insideRect(svg.getBoundingClientRect(), ev.clientX, ev.clientY)) {
          const pt = clientToSvg(svg, ev.clientX, ev.clientY);
          placePart(partId, pt.x);
        }
      } else {
        armPart(partId);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  }

  function onStageDown(event) {
    if (running || !alive) return;
    const svg = root.querySelector('.lab-stage');
    if (!svg) return;
    if (event.button && event.button !== 0) return;
    event.preventDefault();
    const pt = clientToSvg(svg, event.clientX, event.clientY);
    const partEl = event.target && typeof event.target.closest === 'function' ? event.target.closest('[data-uid]') : null;

    if (armedPartId && !partEl) {
      placePart(armedPartId, pt.x);
      return;
    }
    if (!partEl) {
      if (selectedUid || armedPartId) {
        selectedUid = null;
        armedPartId = null;
        renderAll();
      }
      return;
    }
    const uid = partEl.getAttribute('data-uid');
    const part = parts.find((p) => p.uid === uid);
    if (!part) return;

    const startX = event.clientX;
    const startY = event.clientY;
    const grabDx = pt.x - part.x;
    let moved = false;
    let liveX = part.x;

    const onMove = (ev) => {
      if (!alive) return;
      if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 7) return;
      if (!moved) {
        moved = true;
        partEl.classList.add('is-dragging');
      }
      const p2 = clientToSvg(svg, ev.clientX, ev.clientY);
      liveX = clampPartX(part.partId, p2.x - grabDx);
      partEl.setAttribute('transform', `translate(${round2(liveX)} ${GROUND_Y})`);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (!alive) return;
      if (moved) {
        part.x = liveX;
        lastOutcome = null;
        persist();
        audio.playSfx('tap');
        renderAll();
      } else {
        selectedUid = selectedUid === uid ? null : uid;
        armedPartId = null;
        audio.playSfx('select');
        renderAll();
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  }

  function makeView() {
    const svg = root.querySelector('.lab-stage');
    const crate = svg ? svg.querySelector('.lab-crate') : null;
    const groups = new Map();
    if (svg) {
      svg.querySelectorAll('.lab-part').forEach((g) => groups.set(g.getAttribute('data-uid'), g));
    }
    const setCrate = (x, y) => {
      if (crate) {
        crate.setAttribute('transform', `translate(${round2(x - CRATE_SIZE / 2)} ${round2(y - CRATE_SIZE / 2)})`);
      }
    };
    return {
      setCrate,
      partRest(uid) {
        const p = parts.find((q) => q.uid === uid);
        return p ? partCrateAt(p, 0) : { ...HOME_CRATE };
      },
      partCrate(uid, k) {
        const p = parts.find((q) => q.uid === uid);
        return p ? partCrateAt(p, k) : { ...HOME_CRATE };
      },
      setPart(uid, k) {
        const p = parts.find((q) => q.uid === uid);
        if (p) applyPartFrame(groups.get(uid), p, k);
      },
      reset() {
        groups.forEach((g) => g.classList.remove('is-selected', 'is-dragging'));
        for (const p of parts) applyPartFrame(groups.get(p.uid), p, 0);
        setCrate(HOME_CRATE.x, HOME_CRATE.y);
      },
    };
  }

  function runTest() {
    if (running || !alive) return;
    const ch = currentChallenge();
    const evaluation = evaluateChallenge(ch, { parts, effortN });
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    running = true;
    lastOutcome = null;
    const player = root.querySelector('.lab-player');
    if (player) {
      player.classList.add('is-running');
      player.dataset.status = 'running';
    }
    const fb = root.querySelector('[data-testid="lab-feedback"]');
    if (fb) {
      fb.className = 'builder-feedback is-info';
      fb.innerHTML = `<span class="feedback-icon">${icon('bulb', { size: 19 })}</span><span><strong>Here goes!</strong> Watch your contraption move...</span>`;
    }
    const runBtn = root.querySelector('[data-testid="lab-run"]');
    if (runBtn) runBtn.disabled = true;
    const slot = root.querySelector('[data-testid="lab-result-slot"]');
    if (slot) slot.innerHTML = '';
    audio.playSfx('tap');

    let reward = null;
    try {
      reward = ctx.actions.builderRun({ success: evaluation.result.success, boost: evaluation.result.totalMA });
    } catch (err) {
      reward = null;
    }

    const view = makeView();
    view.reset();
    const timeline = buildTimeline({
      parts,
      success: evaluation.result.success,
      goalType: ch.goalType,
      view,
      reduce,
    });
    if (evaluation.result.success) audio.playSfx('whoosh');

    rafCleanup = playTimeline(timeline, {
      onDone: () => {
        rafCleanup = null;
        if (!alive) return;
        finishRun(evaluation, reward);
      },
    });
  }

  function finishRun(evaluation, reward) {
    running = false;
    const { pass, stars, message, result } = evaluation;
    let savedBest = results[challengeId]?.bestStars || 0;
    let newBest = false;
    if (pass) {
      const prevBest = results[challengeId]?.bestStars || 0;
      const rec = saveChallengeResult(challengeId, stars, true);
      results = loadChallengeResults();
      savedBest = rec?.bestStars ?? Math.max(prevBest, stars);
      newBest = stars > prevBest;
    }
    lastOutcome = { pass, stars, message, result, reward, savedBest, newBest };
    renderAll();
    if (pass) {
      audio.playSfx('win');
      if (stars >= 3) window.setTimeout(() => { if (alive) audio.playSfx('badge'); }, 320);
      confetti({ count: stars >= 3 ? 46 : 28 });
    } else {
      audio.playSfx('wrong');
    }
    const card = root.querySelector('[data-testid="lab-result"]');
    if (card && typeof card.scrollIntoView === 'function') {
      try {
        card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } catch (err) {
        // Scrolling is a nice-to-have. The result is still on the page.
      }
    }
  }

  /* ---------- Events ---------- */

  function bind() {
    const player = root.querySelector('.lab-player');
    if (!player) return;

    player.querySelectorAll('[data-lab-challenge]').forEach((btn) => {
      btn.addEventListener('click', () => selectChallenge(btn.dataset.labChallenge));
    });

    player.querySelectorAll('.lab-tray-item').forEach((btn) => {
      const partId = btn.dataset.labPart;
      btn.addEventListener('pointerdown', (e) => startTrayDrag(e, partId));
      btn.addEventListener('click', (e) => {
        // Keyboard activation only. Pointer taps are handled on pointerup.
        if (e.detail === 0) armPart(partId);
      });
    });

    player.querySelectorAll('[data-lab-config]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (running) return;
        const part = parts.find((p) => p.uid === selectedUid);
        if (!part) return;
        part.config = btn.dataset.labConfig;
        lastOutcome = null;
        persist();
        audio.playSfx('select');
        renderAll();
      });
    });

    const removeBtn = player.querySelector('[data-testid="lab-remove-part"]');
    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        if (running) return;
        parts = parts.filter((p) => p.uid !== selectedUid);
        selectedUid = null;
        lastOutcome = null;
        persist();
        audio.playSfx('tap');
        renderAll();
      });
    }

    const hintBtn = player.querySelector('[data-testid="lab-hint-btn"]');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        showHint = !showHint;
        audio.playSfx('tap');
        renderAll();
      });
    }

    const minus = player.querySelector('[data-testid="lab-effort-minus"]');
    if (minus) {
      minus.addEventListener('click', () => {
        if (running) return;
        effortN = Math.max(MIN_EFFORT, effortN - 1);
        lastOutcome = null;
        persist();
        audio.playSfx('tap');
        renderAll();
      });
    }
    const plus = player.querySelector('[data-testid="lab-effort-plus"]');
    if (plus) {
      plus.addEventListener('click', () => {
        if (running) return;
        effortN = Math.min(MAX_EFFORT, effortN + 1);
        lastOutcome = null;
        persist();
        audio.playSfx('tap');
        renderAll();
      });
    }

    const clear = player.querySelector('[data-testid="lab-clear"]');
    if (clear) {
      clear.addEventListener('click', () => {
        if (running) return;
        parts = [];
        selectedUid = null;
        armedPartId = null;
        lastOutcome = null;
        persist();
        audio.playSfx('tap');
        renderAll();
      });
    }

    const run = player.querySelector('[data-testid="lab-run"]');
    if (run) run.addEventListener('click', runTest);

    const svg = player.querySelector('.lab-stage');
    if (svg) svg.addEventListener('pointerdown', onStageDown);
  }

  renderAll();

  return () => {
    alive = false;
    if (rafCleanup) rafCleanup();
    document.querySelectorAll('.lab-ghost').forEach((g) => g.remove());
  };
}
