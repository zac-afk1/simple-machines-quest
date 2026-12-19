// Badge definitions. Each badge has a check(profile) rule and is earned again automatically
// whenever rewards are evaluated. Earned badges are stored in profile.badges as { id: timestamp }.
// When a badge is newly earned, a short celebration overlay plays (see badgeCelebration.js).

import { celebrateBadges } from './badgeCelebration.js';

function lessonCount(profile) {
  return Object.values(profile?.lessons || {}).filter((l) => l && l.completed).length;
}

function solvedPuzzleCount(profile) {
  return Object.values(profile?.puzzles || {}).filter((p) => p && p.solved).length;
}

function threeStarPuzzleCount(profile) {
  return Object.values(profile?.puzzles || {}).filter((p) => p && p.solved && (p.bestStars || 0) >= 3).length;
}

function dayNumber(ts) {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return null;
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

/** Longest run of back-to-back days with any lesson, puzzle or builder play. */
function longestPlayStreak(profile) {
  const days = new Set();
  const add = (ts) => {
    const n = dayNumber(ts);
    if (n !== null) days.add(n);
  };
  for (const entry of profile?.history || []) {
    if (!entry || !['lesson', 'puzzle', 'builder'].includes(entry.type)) continue;
    add(entry.ts);
  }
  for (const item of Object.values(profile?.lessons || {})) {
    if (item) add(item.lastAt);
  }
  for (const item of Object.values(profile?.puzzles || {})) {
    if (item) {
      add(item.lastAt);
      add(item.solvedAt);
    }
  }
  if (profile?.builder?.lastAt) add(profile.builder.lastAt);
  const sorted = [...days].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let prev = null;
  for (const n of sorted) {
    run = prev !== null && n === prev + 1 ? run + 1 : 1;
    if (run > best) best = run;
    prev = n;
  }
  return best;
}

export const BADGES = [
  {
    id: 'first-discovery',
    name: 'First Discovery',
    description: 'Finish your first lesson.',
    hint: 'Open Learn and finish any lesson.',
    icon: 'bulb',
    color: '#8A5A00',
    bg: '#FFF0C2',
    check: (p) => lessonCount(p) >= 1,
  },
  {
    id: 'quiz-whiz',
    name: 'Quiz Whiz',
    description: 'Get every quiz question right in one lesson.',
    hint: 'Get all 3 quiz questions right in one lesson.',
    icon: 'sparkle',
    color: '#1C63C9',
    bg: '#DCECFF',
    check: (p) =>
      Object.values(p?.lessons || {}).some((l) => l && l.completed && l.total > 0 && l.bestScore >= l.total),
  },
  {
    id: 'puzzle-pioneer',
    name: 'Puzzle Pioneer',
    description: 'Solve your first puzzle.',
    hint: 'Open Puzzles and solve any puzzle.',
    icon: 'flag',
    color: '#0A7A64',
    bg: '#D3F6EE',
    check: (p) => solvedPuzzleCount(p) >= 1,
  },
  {
    id: 'three-star-hero',
    name: 'Three-Star Hero',
    description: 'Earn 3 stars on a puzzle.',
    hint: 'Solve a puzzle with no wrong tries.',
    icon: 'star',
    color: '#A66A00',
    bg: '#FFF0CC',
    check: (p) => Object.values(p?.puzzles || {}).some((x) => x && x.solved && x.bestStars >= 3),
  },
  {
    id: 'stellar-solver',
    name: 'Stellar Solver',
    description: 'Earn 3 stars on 3 different puzzles.',
    hint: 'Get 3 stars on 3 different puzzles.',
    icon: 'star',
    color: '#B98200',
    bg: '#FFF6D6',
    check: (p) => threeStarPuzzleCount(p) >= 3,
  },
  {
    id: 'contraption-captain',
    name: 'Contraption Captain',
    description: 'Make a contraption move in the Builder.',
    hint: 'In Build, make a crate move.',
    icon: 'wrench',
    color: '#B94E1B',
    bg: '#FFE5D6',
    check: (p) => (p?.builder?.successes || 0) >= 1,
  },
  {
    id: 'master-builder',
    name: 'Master Builder',
    description: 'Finish 3 builder challenges.',
    hint: 'In Build, make a crate move 3 times.',
    icon: 'wrench',
    color: '#A8431A',
    bg: '#FFE0CC',
    check: (p) => (p?.builder?.successes || 0) >= 3,
  },
  {
    id: 'seven-day-streak',
    name: 'Seven-Day Streak',
    description: 'Play on 7 days in a row.',
    hint: 'Play a lesson, puzzle or builder run on 7 days in a row.',
    icon: 'clock',
    color: '#C5431F',
    bg: '#FFE4D2',
    check: (p) => longestPlayStreak(p) >= 7,
  },
  {
    id: 'style-star',
    name: 'Style Star',
    description: 'Unlock a new look for your avatar.',
    hint: 'Buy any look in the Avatar Studio shop.',
    icon: 'palette',
    color: '#0A7A64',
    bg: '#D3F6EE',
    check: (p) => Array.isArray(p?.unlockedItems) && p.unlockedItems.length > 0,
  },
  {
    id: 'machine-master',
    name: 'Machine Master',
    description: 'Finish the lesson and quiz for all six machines.',
    hint: 'Finish the lessons for all 6 machines.',
    icon: 'trophy',
    color: '#5236AE',
    bg: '#EBE4FF',
    check: (p) => lessonCount(p) >= 6,
  },
  {
    id: 'puzzle-pro',
    name: 'Puzzle Pro',
    description: 'Solve all six machine puzzles.',
    hint: 'Solve all 6 machine puzzles.',
    icon: 'puzzle',
    color: '#A62D61',
    bg: '#FFE0ED',
    check: (p) => solvedPuzzleCount(p) >= 6,
  },
  {
    id: 'quest-champion',
    name: 'Quest Champion',
    description: 'Finish all six lessons and solve all six puzzles.',
    hint: 'Finish all 6 lessons and solve all 6 puzzles.',
    icon: 'trophy',
    color: '#7A4A00',
    bg: '#FFE8A8',
    check: (p) => lessonCount(p) >= 6 && solvedPuzzleCount(p) >= 6,
  },
];

export function getBadge(id) {
  return BADGES.find((b) => b.id === id) || null;
}

/** Add any newly earned badges to the profile. Returns the ids that are new. */
export function evaluateBadges(profile) {
  if (!profile) return [];
  if (!profile.badges || typeof profile.badges !== 'object') profile.badges = {};
  const newlyEarned = [];
  const now = Date.now();
  for (const badge of BADGES) {
    if (!profile.badges[badge.id] && badge.check(profile)) {
      profile.badges[badge.id] = now;
      newlyEarned.push(badge.id);
    }
  }
  if (newlyEarned.length) {
    celebrateBadges(BADGES.filter((b) => newlyEarned.includes(b.id)));
  }
  return newlyEarned;
}

export function earnedBadgeList(profile) {
  const map = profile?.badges || {};
  return BADGES.filter((b) => !!map[b.id]);
}
