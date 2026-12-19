// Reward rules: coins, stars, badges and avatar looks.
// Every function here changes the given profile object. The caller commits the save.

import { pushHistory } from '../core/state.js';
import { machineName } from '../core/machines.js';
import { evaluateBadges } from './badges.js';
import { getAvatarItem, ownsAvatarItem } from './avatar.js';
import { evaluateUnlockables } from './unlockables.js';

export const COINS_PER_STAR = 10;
export const LESSON_COIN_BONUS = 5;
export const BUILDER_COIN_BONUS = 5;

/** 0 wrong tries = 3 stars, 1 wrong try = 2 stars, 2 or more = 1 star. */
export function starsForTries(wrongTries) {
  return Math.max(1, 3 - Math.max(0, Math.floor(Number(wrongTries) || 0)));
}

export function applyLessonReward(profile, lessonId, { score = 0, total = 3 } = {}) {
  const prev = profile.lessons[lessonId];
  const firstTime = !prev?.completed;
  const prevBest = prev?.bestScore || 0;
  const bestScore = Math.max(prevBest, score);
  profile.lessons[lessonId] = {
    completed: true,
    bestScore,
    lastScore: score,
    total,
    plays: (prev?.plays || 0) + 1,
    lastAt: Date.now(),
  };
  const coinsEarned = firstTime ? LESSON_COIN_BONUS : 0;
  profile.coins = (profile.coins || 0) + coinsEarned;
  if (firstTime) {
    pushHistory(profile, {
      type: 'lesson',
      id: lessonId,
      label: `Learned ${machineName(lessonId)}`,
      detail: `Quiz ${score}/${total}`,
      coins: coinsEarned,
    });
  } else if (score > prevBest) {
    pushHistory(profile, {
      type: 'lesson',
      id: lessonId,
      label: `New quiz best: ${machineName(lessonId)}`,
      detail: `Quiz ${score}/${total}`,
      coins: 0,
    });
  }
  const newBadges = evaluateBadges(profile);
  const newUnlockables = evaluateUnlockables(profile);
  return { firstTime, coinsEarned, newBadges, newUnlockables, bestScore, improved: score > prevBest };
}

export function applyPuzzleReward(profile, puzzleId, { wrongTries = 0 } = {}) {
  const stars = starsForTries(wrongTries);
  const prev = profile.puzzles[puzzleId];
  const prevBest = prev?.bestStars || 0;
  const firstSolve = !prev?.solved;
  const bestStars = Math.max(prevBest, stars);
  profile.puzzles[puzzleId] = {
    solved: true,
    bestStars,
    bestWrongTries: stars > prevBest ? wrongTries : prev?.bestWrongTries ?? wrongTries,
    lastWrongTries: wrongTries,
    plays: (prev?.plays || 0) + 1,
    solvedAt: prev?.solvedAt || Date.now(),
    lastAt: Date.now(),
  };
  const coinsEarned = Math.max(0, stars - prevBest) * COINS_PER_STAR;
  profile.coins = (profile.coins || 0) + coinsEarned;
  if (firstSolve || stars > prevBest) {
    pushHistory(profile, {
      type: 'puzzle',
      id: puzzleId,
      label: firstSolve ? 'Solved a puzzle!' : 'Beat your puzzle best!',
      detail: `${stars} star${stars === 1 ? '' : 's'} · ${puzzleId.replace(/-/g, ' ')}`,
      stars,
      coins: coinsEarned,
    });
  }
  const newBadges = evaluateBadges(profile);
  const newUnlockables = evaluateUnlockables(profile);
  return {
    newUnlockables,
    stars,
    prevBest,
    bestStars,
    firstSolve,
    improved: stars > prevBest,
    coinsEarned,
    newBadges,
  };
}

export function applyBuilderReward(profile, { success = false, boost = 1 } = {}) {
  if (!profile.builder || typeof profile.builder !== 'object') {
    profile.builder = { runs: 0, successes: 0, bestBoost: 0, lastAt: null };
  }
  profile.builder.runs = (profile.builder.runs || 0) + 1;
  profile.builder.lastAt = Date.now();
  let firstSuccess = false;
  let coinsEarned = 0;
  if (success) {
    firstSuccess = (profile.builder.successes || 0) === 0;
    profile.builder.successes = (profile.builder.successes || 0) + 1;
    profile.builder.bestBoost = Math.max(Number(profile.builder.bestBoost) || 0, Number(boost) || 1);
    if (firstSuccess) {
      coinsEarned = BUILDER_COIN_BONUS;
      profile.coins = (profile.coins || 0) + coinsEarned;
      pushHistory(profile, {
        type: 'builder',
        label: 'First contraption worked!',
        detail: 'Builder boost',
        coins: coinsEarned,
      });
    }
  }
  const newBadges = evaluateBadges(profile);
  const newUnlockables = evaluateUnlockables(profile);
  return { firstSuccess, coinsEarned, newBadges, newUnlockables, bestBoost: profile.builder.bestBoost };
}

/**
 * Buy an avatar look (if needed) and put it on the avatar right away.
 * Returns { ok, reason?, short?, purchased?, coinsSpent?, newBadges? }.
 */
export function buyOrEquipAvatarItem(profile, itemId) {
  const item = getAvatarItem(itemId);
  if (!item) return { ok: false, reason: 'missing' };
  let purchased = false;
  let coinsSpent = 0;
  if (!ownsAvatarItem(profile, item)) {
    if ((profile.coins || 0) < item.cost) {
      return { ok: false, reason: 'coins', short: item.cost - (profile.coins || 0) };
    }
    profile.coins -= item.cost;
    profile.unlockedItems = Array.isArray(profile.unlockedItems) ? profile.unlockedItems : [];
    profile.unlockedItems.push(item.id);
    purchased = true;
    coinsSpent = item.cost;
    pushHistory(profile, {
      type: 'shop',
      label: `New look: ${item.name}`,
      detail: 'Avatar Studio',
      coins: -coinsSpent,
    });
  }
  profile.avatar = { ...profile.avatar, [item.slot]: item.value };
  const newBadges = evaluateBadges(profile);
  const newUnlockables = evaluateUnlockables(profile);
  return { ok: true, purchased, coinsSpent, newBadges, newUnlockables, item };
}

export function countLearned(profile) {
  return Object.values(profile?.lessons || {}).filter((l) => l && l.completed).length;
}

export function countSolved(profile) {
  return Object.values(profile?.puzzles || {}).filter((p) => p && p.solved).length;
}

export function totalStars(profile) {
  return Object.values(profile?.puzzles || {}).reduce((sum, p) => sum + (p?.bestStars || 0), 0);
}
