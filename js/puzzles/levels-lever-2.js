// Lever, level 2: Stone Lift. The child picks where the fulcrum rock goes.
import { sky, sparkle, grassBase } from './extraKit.js';

export const stoneLiftScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A big rock sits on a garden path. Dashed marks show the plank. Two glowing spots show where the fulcrum could go.">
  ${sky(308, 34)}
  <path d="M0 176 58 96 112 150 168 88 232 160 292 104 360 156V240H0Z" fill="#B7D4FB"/>
  <path d="M0 186 58 122 112 168 168 114 232 176 292 134 360 172V240H0Z" fill="#D5E8FF" opacity=".75"/>
  ${grassBase()}
  <path d="M0 204H360V240H0Z" fill="#E9D7B7"/>
  <path d="M0 204H360" stroke="#CDB690" stroke-width="5"/>
  <path d="M20 214h34M150 220h28M312 214h30" stroke="#D6C29F" stroke-width="5" stroke-linecap="round"/>
  <!-- big rock -->
  <g class="anim-rock">
    <path d="M258 204C252 168 270 136 300 134C330 132 346 162 344 188C342 200 338 204 330 204Z" fill="#B8C2D4" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M278 158c8-6 18-6 24 2M300 176c8 2 14 8 16 14M272 186c6 4 14 6 20 4" stroke="#8C99B3" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <text class="art-label" x="300" y="150" text-anchor="middle" style="font-size:9px">big rock</text>
  </g>
  <!-- dashed plank guide -->
  <path d="M60 150 320 148" stroke="#1E2B4F" stroke-width="3.5" stroke-dasharray="3 9" opacity=".35" stroke-linecap="round"/>
  <text class="art-label" x="94" y="138" text-anchor="middle" style="font-size:9px">plank goes here</text>
  <!-- the lever appears on solve -->
  <g class="anim-lever">
    <path d="M246 156 262 190 278 156Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
    <path d="M62 140 324 134" stroke="#7A4A22" stroke-width="11" stroke-linecap="round"/>
    <path d="M66 135 320 130" stroke="#C9935E" stroke-width="4" stroke-linecap="round"/>
    <circle cx="54" cy="120" r="15" fill="#FF7A59" stroke="#1E2B4F" stroke-width="3.5"/>
    <path d="M54 109v20m0 0-5-6m5 6 5-6" stroke="#FFFFFF" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${sparkle(276, 62)}
</svg>`;

const lever2 = {
  id: 'stone-lift',
  order: 7,
  machineId: 'lever',
  title: 'Stone Lift',
  sceneTitle: 'Big rock on the path',
  mission: 'Lift the big rock off the path with one small push. Pick the spot for the lever.',
  conceptTitle: 'Put the fulcrum close to the heavy rock',
  conceptText:
    'A lever is a plank that rests on a small pivot rock called a fulcrum. Where the fulcrum sits changes how much push you need. When the fulcrum is close to the heavy rock, your pushing side is long. A small push down on the long side lifts the heavy rock up.',
  remember: 'Fulcrum near the load = long push arm.',
  hint:
    'The fulcrum is the small rock the plank rests on. When the fulcrum sits close to the heavy rock, your side of the plank is long. A long push arm turns a small push into a big lift.',
  explanation:
    'The fulcrum sat close to the rock, so your push arm was long. A small push down lifted the big rock up!',
  slot: { x: 260, y: 184, label: 'Put the fulcrum close to the big rock' },
  slots: [
    {
      x: 176,
      y: 184,
      caption: 'Middle',
      label: 'Put the fulcrum in the middle of the plank',
      correct: false,
      fail: 'A fulcrum in the middle only balances the plank. It gives you no extra push. Try a spot closer to the big rock.',
    },
    {
      x: 260,
      y: 184,
      caption: 'Near rock',
      label: 'Put the fulcrum close to the big rock',
      correct: true,
    },
  ],
  scene: stoneLiftScene,
  resultDelay: 1700,
};

export default lever2;
