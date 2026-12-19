// Shared UI helpers: escaping, small HTML builders, toasts, modals, stars, confetti.

import { icon } from './icons.js';

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function $(selector, root = document) {
  return root.querySelector(selector);
}

export function $$(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

export function starsHtml(count, max = 3, { size = 20, className = '' } = {}) {
  const n = Math.max(0, Math.min(max, Number(count) || 0));
  let html = `<span class="stars ${className}" aria-label="${n} of ${max} stars">`;
  for (let i = 0; i < max; i += 1) {
    html += `<span class="star ${i < n ? 'is-on' : 'is-off'}">${icon('star', { size })}</span>`;
  }
  return `${html}</span>`;
}

export function coinHtml(amount) {
  return `<span class="coin-pill">${icon('coin', { size: 20 })}<span>${Number(amount) || 0}</span></span>`;
}

export function progressBar(value, max, { label = '', tone = 'blue' } = {}) {
  const pct = max > 0 ? Math.max(0, Math.min(100, Math.round((value / max) * 100))) : 0;
  return `<div class="progress ${tone}" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${value}" aria-label="${esc(label || 'Progress')}">
    <span class="progress-fill" style="width:${pct}%"></span>
  </div>`;
}

export function pill(text, tone = 'blue') {
  return `<span class="pill pill-${tone}">${esc(text)}</span>`;
}

/** Small message at the bottom of the screen. */
export function toast(message, { tone = 'info', duration = 2400 } = {}) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const node = document.createElement('div');
  node.className = `toast toast-${tone}`;
  node.textContent = message;
  root.appendChild(node);
  window.setTimeout(() => {
    node.classList.add('is-leaving');
    window.setTimeout(() => node.remove(), 260);
  }, duration);
}

/**
 * Open a centered modal. Resolves with the chosen action value, or null if dismissed.
 * actions: [{ label, value, variant: 'primary'|'ghost'|'danger', testId }]
 */
export function openModal({ title = '', body = '', actions = [], dismissible = true, className = '' }) {
  return new Promise((resolve) => {
    const root = document.getElementById('overlay-root');
    if (!root) {
      resolve(null);
      return;
    }
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `<section class="modal-card ${className}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      ${title ? `<h2 class="modal-title">${esc(title)}</h2>` : ''}
      <div class="modal-body">${body}</div>
      <div class="modal-actions">
        ${actions
          .map(
            (a, i) =>
              `<button type="button" class="btn ${a.variant === 'primary' ? 'btn-primary' : a.variant === 'danger' ? 'btn-danger' : 'btn-ghost'}" data-modal-action="${i}" ${a.testId ? `data-testid="${esc(a.testId)}"` : ''}>${esc(a.label)}</button>`,
          )
          .join('')}
      </div>
    </section>`;
    root.appendChild(backdrop);
    let settled = false;
    const close = (value) => {
      if (settled) return;
      settled = true;
      document.removeEventListener('keydown', onKey);
      backdrop.classList.add('is-closing');
      window.setTimeout(() => backdrop.remove(), 160);
      resolve(value);
    };
    const onKey = (event) => {
      if (event.key === 'Escape' && dismissible) close(null);
    };
    document.addEventListener('keydown', onKey);
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop && dismissible) close(null);
      const btn = event.target.closest('[data-modal-action]');
      if (btn) {
        const action = actions[Number(btn.dataset.modalAction)];
        close(action ? action.value : null);
      }
    });
    window.setTimeout(() => {
      const focusTarget = backdrop.querySelector('[data-modal-action].btn-primary') || backdrop.querySelector('[data-modal-action]');
      if (focusTarget) focusTarget.focus({ preventScroll: true });
    }, 30);
  });
}

const CONFETTI_COLORS = ['#FFD447', '#FF7A59', '#3B9EFF', '#39C99B', '#8B6CFF', '#FF7EB6'];

export function confetti({ count = 34 } = {}) {
  const root = document.getElementById('confetti-root');
  if (!root) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const total = reduce ? Math.min(8, count) : count;
  for (let i = 0; i < total; i += 1) {
    const piece = document.createElement('i');
    piece.className = 'confetti-piece';
    piece.style.left = `${5 + Math.random() * 90}%`;
    piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    piece.style.setProperty('--fall-time', `${1.5 + Math.random() * 1.1}s`);
    piece.style.setProperty('--fall-delay', `${Math.random() * 0.35}s`);
    piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 140}px`);
    piece.style.setProperty('--spin', `${Math.random() * 900 - 450}deg`);
    piece.style.width = `${6 + Math.random() * 6}px`;
    piece.style.height = `${9 + Math.random() * 8}px`;
    root.appendChild(piece);
    window.setTimeout(() => piece.remove(), 3200);
  }
}

export function pageHeader({ title, subtitle = '', backHash = '', backLabel = 'Back', right = '' }) {
  return `<div class="page-head">
    <div class="page-head-row">
      ${backHash ? `<button type="button" class="icon-btn back-btn" data-nav="${backHash}" aria-label="${esc(backLabel)}" data-testid="page-back">${icon('back', { size: 24 })}</button>` : '<span></span>'}
      <div class="page-head-titles">
        ${subtitle ? `<p class="eyebrow">${esc(subtitle)}</p>` : ''}
        <h1 class="page-title">${esc(title)}</h1>
      </div>
      <div class="page-head-right">${right}</div>
    </div>
  </div>`;
}

export function emptyState(title, text, action = '') {
  return `<div class="empty-state">
    <div class="empty-art">${icon('sparkle', { size: 36 })}</div>
    <h3>${esc(title)}</h3>
    <p>${esc(text)}</p>
    ${action}
  </div>`;
}
