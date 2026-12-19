// Puzzle trail: all six puzzle missions with stars and status.

import { icon, machineIcon } from '../core/icons.js';
import { MACHINES } from '../core/machines.js';
import { esc, pageHeader, starsHtml } from '../core/ui.js';
import { PUZZLES, getUnlockRequirement, isPuzzleUnlocked } from '../puzzles/puzzleData.js';
import { countSolved, totalStars } from '../rewards/rewards.js';

export function renderPuzzleMap(root, ctx) {
  const profile = ctx.profile;
  const solved = countSolved(profile);
  const stars = totalStars(profile);

  const cards = PUZZLES.map((puzzle) => {
    const meta = MACHINES[puzzle.machineId];
    const state = profile.puzzles?.[puzzle.id];
    const isSolved = !!state?.solved;
    const lessonDone = !!profile.lessons?.[puzzle.machineId]?.completed;
    const locked = !isPuzzleUnlocked(profile, puzzle.id);
    const prev = locked ? getUnlockRequirement(puzzle.id) : null;
    return `<button type="button" class="puzzle-card card${locked ? ' is-locked' : ''}" ${locked ? 'disabled aria-disabled="true"' : `data-nav="#/puzzle/${puzzle.id}"`} data-testid="puzzle-card-${puzzle.id}" data-locked="${locked}" style="--c:${meta.color};--soft:${meta.soft}">
      <div class="puzzle-thumb">${puzzle.scene()}</div>
      <div class="puzzle-card-body">
        <div class="puzzle-card-top">
          <span class="pill" style="background:${meta.soft};color:${meta.dark}">${icon('bulb', { size: 13 })} ${esc(meta.shortName)}</span>
          ${starsHtml(state?.bestStars || 0, 3, { size: 19 })}
        </div>
        <h2 class="puzzle-card-title">${esc(puzzle.title)}</h2>
        <p class="puzzle-card-sub">${esc(puzzle.sceneTitle)} · ${esc(puzzle.mission)}</p>
        <div class="puzzle-card-foot">
          ${locked ? `<span class="puzzle-state is-locked">${icon('lock', { size: 16 })} Solve "${esc(prev?.title || 'the first puzzle')}" first</span>` : isSolved ? `<span class="puzzle-state is-solved">${icon('check', { size: 16 })} Solved</span>` : `<span class="puzzle-state">${lessonDone ? 'Lesson done! Ready to play' : 'Quick idea first, then play'} ${icon('play', { size: 15 })}</span>`}
          <span class="puzzle-card-machine">${machineIcon(puzzle.machineId, { size: 30 })}</span>
        </div>
      </div>
    </button>`;
  }).join('');

  root.innerHTML = `<div class="puzzle-map-screen" data-testid="puzzles-screen">
    ${pageHeader({ title: 'Puzzle Trail', subtitle: 'Puzzles', right: `<span class="pill pill-mint">${solved} of ${PUZZLES.length} solved</span>` })}
    <p class="screen-intro">Each mission teaches you the idea first. Then pick the right machine and tap the glowing spot. Solve with no wrong tries for three stars!</p>
    <div class="puzzle-map-stars"><span>${icon('star', { size: 18 })} ${stars} of ${PUZZLES.length * 3} stars collected</span></div>
    <div class="puzzle-list">${cards}</div>
  </div>`;
  return null;
}
