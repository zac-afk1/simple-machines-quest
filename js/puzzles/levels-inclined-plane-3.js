// Inclined plane, level 3: Long Way Up. The child picks straight up, a short steep ramp, or a long gentle ramp.
import { sky, sparkle, grassBase } from './extraKit.js';

export const longWayUpScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A heavy crate sits on the ground beside a tall wooden stage. Dashed lines show a short steep ramp and a long gentle ramp. Three glowing spots let you pick the way up.">
  ${sky(40, 34)}
  ${grassBase()}
  <!-- tall stage -->
  <rect x="238" y="104" width="122" height="100" rx="9" fill="#C9935E" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M238 128h122M238 152h122M238 176h122M278 104v100M318 104v100" stroke="#A66A34" stroke-width="3.2" opacity=".55"/>
  <rect x="230" y="96" width="130" height="15" rx="6" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="4"/>
  <text class="art-label" x="300" y="126" text-anchor="middle" style="font-size:9px">HIGH STAGE</text>
  <!-- heavy crate -->
  <g class="anim-load">
    <rect x="30" y="158" width="54" height="46" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M30 172h54M30 188h54M57 158v46" stroke="#B9854B" stroke-width="3" opacity=".65"/>
    <text class="art-label" x="57" y="151" text-anchor="middle" style="font-size:9px">heavy crate</text>
  </g>
  <!-- dashed path choices -->
  <g class="ghost">
    <path d="M172 200 240 112" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 8" opacity=".4" stroke-linecap="round"/>
    <path d="M18 198 240 108" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 8" opacity=".4" stroke-linecap="round"/>
    <path d="M276 104V148" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 8" opacity=".4" stroke-linecap="round"/>
  </g>
  <!-- the long gentle ramp appears on solve -->
  <g class="anim-ramp">
    <path d="M18 200 242 106" stroke="#A66A00" stroke-width="18" stroke-linecap="round"/>
    <path d="M18 198 242 104" stroke="#F2B21C" stroke-width="11" stroke-linecap="round"/>
    <path d="M214 94 244 102 236 118Z" fill="#F2B21C"/>
  </g>
  ${sparkle(292, 62)}
</svg>`;

const inclined3 = {
  id: 'long-way-up',
  order: 14,
  machineId: 'inclined-plane',
  title: 'Long Way Up',
  sceneTitle: 'Heavy crate to the high stage',
  mission: 'Get the heavy crate up onto the high stage with the least push. Pick the best way up.',
  conceptTitle: 'Longer ramp, gentler climb, smaller push',
  conceptText:
    'The stage is high off the ground. Lifting the crate straight up takes the whole weight. A short ramp to the stage is steep, so it still needs a big push. A long ramp takes a longer path, but it climbs very slowly. The longer and gentler the ramp, the less force you need to push the crate.',
  remember: 'The longest gentle ramp takes the least push.',
  hint:
    'Think about the angle of each path. Straight up means you lift the whole weight. A short ramp is steep. A long ramp climbs slowly, so your push can be small.',
  explanation:
    'The long ramp stretched the climb over a long path. It made the slope gentle, so the heavy crate slid up with the smallest push!',
  slot: { x: 116, y: 166, label: 'Pick the long, gentle ramp' },
  slots: [
    {
      x: 116,
      y: 166,
      caption: 'Long ramp',
      label: 'Pick the long, gentle ramp',
      correct: true,
    },
    {
      x: 206,
      y: 164,
      caption: 'Short ramp',
      label: 'Pick the short, steep ramp',
      correct: false,
      fail: 'This ramp is short, so it is steep. A steep ramp still takes a big push. Try the long ramp.',
    },
    {
      x: 292,
      y: 160,
      caption: 'Straight up',
      label: 'Lift the crate straight up the stage wall',
      correct: false,
      fail: 'Lifting straight up takes the whole weight. A ramp does part of the lifting for you. Try the long ramp.',
    },
  ],
  scene: longWayUpScene,
  resultDelay: 1800,
};

export default inclined3;
