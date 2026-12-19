// Short badge celebration overlay. Plays when one or more badges unlock.
// Badges are passed in as full badge objects so this module has no cycle with badges.js.

import * as audio from '../core/audio.js';
import { confetti } from '../core/ui.js';
import { badgeArt } from './badgeArt.js';

const queue = [];
let showing = false;
let currentClose = null;

function ensureRoot() {
  if (typeof document === 'undefined') return null;
  return document.getElementById('overlay-root');
}

function showNext() {
  if (showing || typeof window === 'undefined') return;
  const badge = queue.shift();
  if (!badge) return;
  const root = ensureRoot();
  if (!root) {
    queue.length = 0;
    return;
  }
  showing = true;
  const node = document.createElement('div');
  node.className = 'badge-celebration';
  node.setAttribute('data-testid', 'badge-celebration');
  node.setAttribute('data-badge', badge.id);
  node.innerHTML = `<section class="badge-celebration-card" role="status" aria-live="polite" aria-label="Badge unlocked: ${badge.name}">
    <p class="badge-celebration-kicker">Badge unlocked!</p>
    <div class="badge-celebration-art">${badgeArt(badge, { size: 104 })}</div>
    <h2 class="badge-celebration-name">${badge.name}</h2>
    <p class="badge-celebration-desc">${badge.description}</p>
    <button type="button" class="btn btn-primary badge-celebration-btn" data-testid="badge-celebration-close">Nice!</button>
  </section>`;
  root.appendChild(node);

  audio.playSfx('badge');
  confetti({ count: 28 });

  let closed = false;
  let timer = null;
  const close = () => {
    if (closed) return;
    closed = true;
    currentClose = null;
    if (timer) window.clearTimeout(timer);
    node.classList.add('is-closing');
    window.setTimeout(() => {
      node.remove();
      showing = false;
      showNext();
    }, 170);
  };
  currentClose = close;
  timer = window.setTimeout(close, 3000);
  node.addEventListener('click', (event) => {
    if (event.target === node) close();
  });
  const btn = node.querySelector('[data-testid="badge-celebration-close"]');
  if (btn) {
    btn.addEventListener('click', () => {
      audio.playSfx('tap');
      close();
    });
  }
  window.setTimeout(() => {
    if (!closed && btn) btn.focus({ preventScroll: true });
  }, 40);
}

/** Show a short celebration for each newly earned badge, one after another. */
export function celebrateBadges(badges = []) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const list = (Array.isArray(badges) ? badges : [badges]).filter((b) => b && b.id);
  if (!list.length) return;
  queue.push(...list);
  showNext();
}

/** Remove any visible celebration right away (used when leaving a screen). */
export function clearCelebrations() {
  queue.length = 0;
  if (currentClose) currentClose();
}
