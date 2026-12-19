// Parent view: see each kid's learned machines, puzzle results, badges and activity over time.

import { icon, machineIcon } from '../core/icons.js';
import { MACHINE_ORDER, MACHINES } from '../core/machines.js';
import { LESSONS } from '../lessons/index.js';
import { PUZZLES } from '../puzzles/puzzleData.js';
import { BADGES, earnedBadgeList } from '../rewards/badges.js';
import { countLearned, countSolved, totalStars } from '../rewards/rewards.js';
import { avatarSVG } from '../rewards/avatar.js';
import { esc, pageHeader, starsHtml } from '../core/ui.js';

function dateKey(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function buildWeek(history) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      key: dateKey(d.getTime()),
      short: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3),
      long: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      count: 0,
    });
  }
  const byKey = new Map(days.map((d) => [d.key, d]));
  (history || []).forEach((entry) => {
    if (!entry || !['lesson', 'puzzle', 'builder'].includes(entry.type)) return;
    const day = byKey.get(dateKey(entry.ts));
    if (day) day.count += 1;
  });
  return days;
}

const ACTIVITY_ICONS = {
  lesson: 'book',
  puzzle: 'puzzle',
  builder: 'wrench',
  shop: 'palette',
};

export function renderParent(root, ctx) {
  const profiles = ctx.state.profiles;
  let selectedId = ctx.profile?.id || profiles[0]?.id || null;
  if (!profiles.some((p) => p.id === selectedId)) selectedId = profiles[0]?.id || null;

  function draw() {
    const profile = profiles.find((p) => p.id === selectedId) || profiles[0];
    if (!profile) {
      ctx.navigate('#/profiles');
      return;
    }
    selectedId = profile.id;
    const learned = countLearned(profile);
    const solved = countSolved(profile);
    const stars = totalStars(profile);
    const badges = earnedBadgeList(profile);
    const week = buildWeek(profile.history);
    const maxCount = Math.max(1, ...week.map((d) => d.count));
    const weekTotal = week.reduce((sum, d) => sum + d.count, 0);

    const kidTabs = profiles
      .map(
        (p) => `<button type="button" class="kid-tab${p.id === selectedId ? ' is-active' : ''}" data-kid="${p.id}" data-testid="parent-kid-tab-${p.id}" aria-pressed="${p.id === selectedId}">
          <span class="kid-tab-avatar">${avatarSVG(p.avatar, { size: 34, bg: true })}</span><span>${esc(p.name)}</span>
        </button>`,
      )
      .join('');

    const machineRows = MACHINE_ORDER.map((id) => {
      const meta = MACHINES[id];
      const lesson = LESSONS.find((l) => l.id === id);
      const state = profile.lessons?.[id];
      const done = !!state?.completed;
      const best = state?.bestScore ?? 0;
      const total = state?.total || lesson?.quiz.length || 3;
      return `<div class="parent-row" data-testid="parent-machine-${id}">
        <span class="parent-row-icon">${machineIcon(id, { size: 42 })}</span>
        <div class="grow">
          <strong>${esc(meta.name)}</strong>
          <span>${done ? `Quiz best ${best}/${total} · ${state.plays || 1} lesson${(state.plays || 1) === 1 ? '' : 's'}` : 'Not started yet'}</span>
        </div>
        <span class="pill ${done ? 'pill-mint' : 'pill-gray'}">${done ? `${icon('check', { size: 13 })} Learned` : 'Not yet'}</span>
      </div>`;
    }).join('');

    const puzzleRows = PUZZLES.map((puzzle) => {
      const meta = MACHINES[puzzle.machineId];
      const state = profile.puzzles?.[puzzle.id];
      const isSolved = !!state?.solved;
      const wrong = state?.bestWrongTries ?? 0;
      const detail = isSolved
        ? `Solved after ${wrong} wrong ${wrong === 1 ? 'try' : 'tries'} · ${state.plays || 1} play${(state.plays || 1) === 1 ? '' : 's'}`
        : 'Not solved yet';
      return `<div class="parent-row" data-testid="parent-puzzle-${puzzle.id}">
        <span class="parent-row-icon">${machineIcon(puzzle.machineId, { size: 42 })}</span>
        <div class="grow">
          <strong>${esc(puzzle.title)} <small>· ${esc(meta.shortName)}</small></strong>
          <span>${esc(detail)}</span>
        </div>
        <span class="parent-row-stars">${isSolved ? starsHtml(state.bestStars || 0, 3, { size: 18 }) : '<span class="pill pill-gray">To do</span>'}</span>
      </div>`;
    }).join('');

    const chart = `<div class="parent-chart" data-testid="parent-chart" role="img" aria-label="Learning activity in the last 7 days: ${week.map((d) => `${d.long}: ${d.count}`).join(', ')}">
      ${week
        .map((d) => {
          const pct = d.count === 0 ? 6 : Math.max(16, Math.round((d.count / maxCount) * 100));
          return `<div class="chart-col">
            <span class="chart-count">${d.count}</span>
            <div class="chart-track"><span class="chart-bar${d.count === 0 ? ' is-zero' : ''}" style="height:${pct}%"></span></div>
            <span class="chart-day">${esc(d.short)}</span>
          </div>`;
        })
        .join('')}
    </div>
    <p class="chart-note">${weekTotal === 0 ? 'No lessons, puzzles or builder runs in the last 7 days yet.' : `${weekTotal} learning step${weekTotal === 1 ? '' : 's'} in the last 7 days.`}</p>`;

    const recent = (profile.history || []).slice(-6).reverse();
    const recentList = recent.length
      ? `<ul class="activity-list">${recent
          .map((entry) => {
            const when = new Date(entry.ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            return `<li class="activity-item">
              <span class="activity-icon">${icon(ACTIVITY_ICONS[entry.type] || 'sparkle', { size: 18 })}</span>
              <div class="grow"><strong>${esc(entry.label || 'Activity')}</strong><span>${esc(entry.detail || '')} · ${when}</span></div>
              ${entry.coins ? `<span class="activity-coins">${entry.coins > 0 ? '+' : ''}${entry.coins} ${icon('coin', { size: 14 })}</span>` : ''}
            </li>`;
          })
          .join('')}</ul>`
      : '<p class="panel-empty">No activity yet. Lessons, puzzle results and builder runs will show up here.</p>';

    root.innerHTML = `<div class="parent-screen" data-testid="parent-screen">
      ${pageHeader({ title: 'Parent View', subtitle: 'Grown-ups', backHash: '#/profiles', backLabel: 'Back to kids and grown-ups' })}
      <p class="screen-intro">See what each kid has learned and how their puzzles went. This page is private to this device.</p>

      <div class="kid-tabs" role="group" aria-label="Choose a kid">${kidTabs}</div>

      <section class="card parent-kid-card" data-testid="parent-kid-card" data-kid="${esc(profile.id)}">
        <div class="parent-kid-head">
          <span class="parent-kid-avatar">${avatarSVG(profile.avatar, { size: 74, bg: true })}</span>
          <div class="grow">
            <h2>${esc(profile.name)}</h2>
            <p>Exploring since ${new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          </div>
          <span class="pill pill-sun">${icon('trophy', { size: 13 })} ${badges.length}/${BADGES.length} badges</span>
        </div>
        <div class="parent-stats">
          <div><strong>${learned}/6</strong><span>Machines learned</span></div>
          <div><strong>${solved}/6</strong><span>Puzzles solved</span></div>
          <div><strong>${stars}/${PUZZLES.length * 3}</strong><span>Stars earned</span></div>
          <div><strong>${profile.coins}</strong><span>Coins saved</span></div>
        </div>
      </section>

      <h2 class="section-title">${icon('book', { size: 19 })} Machines learned</h2>
      <div class="card parent-list">${machineRows}</div>

      <h2 class="section-title">${icon('puzzle', { size: 19 })} Puzzle results</h2>
      <div class="card parent-list">${puzzleRows}</div>

      <h2 class="section-title">${icon('chart', { size: 19 })} Progress over time</h2>
      <div class="card parent-chart-card">
        ${chart}
      </div>

      <h2 class="section-title">${icon('clock', { size: 19 })} Recent activity</h2>
      <div class="card parent-activity">${recentList}</div>

      <p class="privacy-note">${icon('lock', { size: 15 })} Progress is saved automatically on this device. No data is sent anywhere.</p>
    </div>`;

    root.querySelectorAll('[data-kid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = btn.dataset.kid;
        draw();
        window.scrollTo(0, 0);
      });
    });
  }

  draw();
  return null;
}
