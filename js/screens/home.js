// Home base camp: greeting, quest progress, the next recommended step, and the machine collection.

import { icon, machineIcon } from '../core/icons.js';
import { MACHINE_LIST, MACHINE_ORDER } from '../core/machines.js';
import { esc, progressBar } from '../core/ui.js';
import { LESSONS, getNextLesson } from '../lessons/index.js';
import { PUZZLES, getRecommendedPuzzle } from '../puzzles/puzzleData.js';
import { countLearned, countSolved, totalStars } from '../rewards/rewards.js';
import { earnedBadgeList } from '../rewards/badges.js';

export function renderHome(root, ctx) {
  const profile = ctx.profile;
  const learned = countLearned(profile);
  const solved = countSolved(profile);
  const stars = totalStars(profile);
  const badges = earnedBadgeList(profile);
  const nextLesson = getNextLesson(profile);
  const nextPuzzle = getRecommendedPuzzle(profile);
  const maxStars = PUZZLES.length * 3;

  const heroLine =
    learned === 0
      ? 'Your quest starts with one simple machine. Let us go!'
      : learned < LESSONS.length
        ? 'You are on your way to becoming a Machine Master!'
        : solved < PUZZLES.length
          ? 'You know all six machines. Now put them to work!'
          : 'You are a true Machine Master. Keep building and exploring!';

  let nextCard = '';
  if (nextLesson) {
    nextCard = `<div class="next-card card" data-testid="home-next-card">
      <div class="next-art" style="background:${nextLesson.soft}">${machineIcon(nextLesson.id, { size: 70 })}</div>
      <div class="next-body">
        <p class="eyebrow">Your next step · Lesson</p>
        <h2>${esc(nextLesson.name)}</h2>
        <p>${esc(nextLesson.heroLine)}</p>
        <button type="button" class="btn btn-primary btn-block" data-nav="#/lesson/${nextLesson.id}" data-testid="home-next-action">Start lesson ${icon('play', { size: 19 })}</button>
      </div>
    </div>`;
  } else if (nextPuzzle) {
    nextCard = `<div class="next-card card" data-testid="home-next-card">
      <div class="next-art" style="background:#e4f0ff">${icon('flag', { size: 58 })}</div>
      <div class="next-body">
        <p class="eyebrow">Your next step · Puzzle</p>
        <h2>${esc(nextPuzzle.title)}</h2>
        <p>${esc(nextPuzzle.mission)}</p>
        <button type="button" class="btn btn-primary btn-block" data-nav="#/puzzle/${nextPuzzle.id}" data-testid="home-next-action">Play mission ${icon('play', { size: 19 })}</button>
      </div>
    </div>`;
  } else {
    nextCard = `<div class="next-card card all-done" data-testid="home-next-card">
      <div class="next-art" style="background:#fff4c7">${icon('trophy', { size: 58 })}</div>
      <div class="next-body">
        <p class="eyebrow">Quest complete!</p>
        <h2>Every lesson and puzzle is done!</h2>
        <p>Now build a contraption in the lab or unlock a new look for your avatar.</p>
        <div class="row next-actions">
          <button type="button" class="btn btn-primary grow" data-nav="#/build">Open the lab</button>
          <button type="button" class="btn btn-ghost grow" data-nav="#/rewards">See rewards</button>
        </div>
      </div>
    </div>`;
  }

  const collection = MACHINE_ORDER.map((id) => {
    const meta = MACHINE_LIST.find((m) => m.id === id);
    const done = LESSONS.some((lesson) => (lesson.machineId || lesson.id) === id && !!profile.lessons?.[lesson.id]?.completed);
    return `<button type="button" class="collection-item${done ? ' is-done' : ''}" data-nav="#/lesson/${id}" data-testid="home-machine-${id}" style="--soft:${meta.soft};--c:${meta.color}" aria-label="${esc(meta.name)}: ${done ? 'learned' : 'not learned yet'}. Open lesson.">
      <span class="collection-icon">${machineIcon(id, { size: 46 })}</span>
      <span class="collection-name">${esc(meta.shortName)}</span>
      <span class="collection-state">${done ? `${icon('check', { size: 13 })} Learned` : 'To learn'}</span>
    </button>`;
  }).join('');

  root.innerHTML = `<div class="home-screen" data-testid="home-screen">
    <section class="home-hero">
      <div class="hero-burst" aria-hidden="true"><span></span><span></span><span></span></div>
      <p class="hero-kicker">Base Camp</p>
      <h1 class="hero-title">Hi, ${esc(profile.name)}!</h1>
      <p class="hero-line">${esc(heroLine)}</p>

      <div class="hero-stats">
        <div><span class="stat-icon blue">${icon('book', { size: 20 })}</span><strong>${learned}/${LESSONS.length}</strong><small>Machines learned</small></div>
        <div><span class="stat-icon mint">${icon('puzzle', { size: 20 })}</span><strong>${solved}/${PUZZLES.length}</strong><small>Puzzles solved</small></div>
        <div><span class="stat-icon sun">${icon('star', { size: 20 })}</span><strong>${stars}/${maxStars}</strong><small>Stars earned</small></div>
      </div>
    </section>

    <section class="home-progress card card-tight">
      <div class="row-between">
        <span class="progress-label">${icon('sparkle', { size: 17 })} Quest progress</span>
        <span class="progress-value">${learned + solved} of ${LESSONS.length + PUZZLES.length} steps</span>
      </div>
      ${progressBar(learned + solved, LESSONS.length + PUZZLES.length, { label: 'Quest progress' })}
      <div class="home-progress-sub">
        <span>${icon('trophy', { size: 15 })} ${badges.length} badges</span>
        <span>${icon('coin', { size: 15 })} ${profile.coins} coins</span>
      </div>
    </section>

    ${nextCard}

    <h2 class="section-title">Machine collection <span class="count">${learned} of ${LESSONS.length} found</span></h2>
    <div class="collection-grid">${collection}</div>

    <h2 class="section-title">More to explore</h2>
    <div class="quick-grid">
      <button type="button" class="quick-card card" data-nav="#/puzzles" data-testid="home-puzzles-link" style="--accent:#2ECFA8;--soft:#D9F8F0">
        <span class="quick-icon">${icon('puzzle', { size: 28 })}</span>
        <span class="quick-title">Puzzle Trail</span>
        <span class="quick-sub">${solved} of ${PUZZLES.length} solved · ${stars} stars</span>
      </button>
      <button type="button" class="quick-card card" data-nav="#/build" data-testid="home-build-link" style="--accent:#FF7A59;--soft:#FFE7DE">
        <span class="quick-icon">${icon('wrench', { size: 28 })}</span>
        <span class="quick-title">Contraption Lab</span>
        <span class="quick-sub">Build and test any machine</span>
      </button>
    </div>

    <button type="button" class="grownups-link card" data-nav="#/profiles" data-testid="home-grownups">
      <span class="grownups-icon">${icon('shield', { size: 25 })}</span>
      <span class="grow"><strong>Kids &amp; Grown-ups</strong><small>Switch kid, add explorers, or see the parent view</small></span>
      ${icon('next', { size: 22 })}
    </button>
  </div>`;
  return null;
}
