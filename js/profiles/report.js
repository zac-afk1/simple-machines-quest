// Parent progress report: builds a plain-text summary on the phone and copies it.
// No network calls. Works offline and in Node (for tests).

import { MACHINE_ORDER, MACHINES } from '../core/machines.js';
import { LESSONS } from '../lessons/index.js';
import { PUZZLES } from '../puzzles/puzzleData.js';
import { BADGES, earnedBadgeList } from '../rewards/badges.js';
import { countLearned, countSolved, totalStars } from '../rewards/rewards.js';

function formatDate(value) {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatBoost(value) {
  const n = Number(value) || 0;
  if (n <= 0) return '0x';
  return `${Math.round(n * 10) / 10}x`;
}

/** Plain-text report for one child. */
export function buildReport(profile, { now = new Date() } = {}) {
  if (!profile) return '';
  const name = profile.name || 'Explorer';
  const lessonsDone = countLearned(profile);
  const puzzlesDone = countSolved(profile);
  const stars = totalStars(profile);
  const maxStars = PUZZLES.length * 3;
  const builder = profile.builder || {};
  const runs = Math.max(0, Math.floor(Number(builder.runs) || 0));
  const successes = Math.max(0, Math.floor(Number(builder.successes) || 0));
  const earned = earnedBadgeList(profile);
  const earnedIds = new Set(earned.map((b) => b.id));
  const coins = Math.max(0, Math.floor(Number(profile.coins) || 0));

  const lines = [];
  lines.push('Simple Machines Quest - Progress Report');
  lines.push(`Kid: ${name}`);
  lines.push(`Date: ${formatDate(now)}`);
  lines.push('');
  lines.push('Totals');
  lines.push(`- Lessons finished: ${lessonsDone} of ${LESSONS.length}`);
  lines.push(`- Puzzles solved: ${puzzlesDone} of ${PUZZLES.length}`);
  lines.push(`- Stars: ${stars} of ${maxStars}`);
  lines.push(`- Coins: ${coins}`);
  lines.push(
    `- Builder challenges: ${successes} finished from ${runs} ${runs === 1 ? 'try' : 'tries'} (best boost ${formatBoost(builder.bestBoost)})`,
  );
  lines.push(`- Badges: ${earned.length} of ${BADGES.length}`);
  lines.push('');
  lines.push('By machine');

  for (const id of MACHINE_ORDER) {
    const machine = MACHINES[id];
    const lesson = LESSONS.find((l) => l.id === id);
    const lessonState = profile.lessons?.[id];
    const lessonDone = !!lessonState?.completed;
    const total = lessonState?.total || lesson?.quiz?.length || 3;
    const best = lessonDone ? lessonState.bestScore ?? 0 : 0;
    const lessonText = lessonDone
      ? `lesson done, quiz best ${best}/${total}`
      : 'lesson not done yet';

    const puzzle = PUZZLES.find((p) => p.machineId === id);
    let puzzleText = 'no puzzle yet';
    if (puzzle) {
      const puzzleState = profile.puzzles?.[puzzle.id];
      puzzleText = puzzleState?.solved
        ? `puzzle ${puzzle.title}: solved, ${puzzleState.bestStars || 0} of 3 stars`
        : `puzzle ${puzzle.title}: not solved yet`;
    }
    lines.push(`- ${machine.name}: ${lessonText}; ${puzzleText}`);
  }

  lines.push('');
  lines.push('Badges earned');
  if (earned.length) {
    for (const badge of earned) lines.push(`- ${badge.name}: ${badge.description}`);
  } else {
    lines.push('- None yet');
  }
  const left = BADGES.filter((b) => !earnedIds.has(b.id));
  if (left.length) {
    lines.push('');
    lines.push('Badges to go');
    for (const badge of left) lines.push(`- ${badge.name}: ${badge.hint || badge.description}`);
  }
  lines.push('');
  lines.push('Saved only on this device.');
  return lines.join('\n');
}

function legacyCopy(text) {
  if (typeof document === 'undefined') return false;
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '0';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch (err) {
    return false;
  }
}

/** Copy text to the clipboard. Resolves true when the copy worked. */
export function copyText(text) {
  const value = String(text ?? '');
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard
      .writeText(value)
      .then(() => true)
      .catch(() => legacyCopy(value));
  }
  return Promise.resolve(legacyCopy(value));
}
