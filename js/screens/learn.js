// Lesson trail: all machine lessons with progress.

import { icon, machineIcon } from '../core/icons.js';
import { esc, pageHeader } from '../core/ui.js';
import { LESSONS, isLessonUnlocked } from '../lessons/index.js';
import { countLearned } from '../rewards/rewards.js';

export function renderLearnMap(root, ctx) {
  const profile = ctx.profile;
  const learned = countLearned(profile);

  const cards = LESSONS.map((lesson, index) => {
    const state = profile.lessons?.[lesson.id];
    const done = !!state?.completed;
    const best = state?.bestScore ?? 0;
    const total = state?.total || lesson.quiz.length;
    const unlocked = isLessonUnlocked(profile, lesson.id);
    const machineId = lesson.machineId || lesson.id;
    const status = !unlocked
      ? 'Locked: finish the first lesson'
      : done
        ? `${icon('check', { size: 14 })} Learned · Quiz best ${best}/${total}`
        : `Start lesson ${icon('next', { size: 14 })}`;
    return `<button type="button" class="trail-card${done ? ' is-done' : ''}${unlocked ? '' : ' is-locked'}" ${unlocked ? `data-nav="#/lesson/${lesson.id}"` : 'disabled'} data-testid="lesson-card-${lesson.id}" style="--c:${lesson.color};--soft:${lesson.soft}" ${unlocked ? '' : 'aria-disabled="true"'}>
      <span class="trail-icon">${machineIcon(machineId, { size: 64 })}</span>
      <span class="trail-body">
        <span class="trail-kicker">Stop ${index + 1} · ${esc(lesson.nickname)}</span>
        <strong class="trail-name">${esc(lesson.name)}</strong>
        <span class="trail-tag">${esc(lesson.heroLine)}</span>
        <span class="trail-status">${status}</span>
      </span>
      <span class="trail-go">${icon(unlocked ? (done ? 'rotate' : 'next') : 'lock', { size: 22 })}</span>
    </button>`;
  }).join('');

  root.innerHTML = `<div class="learn-screen" data-testid="learn-screen">
    ${pageHeader({ title: 'Machine Trail', subtitle: 'Learn', right: `<span class="pill pill-sun">${learned} of ${LESSONS.length} learned</span>` })}
    <p class="screen-intro">Twelve short lessons with pictures, real-life examples, and a quick quiz.</p>
    <div class="trail-list">${cards}</div>
    <div class="trail-foot">
      <span class="pill pill-mint">${icon('bulb', { size: 14 })} Learning comes first</span>
      <p>Every puzzle starts with a short idea to learn before you play.</p>
    </div>
  </div>`;
  return null;
}
