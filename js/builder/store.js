// Per-kid save data for the Contraption Lab: the built machine and challenge stars.
// Stored inside the kid profile's existing `builder` object, so it follows the kid
// across profile switches and reloads without touching the shared state module.

import { commit, getActiveProfile } from '../core/state.js';
import { PARTS, clampPartX } from './parts.js';
import { CHALLENGES } from './challenges.js';

function cleanParts(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  const out = [];
  for (const item of raw) {
    if (!item || !PARTS[item.partId]) continue;
    const def = PARTS[item.partId];
    const uid = typeof item.uid === 'string' && item.uid && !seen.has(item.uid) ? item.uid : `p-${out.length + 1}-${Math.random().toString(36).slice(2, 6)}`;
    seen.add(uid);
    out.push({
      uid,
      partId: item.partId,
      config: def.configs.includes(item.config) ? item.config : def.defaultConfig,
      x: clampPartX(item.partId, Number(item.x) || 180),
    });
    if (out.length >= 3) break;
  }
  return out;
}

/** Read the saved machine for the active kid. Returns null when nothing is saved. */
export function loadLabMachine() {
  const profile = getActiveProfile();
  const saved = profile?.builder?.lab;
  if (!saved || typeof saved !== 'object') return null;
  const challengeId = CHALLENGES.some((c) => c.id === saved.challengeId) ? saved.challengeId : null;
  const effortN = Number.isFinite(Number(saved.effortN)) ? Math.max(1, Math.min(20, Math.round(Number(saved.effortN)))) : null;
  return { challengeId, effortN, parts: cleanParts(saved.parts) };
}

/** Save the built machine for the active kid. */
export function saveLabMachine({ challengeId, effortN, parts }) {
  return commit(() => {
    const profile = getActiveProfile();
    if (!profile) return null;
    if (!profile.builder || typeof profile.builder !== 'object') profile.builder = {};
    profile.builder.lab = {
      challengeId: challengeId || null,
      effortN: Math.max(1, Math.min(20, Math.round(Number(effortN) || 10))),
      parts: cleanParts(parts),
      savedAt: Date.now(),
    };
    return profile.builder.lab;
  });
}

/** Challenge results for the active kid: { [challengeId]: { passed, bestStars, plays, lastStars, lastAt } }. */
export function loadChallengeResults() {
  const profile = getActiveProfile();
  const raw = profile?.builder?.challenges;
  if (!raw || typeof raw !== 'object') return {};
  const out = {};
  for (const c of CHALLENGES) {
    const r = raw[c.id];
    if (!r || typeof r !== 'object') continue;
    out[c.id] = {
      passed: !!r.passed,
      bestStars: Math.max(0, Math.min(3, Math.round(Number(r.bestStars) || 0))),
      plays: Math.max(0, Math.round(Number(r.plays) || 0)),
      lastStars: Math.max(0, Math.min(3, Math.round(Number(r.lastStars) || 0))),
      lastAt: Number(r.lastAt) || null,
    };
  }
  return out;
}

/** Record one challenge run. Keeps the best star score. Returns the saved record. */
export function saveChallengeResult(challengeId, stars, passed) {
  return commit(() => {
    const profile = getActiveProfile();
    if (!profile) return null;
    if (!profile.builder || typeof profile.builder !== 'object') profile.builder = {};
    if (!profile.builder.challenges || typeof profile.builder.challenges !== 'object') profile.builder.challenges = {};
    const prev = profile.builder.challenges[challengeId] || {};
    const cleanStars = Math.max(0, Math.min(3, Math.round(Number(stars) || 0)));
    const record = {
      passed: !!prev.passed || !!passed,
      bestStars: Math.max(Number(prev.bestStars) || 0, cleanStars),
      plays: (Number(prev.plays) || 0) + 1,
      lastStars: cleanStars,
      lastAt: Date.now(),
    };
    profile.builder.challenges[challengeId] = record;
    return record;
  });
}

export function totalChallengeStars(results) {
  return Object.values(results || {}).reduce((sum, r) => sum + (Number(r?.bestStars) || 0), 0);
}
