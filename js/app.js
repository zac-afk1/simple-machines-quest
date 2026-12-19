// Core app: router, top bar, bottom navigation, save actions and startup.
// Screen modules own their own DOM; this file only connects them.

import {
  addProfile,
  commit,
  getActiveProfile,
  getState,
  removeProfile,
  setActiveProfile,
} from './core/state.js';
import * as audio from './core/audio.js';
import { icon } from './core/icons.js';
import { esc } from './core/ui.js';
import { avatarSVG } from './rewards/avatar.js';
import {
  applyBuilderReward,
  applyLessonReward,
  applyPuzzleReward,
  buyOrEquipAvatarItem,
} from './rewards/rewards.js';
import { renderWelcome } from './screens/welcome.js';
import { renderHome } from './screens/home.js';
import { renderLearnMap } from './screens/learn.js';
import { renderPuzzleMap } from './screens/puzzles.js';
import { renderLessonPlayer } from './lessons/lessonPlayer.js';
import { renderPuzzlePlayer } from './puzzles/puzzlePlayer.js';
import { renderBuilderScreen } from './builder/builderScreen.js';
import { renderRewardsScreen } from './rewards/rewardsScreen.js';
import { renderProfiles } from './profiles/profiles.js';
import { renderParent } from './profiles/parent.js';
import * as gate from './profiles/gate.js';

const appEl = document.getElementById('app');
const topbarEl = document.getElementById('topbar');
const screenEl = document.getElementById('screen');
const navEl = document.getElementById('bottom-nav');

const NAV_ITEMS = [
  { key: 'home', label: 'Home', icon: 'home', hash: '#/home' },
  { key: 'learn', label: 'Learn', icon: 'book', hash: '#/learn' },
  { key: 'puzzles', label: 'Puzzles', icon: 'puzzle', hash: '#/puzzles' },
  { key: 'build', label: 'Build', icon: 'wrench', hash: '#/build' },
  { key: 'rewards', label: 'Awards', icon: 'trophy', hash: '#/rewards' },
];

const ROUTES = {
  home: { nav: 'home', showNav: true, screen: (ctx) => renderHome(screenEl, ctx) },
  learn: { nav: 'learn', showNav: true, screen: (ctx) => renderLearnMap(screenEl, ctx) },
  lesson: { nav: 'learn', showNav: false, screen: (ctx, param) => renderLessonPlayer(screenEl, ctx, param) },
  puzzles: { nav: 'puzzles', showNav: true, screen: (ctx) => renderPuzzleMap(screenEl, ctx) },
  puzzle: { nav: 'puzzles', showNav: false, screen: (ctx, param) => renderPuzzlePlayer(screenEl, ctx, param) },
  build: { nav: 'build', showNav: true, screen: (ctx) => renderBuilderScreen(screenEl, ctx) },
  rewards: { nav: 'rewards', showNav: true, screen: (ctx) => renderRewardsScreen(screenEl, ctx) },
  profiles: { nav: null, showNav: true, screen: (ctx) => renderProfiles(screenEl, ctx) },
  parent: { nav: null, showNav: true, screen: (ctx) => renderParent(screenEl, ctx) },
};

let cleanup = null;
let currentRoute = 'welcome';

function parseHash() {
  const raw = String(window.location.hash || '').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  return { name: parts[0] || '', param: decodeURIComponent(parts.slice(1).join('/') || '') };
}

function navigate(hash) {
  if (window.location.hash === hash) {
    renderRoute();
  } else {
    window.location.hash = hash;
  }
}

function renderTopbar(profile) {
  const state = getState();
  const muted = !!state.settings.muted;
  topbarEl.innerHTML = `
    <button type="button" class="topbar-profile-btn" data-nav="#/profiles" data-testid="topbar-profile" aria-label="Switch kid or open profiles">
      <span class="topbar-avatar" data-testid="topbar-avatar">${avatarSVG(profile.avatar, { size: 44, frame: !!(profile.unlockables && profile.unlockables['champion-frame']) })}</span>
      <span class="topbar-name" data-testid="topbar-name">${esc(profile.name)}</span>
    </button>
    <span class="topbar-spacer"></span>
    <span class="coin-pill" data-testid="topbar-coins" aria-label="${profile.coins || 0} coins">${icon('coin', { size: 20 })}<span>${profile.coins || 0}</span></span>
    <button type="button" class="icon-btn${muted ? ' is-muted' : ''}" data-testid="mute-button" aria-label="${muted ? 'Turn sound on' : 'Mute sound'}" aria-pressed="${muted}">
      ${icon(muted ? 'mute' : 'volume', { size: 24 })}
    </button>`;
  const muteBtn = topbarEl.querySelector('[data-testid="mute-button"]');
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      const next = !getState().settings.muted;
      actions.setMuted(next);
      if (!next) audio.playSfx('tap');
    });
  }
}

function renderNav(activeKey) {
  navEl.innerHTML = NAV_ITEMS.map(
    (item) => `<button type="button" class="nav-btn${item.key === activeKey ? ' is-active' : ''}" data-nav="${item.hash}" data-testid="nav-${item.key}" aria-label="${item.label}" ${item.key === activeKey ? 'aria-current="page"' : ''}>
      ${icon(item.icon, { size: 25 })}<span>${item.label}</span>
    </button>`,
  ).join('');
}

function updateChrome(routeName) {
  const profile = getActiveProfile();
  if (!profile || routeName === 'welcome') {
    topbarEl.hidden = true;
    navEl.hidden = true;
    appEl.classList.add('no-chrome');
    return;
  }
  const meta = ROUTES[routeName] || ROUTES.home;
  appEl.classList.remove('no-chrome');
  topbarEl.hidden = false;
  renderTopbar(profile);
  if (meta.showNav) {
    navEl.hidden = false;
    renderNav(meta.nav);
  } else {
    navEl.hidden = true;
  }
}

function refreshChrome() {
  updateChrome(currentRoute);
}

const actions = {
  addProfile(data) {
    const profile = addProfile(data);
    refreshChrome();
    return profile;
  },
  removeProfile(id) {
    const ok = removeProfile(id);
    refreshChrome();
    return ok;
  },
  setActiveProfile(id) {
    const ok = setActiveProfile(id);
    refreshChrome();
    return ok;
  },
  completeLesson(lessonId, { score, total }) {
    const result = commit((state) => {
      const profile = getActiveProfile();
      if (!profile) return null;
      return applyLessonReward(profile, lessonId, { score, total });
    });
    refreshChrome();
    return result;
  },
  solvePuzzle(puzzleId, { wrongTries } = {}) {
    const result = commit((state) => {
      const profile = getActiveProfile();
      if (!profile) return null;
      return applyPuzzleReward(profile, puzzleId, { wrongTries });
    });
    refreshChrome();
    return result;
  },
  builderRun({ success, boost } = {}) {
    const result = commit((state) => {
      const profile = getActiveProfile();
      if (!profile) return null;
      return applyBuilderReward(profile, { success, boost });
    });
    refreshChrome();
    return result;
  },
  buyAvatarItem(itemId) {
    const result = commit((state) => {
      const profile = getActiveProfile();
      if (!profile) return { ok: false, reason: 'missing' };
      return buyOrEquipAvatarItem(profile, itemId);
    });
    refreshChrome();
    return result;
  },
  setMuted(value) {
    commit((state) => {
      state.settings.muted = !!value;
    });
    audio.setMuted(!!value);
    refreshChrome();
    return !!value;
  },
};

const ctx = {
  get state() {
    return getState();
  },
  get profile() {
    return getActiveProfile();
  },
  actions,
  navigate,
  refreshChrome,
  rerender: () => renderRoute(),
};

function renderRoute() {
  if (typeof cleanup === 'function') {
    try {
      cleanup();
    } catch (err) {
      // Cleanup must never block the next screen.
    }
  }
  cleanup = null;

  const { name, param } = parseHash();
  const profile = getActiveProfile();

  if (!profile) {
    currentRoute = 'welcome';
    if (window.location.hash !== '#/welcome') {
      try {
        window.history.replaceState(null, '', '#/welcome');
      } catch (err) {
        // Hash replacement is only cosmetic.
      }
    }
    cleanup = renderWelcome(screenEl, ctx) || null;
    updateChrome('welcome');
    window.scrollTo(0, 0);
    return;
  }

  let routeName = name;
  if (!routeName || routeName === 'welcome' || !ROUTES[routeName]) {
    routeName = 'home';
    if (ROUTES[name] === undefined && window.location.hash !== '#/home') {
      try {
        window.history.replaceState(null, '', '#/home');
      } catch (err) {
        // Hash replacement is only cosmetic.
      }
    }
  }

  currentRoute = routeName;
  const route = ROUTES[routeName];
  const result = route.screen(ctx, param);
  if (typeof result === 'function') cleanup = result;
  updateChrome(routeName);
  window.scrollTo(0, 0);
}

/* ---------- Global events ---------- */

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-nav]');
  if (!target || target.disabled) return;
  event.preventDefault();
  audio.playSfx('tap');
  navigate(target.dataset.nav);
});

window.addEventListener('hashchange', renderRoute);

function firstGesture() {
  audio.unlockAudio();
  window.removeEventListener('pointerdown', firstGesture, true);
  window.removeEventListener('keydown', firstGesture, true);
}
window.addEventListener('pointerdown', firstGesture, true);
window.addEventListener('keydown', firstGesture, true);

/* ---------- Startup ---------- */

const bootState = getState();
audio.initAudio({
  muted: !!bootState.settings.muted,
  music: bootState.settings.music !== false,
});

renderRoute();

// Debug handle for tests and for future tools. Read-only helpers; change state through the UI.
window.SMQ = {
  version: '1.0.0',
  getState,
  getActiveProfile,
  getAudioState: audio.getAudioState,
  gate,
};

if ('serviceWorker' in navigator && window.location.protocol.indexOf('http') === 0) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Offline support is optional. The game still works online without it.
    });
  });
}
