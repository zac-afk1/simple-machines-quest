// Badge definitions. Each badge has a check(profile) rule and is earned again automatically
// whenever rewards are evaluated. Earned badges are stored in profile.badges as { id: timestamp }.

function lessonCount(profile) {
  return Object.values(profile?.lessons || {}).filter((l) => l && l.completed).length;
}

function solvedPuzzleCount(profile) {
  return Object.values(profile?.puzzles || {}).filter((p) => p && p.solved).length;
}

export const BADGES = [
  {
    id: 'first-discovery',
    name: 'First Discovery',
    description: 'Finish your first lesson.',
    icon: 'bulb',
    color: '#8A5A00',
    bg: '#FFF0C2',
    check: (p) => lessonCount(p) >= 1,
  },
  {
    id: 'quiz-whiz',
    name: 'Quiz Whiz',
    description: 'Get every quiz question right in one lesson.',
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
    icon: 'flag',
    color: '#0A7A64',
    bg: '#D3F6EE',
    check: (p) => solvedPuzzleCount(p) >= 1,
  },
  {
    id: 'three-star-hero',
    name: 'Three-Star Hero',
    description: 'Earn 3 stars on a puzzle.',
    icon: 'star',
    color: '#A66A00',
    bg: '#FFF0CC',
    check: (p) => Object.values(p?.puzzles || {}).some((x) => x && x.solved && x.bestStars >= 3),
  },
  {
    id: 'machine-master',
    name: 'Machine Master',
    description: 'Finish the lesson and quiz for all six machines.',
    icon: 'trophy',
    color: '#5236AE',
    bg: '#EBE4FF',
    check: (p) => lessonCount(p) >= 6,
  },
  {
    id: 'contraption-captain',
    name: 'Contraption Captain',
    description: 'Make a contraption move in the Builder.',
    icon: 'wrench',
    color: '#B94E1B',
    bg: '#FFE5D6',
    check: (p) => (p?.builder?.successes || 0) >= 1,
  },
  {
    id: 'puzzle-pro',
    name: 'Puzzle Pro',
    description: 'Solve all six machine puzzles.',
    icon: 'puzzle',
    color: '#A62D61',
    bg: '#FFE0ED',
    check: (p) => solvedPuzzleCount(p) >= 6,
  },
  {
    id: 'style-star',
    name: 'Style Star',
    description: 'Unlock a new look for your avatar.',
    icon: 'palette',
    color: '#0A7A64',
    bg: '#D3F6EE',
    check: (p) => Array.isArray(p?.unlockedItems) && p.unlockedItems.length > 0,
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
  return newlyEarned;
}

export function earnedBadgeList(profile) {
  const map = profile?.badges || {};
  return BADGES.filter((b) => !!map[b.id]);
}
