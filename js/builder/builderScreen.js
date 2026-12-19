// Contraption Builder screen. Owns the sandbox UI and the run animation.
// The force math lives in physics.js. Saves and rewards go through ctx.actions.builderRun.

import * as audio from '../core/audio.js';
import { icon, machineIcon } from '../core/icons.js';
import { MACHINES, MACHINE_ORDER } from '../core/machines.js';
import { esc, confetti, toast } from '../core/ui.js';
import { getBadge } from '../rewards/badges.js';
import { renderContraptionLab } from './contraption.js';
import {
  EFFORT_TYPES,
  LOAD_OPTIONS,
  MAX_EFFORT,
  MAX_MACHINES,
  MIN_EFFORT,
  addMachine,
  computeContraption,
  effortTypeMeta,
  formatBoost,
  formatDistance,
  formatNewtons,
  getConfig,
  getConfigs,
  removeMachineAt,
  setMachineConfig,
} from './physics.js';

function arrowPath(type) {
  if (type === 'pull') return 'M49 132H36m0 0 5-5m-5 5 5 5';
  if (type === 'weight') return 'M42 124v16m0 0-5-5m5 5 5-5';
  return 'M35 132h14m0 0-5-5m5 5-5 5';
}

function feedbackIcon(tone) {
  if (tone === 'success') return 'check';
  if (tone === 'error') return 'close';
  return 'bulb';
}

function badgeChips(ids) {
  return (ids || [])
    .map((id) => getBadge(id))
    .filter(Boolean)
    .map((badge) => `<span class="result-badge">${icon(badge.icon, { size: 18 })} ${esc(badge.name)}</span>`)
    .join('');
}

function renderSandbox(root, ctx) {
  let machines = [];
  let effortType = 'push';
  let effortN = 10;
  let loadN = 20;
  let running = false;
  let lastOutcome = null;
  const timers = new Set();

  function later(fn, ms) {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
  }

  function currentResult() {
    return computeContraption({ machines, loadN, effortN, effortType });
  }

  function stageMarkup(res) {
    const solved = !!lastOutcome?.result?.success;
    const bays = [0, 1, 2]
      .map((i) => {
        const bx = 94 + i * 66;
        const machine = machines[i];
        const bay = machine
          ? `<g class="builder-bay is-filled${solved ? ' is-done' : ''}" data-bay="${i}" data-testid="builder-bay-${i}" transform="translate(${bx}, 40)">
              ${machineIcon(machine.type, { size: 52 })}
              <circle cx="46" cy="46" r="9" fill="#FFFFFF" stroke="#1E2B4F" stroke-width="2.5"/>
              <text x="46" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="#1E2B4F">${i + 1}</text>
            </g>`
          : `<g class="builder-bay is-empty" data-bay="${i}" transform="translate(${bx}, 40)">
              <rect x="1.5" y="1.5" width="49" height="49" rx="14" fill="#FFFFFF" fill-opacity=".55" stroke="#1E2B4F" stroke-opacity=".28" stroke-width="2.5" stroke-dasharray="5 6"/>
              <path d="M26 18v16M18 26h16" stroke="#1E2B4F" stroke-width="3.5" stroke-linecap="round" opacity=".38"/>
              <circle cx="46" cy="46" r="9" fill="#FFFFFF" stroke="#1E2B4F" stroke-width="2.5" opacity=".8"/>
              <text x="46" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="#1E2B4F" opacity=".75">${i + 1}</text>
            </g>`;
        return `${bay}<path d="M${bx + 26} 97V138" stroke="#1E2B4F" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round" opacity=".2"/>`;
      })
      .join('');

    return `<svg class="builder-stage" data-testid="builder-stage" viewBox="0 0 360 230" role="img" aria-label="Builder stage. A crate waits at the start, ${machines.length} machines sit on the bench, and a finish flag marks the goal.">
      <circle cx="314" cy="28" r="16" fill="#FFE27A"/>
      <g fill="#FFFFFF" opacity=".9"><ellipse cx="54" cy="26" rx="24" ry="9"/><ellipse cx="78" cy="23" rx="16" ry="7"/></g>
      <path d="M0 176 Q70 164 140 176 T280 170 T360 176V230H0Z" fill="#B9E8A2"/>
      <path d="M0 194H360V230H0Z" fill="#93D57D"/>
      <path d="M0 194H360" stroke="#6FC55F" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>
      <path d="M42 188V206" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round" opacity=".3"/>
      <text class="stage-label" x="42" y="222" text-anchor="middle">start</text>
      <g class="builder-flag${solved ? ' is-cheering' : ''}">
        <path d="M332 190V104" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>
        <path d="M332 106 304 117 332 128Z" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="332" cy="191" rx="16" ry="5" fill="#6FC55F" opacity=".6"/>
      </g>
      <text class="stage-label" x="332" y="222" text-anchor="middle">finish</text>
      ${bays}
      <g class="builder-crate" ${solved ? 'style="transform: translate(266px, 0px);"' : ''}>
        <rect x="22" y="150" width="40" height="38" rx="7" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4"/>
        <path d="M22 162h40M22 174h40M42 150v38" stroke="#B9854B" stroke-width="3" opacity=".65"/>
        <g class="builder-effort-badge">
          <circle cx="42" cy="132" r="15" fill="#FF7A59" stroke="#1E2B4F" stroke-width="3"/>
          <path d="${arrowPath(effortType)}" stroke="#FFFFFF" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </g>
      ${solved ? '<g class="builder-cheer"><path d="M270 64l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM294 82l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFD447"/></g>' : ''}
    </svg>`;
  }

  function feedbackMarkup(res) {
    const meta = effortTypeMeta(effortType);
    if (lastOutcome) {
      return `<div class="builder-feedback is-${lastOutcome.tone}" data-testid="builder-feedback" role="status" aria-live="polite">
        <span class="feedback-icon">${icon(feedbackIcon(lastOutcome.tone), { size: 19 })}</span><span>${lastOutcome.html}</span>
      </div>`;
    }
    if (!machines.length) {
      return `<div class="builder-feedback is-info" data-testid="builder-feedback" role="status" aria-live="polite">
        <span class="feedback-icon">${icon('bulb', { size: 19 })}</span>
        <span><strong>Start here:</strong> With no machines, the crate needs ${formatNewtons(res.effortNeededN)} of ${esc(meta.noun)}. Add a machine and see how it helps!</span>
      </div>`;
    }
    const html = res.success
      ? `<strong>Ready to test!</strong> Your ${formatNewtons(effortN)} ${esc(meta.noun)} is enough to move the crate. Press the button and watch!`
      : `<strong>Check the numbers.</strong> The crate needs ${formatNewtons(res.effortNeededN)}, but your ${esc(meta.noun)} is ${formatNewtons(effortN)}. Test it, then add a machine or raise your effort.`;
    return `<div class="builder-feedback ${res.success ? 'is-info' : 'is-warn'}" data-testid="builder-feedback" role="status" aria-live="polite">
      <span class="feedback-icon">${icon('bulb', { size: 19 })}</span><span>${html}</span>
    </div>`;
  }

  function resultMarkup() {
    if (!lastOutcome || !lastOutcome.result.success) return '';
    const res = lastOutcome.result;
    const reward = lastOutcome.reward || {};
    const stepsHtml = res.steps.length
      ? res.steps
          .map((step) => {
            const meta = MACHINES[step.type];
            return `<li class="report-step">
              <span class="report-step-icon">${machineIcon(step.type, { size: 34 })}</span>
              <div><strong>${esc(meta.name)} · ${esc(step.configLabel)}</strong><span>${esc(step.fact)}</span></div>
            </li>`;
          })
          .join('')
      : `<li class="report-step">
          <span class="report-step-icon report-step-bulb">${icon('bulb', { size: 24 })}</span>
          <div><strong>No machines this time</strong><span>You moved the full crate weight with your own effort. Add a machine and compare!</span></div>
        </li>`;
    const tradeoff =
      res.totalMA > 1.02
        ? `Your effort travels about ${formatDistance(res.effortDistanceM)} while the crate moves ${formatDistance(res.loadDistanceM)}. Less force, more distance!`
        : `Your effort travels about ${formatDistance(res.effortDistanceM)} while the crate moves ${formatDistance(res.loadDistanceM)}. Add a force-boosting machine to make the job easier.`;
    const badges = badgeChips(reward.newBadges);
    const coins = reward.coinsEarned > 0
      ? `<div class="result-coin-line">${icon('coin', { size: 23 })}<span>+${reward.coinsEarned} coins!</span></div>`
      : '';
    return `<div class="builder-result card" data-testid="builder-result" data-boost="${esc(formatBoost(res.totalMA))}" data-effort-needed="${res.effortNeededN.toFixed(4)}">
      <p class="eyebrow">Contraption report</p>
      <h2>${res.totalMA > 1.02 ? `${esc(formatBoost(res.totalMA))} boost. It moved!` : 'It moved!'}</h2>
      <div class="report-grid">
        <div><span>Your effort</span><strong>${formatNewtons(res.effortN)}</strong></div>
        <div><span>Effort needed</span><strong>${formatNewtons(res.effortNeededN)}</strong></div>
        <div><span>Machine boost</span><strong>${esc(formatBoost(res.totalMA))}</strong></div>
      </div>
      <ul class="report-steps">${stepsHtml}</ul>
      <p class="report-tradeoff">${esc(tradeoff)}</p>
      ${coins}
      ${badges ? `<div class="result-badge-list builder-badges">${badges}</div>` : ''}
    </div>`;
  }

  function tuneMarkup() {
    if (!machines.length) {
      return `<p class="panel-empty">No machines yet. Add one above, or test what happens with no machine at all!</p>`;
    }
    return `<div class="tune-list">${machines
      .map((machine, i) => {
        const meta = MACHINES[machine.type];
        const cfg = getConfig(machine.type, machine.config);
        const options = getConfigs(machine.type)
          .map(
            (c) => `<button type="button" class="tune-option${c.id === cfg.id ? ' is-active' : ''}" data-testid="builder-opt-${i}-${c.id}" data-action="tune" data-index="${i}" data-config="${c.id}" aria-pressed="${c.id === cfg.id}">
              <span>${esc(c.label)}</span><small>${esc(formatBoost(c.ma))}</small>
            </button>`,
          )
          .join('');
        return `<div class="tune-card" data-testid="builder-tune-${i}">
          <div class="tune-head">
            <span class="tune-icon">${machineIcon(machine.type, { size: 40 })}</span>
            <div class="grow"><strong>${i + 1}. ${esc(meta.name)}</strong><span>${esc(cfg.fact)}</span></div>
            <button type="button" class="icon-btn tune-remove" data-builder-remove="${i}" data-testid="builder-remove-${i}" aria-label="Remove ${esc(meta.name)}">${icon('trash', { size: 19 })}</button>
          </div>
          <div class="tune-options" role="group" aria-label="${esc(meta.name)} setup">${options}</div>
        </div>`;
      })
      .join('')}</div>`;
  }

  function renderAll() {
    const res = currentResult();
    const meta = effortTypeMeta(effortType);
    const status = running ? 'running' : lastOutcome ? (lastOutcome.result.success ? 'success' : 'failed') : 'idle';
    const full = machines.length >= MAX_MACHINES;
    const successCount = ctx.profile?.builder?.successes || 0;

    const tray = MACHINE_ORDER.map(
      (id) => `<button type="button" class="builder-tray-item" data-builder-add="${id}" data-testid="builder-machine-${id}" aria-label="Add ${esc(MACHINES[id].name)}" ${full ? 'disabled' : ''}>
        ${machineIcon(id, { size: 42 })}
        <span>${esc(MACHINES[id].shortName)}</span>
      </button>`,
    ).join('');

    const effortButtons = EFFORT_TYPES.map(
      (e) => `<button type="button" class="effort-type${e.id === effortType ? ' is-active' : ''}" data-builder-effort-type="${e.id}" data-testid="builder-effort-${e.id}" aria-pressed="${e.id === effortType}">
        ${icon(e.icon, { size: 20 })}<span>${esc(e.label)}</span>
      </button>`,
    ).join('');

    const loads = LOAD_OPTIONS.map(
      (n) => `<button type="button" class="load-chip${n === loadN ? ' is-active' : ''}" data-builder-load="${n}" data-testid="builder-load-${n}" aria-pressed="${n === loadN}">${n} N</button>`,
    ).join('');

    root.innerHTML = `<div class="builder-player${running ? ' is-running' : ''}" data-testid="builder-screen" data-status="${status}" data-machines="${machines.map((m) => m.type).join(',')}" data-success-count="${successCount}" data-effort="${effortN}" data-load="${loadN}">
      <div class="builder-title-row">
        <div>
          <p class="eyebrow">Open sandbox</p>
          <h1 class="page-title">Contraption Builder</h1>
        </div>
        <span class="pill pill-grape">${icon('wrench', { size: 15 })} Lab</span>
      </div>
      <p class="page-sub builder-sub">Add machines, tune them, then apply an effort. See how each machine helps!</p>

      <div class="builder-stage-card">
        ${stageMarkup(res)}
      </div>

      ${feedbackMarkup(res)}

      <section class="builder-panel card">
        <div class="panel-head">
          <h2><span class="step-dot">1</span> Add machines</h2>
          <span class="panel-count">${machines.length} / ${MAX_MACHINES}</span>
        </div>
        <div class="builder-tray" role="group" aria-label="Add a simple machine">${tray}</div>
        ${full ? '<p class="panel-note">Your bench is full. Remove a machine to add a different one.</p>' : ''}
      </section>

      <section class="builder-panel card">
        <div class="panel-head">
          <h2><span class="step-dot">2</span> Tune your machines</h2>
        </div>
        ${tuneMarkup()}
      </section>

      <section class="builder-panel card">
        <div class="panel-head">
          <h2><span class="step-dot">3</span> Apply an effort</h2>
        </div>
        <div class="effort-types" role="group" aria-label="Effort type">${effortButtons}</div>
        <p class="effort-blurb">${esc(meta.blurb)}</p>

        <div class="stepper-row">
          <span class="stepper-label">Effort strength</span>
          <div class="stepper">
            <button type="button" class="stepper-btn" data-testid="builder-effort-minus" aria-label="Less effort" ${effortN <= MIN_EFFORT ? 'disabled' : ''}>${icon('minus', { size: 22 })}</button>
            <strong class="stepper-value" data-testid="builder-effort-value">${effortN} N</strong>
            <button type="button" class="stepper-btn" data-testid="builder-effort-plus" aria-label="More effort" ${effortN >= MAX_EFFORT ? 'disabled' : ''}>${icon('plus', { size: 22 })}</button>
          </div>
        </div>

        <div class="stepper-row load-row">
          <span class="stepper-label">Crate weight</span>
          <div class="load-chips" role="group" aria-label="Crate weight">${loads}</div>
        </div>

        <div class="math-strip" data-testid="builder-math">
          <div><span>Your effort</span><strong data-testid="builder-your-effort">${formatNewtons(effortN)}</strong></div>
          <div><span>Effort needed</span><strong data-testid="builder-needed">${formatNewtons(res.effortNeededN)}</strong></div>
          <div><span>Machine boost</span><strong data-testid="builder-boost">${esc(formatBoost(res.totalMA))}</strong></div>
        </div>

        <button type="button" class="btn btn-primary btn-lg btn-block" data-testid="builder-apply">${esc(meta.action)} (${effortN} N)</button>
        <div class="builder-foot-row">
          <button type="button" class="text-btn" data-testid="builder-clear" ${machines.length === 0 ? 'disabled' : ''}>Clear bench</button>
        </div>
      </section>

      <div class="builder-result-slot" data-testid="builder-result-slot">${resultMarkup()}</div>
    </div>`;

    bind();
  }

  function bind() {
    const player = root.querySelector('.builder-player');
    if (!player) return;

    player.querySelectorAll('[data-builder-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (running) return;
        const next = addMachine(machines, btn.dataset.builderAdd);
        if (next.length === machines.length) {
          toast('Your bench is full. Remove a machine first.', { tone: 'warn' });
          return;
        }
        machines = next;
        lastOutcome = null;
        audio.playSfx('place');
        renderAll();
      });
    });

    player.querySelectorAll('[data-action="tune"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (running) return;
        machines = setMachineConfig(machines, Number(btn.dataset.index), btn.dataset.config);
        lastOutcome = null;
        audio.playSfx('select');
        renderAll();
      });
    });

    player.querySelectorAll('[data-builder-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (running) return;
        machines = removeMachineAt(machines, Number(btn.dataset.builderRemove));
        lastOutcome = null;
        audio.playSfx('tap');
        renderAll();
      });
    });

    player.querySelectorAll('[data-builder-effort-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (running) return;
        effortType = btn.dataset.builderEffortType;
        lastOutcome = null;
        audio.playSfx('tap');
        renderAll();
      });
    });

    player.querySelectorAll('[data-builder-load]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (running) return;
        loadN = Number(btn.dataset.builderLoad);
        lastOutcome = null;
        audio.playSfx('tap');
        renderAll();
      });
    });

    const minus = player.querySelector('[data-testid="builder-effort-minus"]');
    if (minus) {
      minus.addEventListener('click', () => {
        if (running) return;
        effortN = Math.max(MIN_EFFORT, effortN - 1);
        lastOutcome = null;
        audio.playSfx('tap');
        renderAll();
      });
    }
    const plus = player.querySelector('[data-testid="builder-effort-plus"]');
    if (plus) {
      plus.addEventListener('click', () => {
        if (running) return;
        effortN = Math.min(MAX_EFFORT, effortN + 1);
        lastOutcome = null;
        audio.playSfx('tap');
        renderAll();
      });
    }
    const clear = player.querySelector('[data-testid="builder-clear"]');
    if (clear) {
      clear.addEventListener('click', () => {
        if (running) return;
        machines = [];
        lastOutcome = null;
        audio.playSfx('tap');
        renderAll();
      });
    }
    const apply = player.querySelector('[data-testid="builder-apply"]');
    if (apply) apply.addEventListener('click', applyEffort);
  }

  function applyEffort() {
    if (running) return;
    const res = currentResult();
    const reward = ctx.actions.builderRun({ success: res.success, boost: res.totalMA });
    running = true;
    lastOutcome = null;

    const player = root.querySelector('.builder-player');
    if (player) {
      player.classList.add('is-running');
      player.dataset.status = 'running';
    }
    const applyBtn = root.querySelector('[data-testid="builder-apply"]');
    if (applyBtn) applyBtn.disabled = true;
    const feedback = root.querySelector('[data-testid="builder-feedback"]');
    if (feedback) {
      feedback.className = 'builder-feedback is-info';
      feedback.innerHTML = `<span class="feedback-icon">${icon('bulb', { size: 19 })}</span><span><strong>Here goes!</strong> Watch your contraption move...</span>`;
    }
    audio.playSfx('tap');

    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const crate = root.querySelector('.builder-crate');
    const bays = Array.from(root.querySelectorAll('.builder-bay.is-filled'));

    if (res.success) {
      audio.playSfx('whoosh');
      bays.forEach((bay, i) => {
        const start = 240 + i * 280;
        later(() => {
          bay.classList.add('is-working');
          audio.playSfx('place');
        }, start);
        later(() => bay.classList.remove('is-working'), start + 720);
      });

      const moveDelay = reduce ? 0 : 380 + Math.max(0, bays.length - 1) * 160;
      const moveDur = reduce ? 160 : 1500;
      let settled = false;
      if (crate && typeof crate.animate === 'function') {
        const half = Math.round(266 * 0.52);
        const anim = crate.animate(
          [
            { transform: 'translate(0px, 0px)' },
            { transform: 'translate(-5px, 0px)', offset: 0.1 },
            { transform: `translate(${half}px, -7px)`, offset: 0.56 },
            { transform: 'translate(266px, 0px)' },
          ],
          {
            duration: moveDur,
            delay: moveDelay,
            easing: 'cubic-bezier(0.3, 0.05, 0.3, 1)',
            fill: 'both',
          },
        );
        Promise.resolve(anim.finished)
          .then(() => {
            if (settled) return;
            settled = true;
            later(() => finishRun(res, reward), reduce ? 30 : 220);
          })
          .catch(() => {});
      }
      // Safety net if the animation promise never settles.
      later(
        () => {
          if (!settled && running) {
            settled = true;
            finishRun(res, reward);
          }
        },
        reduce ? 700 : 4400,
      );
    } else {
      audio.playSfx('wrong');
      bays.forEach((bay) => bay.classList.add('is-stuck'));
      if (crate && typeof crate.animate === 'function') {
        crate.animate(
          [
            { transform: 'translate(0px, 0px)' },
            { transform: 'translate(10px, 0px)' },
            { transform: 'translate(-8px, 0px)' },
            { transform: 'translate(5px, 0px)' },
            { transform: 'translate(0px, 0px)' },
          ],
          { duration: reduce ? 120 : 520, easing: 'ease-in-out' },
        );
      }
      later(() => finishRun(res, reward), reduce ? 160 : 850);
    }
  }

  function finishRun(res, reward) {
    if (!running) return;
    running = false;
    clearTimers();
    const meta = effortTypeMeta(res.effortType);
    let html;
    let tone;
    if (res.success) {
      tone = 'success';
      const boostLine =
        res.totalMA > 1.02
          ? `Your ${formatNewtons(res.effortN)} ${esc(meta.noun)} moved the ${formatNewtons(res.loadN)} crate with a ${esc(formatBoost(res.totalMA))} boost.`
          : `Your ${formatNewtons(res.effortN)} ${esc(meta.noun)} moved the ${formatNewtons(res.loadN)} crate all by itself!`;
      html = `<strong>Whoa, it moved!</strong> ${boostLine}`;
    } else {
      tone = 'error';
      html = `<strong>Not enough ${esc(meta.noun)}!</strong> The crate needs ${formatNewtons(res.effortNeededN)}, but your effort is ${formatNewtons(res.effortN)}. Add a machine, tune one, or raise your effort.`;
    }
    lastOutcome = { result: res, reward, html, tone };
    renderAll();
    if (res.success) {
      audio.playSfx('win');
      confetti({ count: 30 });
      const card = root.querySelector('[data-testid="builder-result"]');
      if (card) {
        try {
          card.scrollIntoView({ block: 'nearest' });
        } catch (err) {
          // Scrolling is a nice-to-have. The report is still on the page.
        }
      }
    }
  }

  renderAll();

  return () => {
    clearTimers();
  };
}

/* ---------- Builder mode tabs: Sandbox (free play) and Challenges (Contraption Lab) ---------- */

let activeBuilderTab = 'sandbox';

export function renderBuilderScreen(root, ctx) {
  let tab = activeBuilderTab;
  let cleanupChild = null;

  function mount() {
    if (typeof cleanupChild === 'function') {
      try {
        cleanupChild();
      } catch (err) {
        // Cleanup must never block the tab switch.
      }
    }
    cleanupChild = null;
    root.innerHTML = `<div class="builder-tabs" role="tablist" aria-label="Builder mode">
      <button type="button" role="tab" class="builder-tab-btn${tab === 'sandbox' ? ' is-active' : ''}" data-builder-tab="sandbox" data-testid="builder-tab-sandbox" aria-selected="${tab === 'sandbox'}">${icon('wrench', { size: 19 })}<span>Sandbox</span></button>
      <button type="button" role="tab" class="builder-tab-btn${tab === 'lab' ? ' is-active' : ''}" data-builder-tab="lab" data-testid="builder-tab-lab" aria-selected="${tab === 'lab'}">${icon('play', { size: 19 })}<span>Challenges</span><span class="tab-new">New</span></button>
    </div>
    <div class="builder-tab-body" data-testid="builder-tab-body"></div>`;
    const body = root.querySelector('.builder-tab-body');
    root.querySelectorAll('[data-builder-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.builderTab;
        if (next === tab) return;
        tab = next;
        activeBuilderTab = next;
        audio.playSfx('tap');
        mount();
      });
    });
    cleanupChild = tab === 'lab' ? renderContraptionLab(body, ctx) : renderSandbox(body, ctx);
  }

  mount();

  return () => {
    if (typeof cleanupChild === 'function') {
      try {
        cleanupChild();
      } catch (err) {
        // Cleanup must never block leaving the screen.
      }
    }
  };
}
