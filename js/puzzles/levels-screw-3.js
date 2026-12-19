// Screw, level 3: Wide Lid. The child picks a small lid or a wide lid to open a jar with less twisting force.
import { sky, sparkle, grassBase } from './extraKit.js';

export const wideLidScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="Two jars of jam sit on a table. Dashed marks show a small lid on the left jar and a wide lid on the right jar. Two glowing spots let you pick a lid.">
  ${sky(40, 34)}
  ${grassBase(170, 188, 168)}
  <rect x="0" y="204" width="360" height="36" fill="#E7D5B5"/>
  <path d="M0 204H360" stroke="#C9B28B" stroke-width="5"/>
  <!-- left jar -->
  <path d="M64 156C64 146 70 140 78 140H110C118 140 124 146 124 156V188C124 200 116 206 104 206H84C72 206 64 200 64 188Z" fill="#E7528E" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M72 150C72 146 76 146 80 146H108" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
  <rect x="76" y="160" width="36" height="28" rx="5" fill="#FFF7DC" stroke="#1E2B4F" stroke-width="3"/>
  <text class="art-label" x="94" y="178" text-anchor="middle" style="font-size:9px">JAM</text>
  <!-- right jar -->
  <path d="M236 156C236 146 242 140 250 140H282C290 140 296 146 296 156V188C296 200 288 206 276 206H256C244 206 236 200 236 188Z" fill="#E7528E" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M244 150C244 146 248 146 252 146H280" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
  <rect x="248" y="160" width="36" height="28" rx="5" fill="#FFF7DC" stroke="#1E2B4F" stroke-width="3"/>
  <text class="art-label" x="266" y="178" text-anchor="middle" style="font-size:9px">JAM</text>
  <!-- dashed lid choices -->
  <g class="ghost">
    <rect x="80" y="122" width="28" height="18" rx="4" fill="#FFFFFF" fill-opacity=".55" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 6"/>
    <rect x="222" y="114" width="88" height="26" rx="6" fill="#FFFFFF" fill-opacity=".55" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 6"/>
  </g>
  <!-- the wide lid turns and lifts off on solve -->
  <g class="anim-screw">
    <rect x="222" y="114" width="88" height="26" rx="6" fill="#7C5CE6" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M230 121H302M228 132H304" stroke="#E9E1FF" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
    <path d="M252 114V140M266 114V140M280 114V140" stroke="#5236AE" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <circle cx="266" cy="110" r="9" fill="#FFD447" stroke="#1E2B4F" stroke-width="3.5"/>
  </g>
  ${sparkle(320, 92)}
</svg>`;

const screw3 = {
  id: 'wide-lid',
  order: 18,
  machineId: 'screw',
  title: 'Wide Lid',
  sceneTitle: 'Two jars of jam',
  mission: 'Open the jar with the least twisting force. Pick the lid that is easier to turn.',
  conceptTitle: 'A wide lid is a big wheel on the screw',
  conceptText:
    'The lid of a jar has a screw thread. Twisting the lid turns that thread and lifts it off. A small lid makes a small circle in your hand. A wide lid makes a big circle, like a big wheel. Your hand travels farther around the wide lid, so the threads turn with less force.',
  remember: 'Wide lid = big turn = easier to open.',
  hint:
    'The threads on the jar are a screw. To turn a screw, you need leverage, like a wheel. A wide lid gives your hand a bigger circle to push around, so it needs less force.',
  explanation:
    'The wide lid gave your hand a big circle to turn. The screw thread spun free with a small twist and the lid came right off!',
  slot: { x: 266, y: 168, label: 'Pick the jar with the wide lid' },
  slots: [
    {
      x: 94,
      y: 168,
      caption: 'Small lid',
      label: 'Pick the jar with the small lid',
      correct: false,
      fail: 'A small lid makes a short turn. Your hand gets little help to turn the threads. Try the wide lid.',
    },
    {
      x: 266,
      y: 168,
      caption: 'Wide lid',
      label: 'Pick the jar with the wide lid',
      correct: true,
    },
  ],
  scene: wideLidScene,
  resultDelay: 1800,
};

export default screw3;
