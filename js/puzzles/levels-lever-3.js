// Lever, level 3: High Step. The child picks where to push on the lever arm.
import { sky, sparkle, grassBase } from './extraKit.js';

export const highStepScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A heavy crate sits on the ground beside a low stone step. A pivot rock waits next to it. Three glowing spots show where you could push on the plank.">
  ${sky(306, 34)}
  <path d="M0 176 58 98 112 150 168 90 232 160 292 106 360 154V240H0Z" fill="#B7D4FB"/>
  <path d="M0 186 58 124 112 168 168 116 232 176 292 136 360 170V240H0Z" fill="#D5E8FF" opacity=".75"/>
  ${grassBase()}
  <!-- stone step -->
  <path d="M6 204V170H78V204Z" fill="#B9C4D6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M6 170H78" stroke="#8FD47C" stroke-width="8" stroke-linecap="round"/>
  <text class="art-label" x="42" y="191" text-anchor="middle" style="font-size:9px">step</text>
  <!-- pivot rock -->
  <path d="M148 204 166 176 184 204Z" fill="#C8D3E6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <text class="art-label" x="166" y="224" text-anchor="middle" style="font-size:9px">pivot rock</text>
  <!-- dashed plank guide -->
  <path d="M138 172 330 142" stroke="#1E2B4F" stroke-width="3.5" stroke-dasharray="3 9" opacity=".35" stroke-linecap="round"/>
  <!-- heavy crate -->
  <g class="anim-load">
    <rect x="86" y="158" width="54" height="46" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M86 172h54M86 188h54M113 158v46" stroke="#B9854B" stroke-width="3" opacity=".65"/>
    <text class="art-label" x="113" y="151" text-anchor="middle" style="font-size:9px">heavy crate</text>
  </g>
  <!-- the lever appears on solve -->
  <g class="anim-lever">
    <path d="M138 178 334 148" stroke="#7A4A22" stroke-width="11" stroke-linecap="round"/>
    <path d="M142 173 330 144" stroke="#C9935E" stroke-width="4" stroke-linecap="round"/>
    <circle cx="330" cy="132" r="15" fill="#FF7A59" stroke="#1E2B4F" stroke-width="3.5"/>
    <path d="M330 121v20m0 0-5-6m5 6 5-6" stroke="#FFFFFF" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${sparkle(64, 110, false)}
  <g class="anim-outs">
    <path d="M56 148V128m0 0-7 8m7-8 7 8" stroke="#E7528E" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>`;

const lever3 = {
  id: 'high-step',
  order: 8,
  machineId: 'lever',
  title: 'High Step',
  sceneTitle: 'Crate onto the stone step',
  mission: 'Lift the heavy crate up on the stone step with a small push. Pick the spot where you push.',
  conceptTitle: 'Push at the far end of the lever',
  conceptText:
    'The plank rests on the pivot rock and slides under the crate. Your push goes down on the other side. Push close to the pivot, and the push arm is short, so the crate barely moves. Push at the far end, and the push arm is long, so a small push lifts the heavy crate.',
  remember: 'Far end push = biggest lift.',
  hint:
    'The plank turns around the pivot rock. The farther your push is from the pivot, the longer your push arm. A long push arm gives the biggest lift.',
  explanation:
    'You pushed at the far end, where the arm is longest. A tiny push on the long arm lifted the heavy crate onto the step!',
  slot: { x: 318, y: 162, label: 'Push at the far end of the plank' },
  slots: [
    {
      x: 196,
      y: 186,
      caption: 'Near pivot',
      label: 'Push close to the pivot rock',
      correct: false,
      fail: 'Close to the pivot is a short arm. A small push there gives only a small lift. Try the far end.',
    },
    {
      x: 252,
      y: 180,
      caption: 'Middle',
      label: 'Push in the middle of the plank',
      correct: false,
      fail: 'The middle of the arm is better, but it is still short. Push at the very end for the biggest boost.',
    },
    {
      x: 318,
      y: 162,
      caption: 'Far end',
      label: 'Push at the far end of the plank',
      correct: true,
    },
  ],
  scene: highStepScene,
  resultDelay: 1750,
};

export default lever3;
