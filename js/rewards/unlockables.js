// Earned unlockables: big rewards that are unlocked by playing, not bought.
// Each unlockable changes something visible in the game. Unlocking one shows a
// celebration card just like a badge.

import * as audio from '../core/audio.js';
import { confetti } from '../core/ui.js';
import { celebrateBadges } from './badgeCelebration.js';

function countLearned(profile) {
  return Object.values(profile?.lessons || {}).filter((l) => l && l.completed).length;
}

function countSolved(profile) {
  return Object.values(profile?.puzzles || {}).filter((p) => p && p.solved).length;
}

export const UNLOCKABLES = [
  {
    id: 'robot-buddy',
    name: 'Robot Buddy',
    description: 'A friendly robot stands next to your avatar on the Awards screen.',
    hint: 'Solve 3 puzzles to earn a robot buddy.',
    icon: 'wrench',
    color: '#1C63C9',
    bg: '#DCECFF',
    check: (p) => countSolved(p) >= 3,
  },
  {
    id: 'golden-trophy-shelf',
    name: 'Golden Trophy Shelf',
    nameShort: 'Trophy Shelf',
    description: 'A golden shelf shows off your stars in the Rewards area.',
    hint: 'Finish all 6 lessons to earn the golden trophy shelf.',
    icon: 'trophy',
    color: '#A66A00',
    bg: '#FFF0CC',
    check: (p) => countLearned(p) >= 6,
  },
  {
    id: 'champion-frame',
    name: 'Champion Frame',
    description: 'A golden frame around your avatar and the Champion title.',
    hint: 'Earn the Quest Champion badge to unlock the champion frame.',
    icon: 'sparkle',
    color: '#7A4A00',
    bg: '#FFE8A8',
    check: (p) => !!(p?.badges && p.badges['quest-champion']),
  },
];

export function getUnlockable(id) {
  return UNLOCKABLES.find((u) => u.id === id) || null;
}

export function earnedUnlockableList(profile) {
  const map = profile?.unlockables || {};
  return UNLOCKABLES.filter((u) => !!map[u.id]);
}

/** Add any newly earned unlockables to the profile. Returns the ids that are new. */
export function evaluateUnlockables(profile) {
  if (!profile) return [];
  if (!profile.unlockables || typeof profile.unlockables !== 'object') profile.unlockables = {};
  const newlyEarned = [];
  const now = Date.now();
  for (const unlockable of UNLOCKABLES) {
    if (!profile.unlockables[unlockable.id] && unlockable.check(profile)) {
      profile.unlockables[unlockable.id] = now;
      newlyEarned.push(unlockable.id);
    }
  }
  if (newlyEarned.length) {
    const list = UNLOCKABLES.filter((u) => newlyEarned.includes(u.id));
    celebrateBadges(list);
  }
  return newlyEarned;
}
