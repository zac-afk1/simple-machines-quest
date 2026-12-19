// Save data, kid profiles, and autosave to localStorage.
// Everything stays on this device. There are no accounts and no network calls.

import { evaluateBadges } from '../rewards/badges.js';
import { evaluateUnlockables } from '../rewards/unlockables.js';

export const STORAGE_KEY = 'smq.save.v1';
export const SAVE_VERSION = 1;
export const AVATAR_DEFAULTS = { character: 'fox', color: 'coral', hat: 'explorer', face: 'none', body: 'none', back: 'none', held: 'none', feet: 'none' };

function freshProfileData() {
  return {
    coins: 0,
    lessons: {},
    puzzles: {},
    badges: {},
    unlockedItems: [],
    unlockables: {},
    builder: { runs: 0, successes: 0, bestBoost: 0, lastAt: null },
    history: [],
  };
}

export function createEmptyState() {
  return {
    version: SAVE_VERSION,
    profiles: [],
    activeProfileId: null,
    settings: { muted: false, music: true },
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

function numberOr(value, fallback = 0) {
  return Number.isFinite(Number(value)) ? Number(value) : fallback;
}

function normalizeProfile(raw) {
  const base = freshProfileData();
  const avatar = { ...AVATAR_DEFAULTS, ...(raw && typeof raw.avatar === 'object' ? raw.avatar : {}) };
  const profile = {
    id: String(raw?.id || `kid-${Math.random().toString(36).slice(2, 9)}`),
    name: String(raw?.name || 'Explorer').slice(0, 18),
    avatar,
    createdAt: numberOr(raw?.createdAt, Date.now()),
    coins: Math.max(0, Math.floor(numberOr(raw?.coins, 0))),
    lessons: raw?.lessons && typeof raw.lessons === 'object' ? raw.lessons : base.lessons,
    puzzles: raw?.puzzles && typeof raw.puzzles === 'object' ? raw.puzzles : base.puzzles,
    badges: raw?.badges && typeof raw.badges === 'object' ? raw.badges : base.badges,
    unlockedItems: Array.isArray(raw?.unlockedItems) ? raw.unlockedItems.filter((x) => typeof x === 'string') : [],
    unlockables: raw?.unlockables && typeof raw.unlockables === 'object' ? { ...raw.unlockables } : {},
    builder: { ...base.builder, ...(raw?.builder && typeof raw.builder === 'object' ? raw.builder : {}) },
    history: Array.isArray(raw?.history) ? raw.history.slice(-80) : [],
  };
  try {
    evaluateBadges(profile);
    evaluateUnlockables(profile);
  } catch (err) {
    // Never block loading a save because of reward evaluation.
  }
  return profile;
}

function normalizeState(raw) {
  const base = createEmptyState();
  if (!raw || typeof raw !== 'object') return base;
  const profiles = Array.isArray(raw.profiles) ? raw.profiles.map(normalizeProfile) : [];
  const activeExists = profiles.some((p) => p.id === raw.activeProfileId);
  return {
    version: SAVE_VERSION,
    profiles,
    activeProfileId: activeExists ? raw.activeProfileId : profiles[0]?.id || null,
    settings: {
      muted: !!raw.settings?.muted,
      music: raw.settings?.music !== false,
    },
    createdAt: numberOr(raw.createdAt, Date.now()),
    updatedAt: numberOr(raw.updatedAt, Date.now()),
  };
}

function readSave() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    return normalizeState(JSON.parse(raw));
  } catch (err) {
    return createEmptyState();
  }
}

let state = typeof window !== 'undefined' ? readSave() : createEmptyState();
let lastSaveError = null;

export function getState() {
  return state;
}

export function save() {
  state.updatedAt = Date.now();
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    lastSaveError = null;
  } catch (err) {
    lastSaveError = String(err && err.message ? err.message : err);
  }
}

/** Change state and autosave right away. Returns whatever the mutator returns. */
export function commit(mutator) {
  const result = mutator(state);
  save();
  return result;
}

/** Reload state from localStorage (useful after tests write a save by hand). */
export function reloadFromStorage() {
  state = readSave();
  return state;
}

export function getLastSaveError() {
  return lastSaveError;
}

export function getActiveProfile() {
  return state.profiles.find((p) => p.id === state.activeProfileId) || null;
}

export function makeProfileId() {
  return `kid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function addProfile({ name, avatar }) {
  return commit((s) => {
    const cleanName = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 14) || 'Explorer';
    const profile = normalizeProfile({
      ...freshProfileData(),
      id: makeProfileId(),
      name: cleanName,
      avatar: { ...AVATAR_DEFAULTS, ...(avatar || {}) },
      createdAt: Date.now(),
    });
    s.profiles.push(profile);
    s.activeProfileId = profile.id;
    return profile;
  });
}

export function setActiveProfile(id) {
  return commit((s) => {
    if (!s.profiles.some((p) => p.id === id)) return false;
    s.activeProfileId = id;
    return true;
  });
}

export function removeProfile(id) {
  return commit((s) => {
    const index = s.profiles.findIndex((p) => p.id === id);
    if (index === -1) return false;
    s.profiles.splice(index, 1);
    if (s.activeProfileId === id) {
      s.activeProfileId = s.profiles[0]?.id || null;
    }
    return true;
  });
}

export function pushHistory(profile, entry) {
  if (!profile) return;
  profile.history = Array.isArray(profile.history) ? profile.history : [];
  profile.history.push({ ts: Date.now(), ...entry });
  if (profile.history.length > 80) profile.history.splice(0, profile.history.length - 80);
}
