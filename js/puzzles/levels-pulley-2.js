// Pulley, level 2: Two-Rope Lift. The child picks where the pulley hangs.
import { sky, sparkle, grassBase } from './extraKit.js';

export const twoRopeLiftScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A heavy hay bale sits under a strong wooden beam. Two glowing spots show where a pulley could hang: on the beam or on the bale.">
  ${sky(308, 34)}
  ${grassBase()}
  <path d="M0 204H360V240H0Z" fill="#E7D5B5"/>
  <path d="M0 204H360" stroke="#C9B28B" stroke-width="5"/>
  <!-- hoist frame -->
  <rect x="30" y="38" width="302" height="24" rx="8" fill="#B07A43" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M58 62V204M304 62V204" stroke="#1E2B4F" stroke-width="16" stroke-linecap="round"/>
  <path d="M58 62V204M304 62V204" stroke="#B07A43" stroke-width="9" stroke-linecap="round"/>
  <text class="art-label" x="120" y="54" text-anchor="middle" style="font-size:9px">strong beam</text>
  <!-- heavy hay bale -->
  <g class="anim-bale">
    <rect x="92" y="148" width="88" height="56" rx="14" fill="#F4C95D" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M100 160c18-4 30 6 48 2M96 176c20 4 34-4 52 2M104 188c16 4 28-2 44 0" stroke="#D9A62E" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M118 148V204M152 148V204" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/>
  </g>
  <text class="art-label" x="136" y="224" text-anchor="middle" style="font-size:9px">heavy hay bale</text>
  <!-- the movable pulley and rope appear on solve -->
  <g class="anim-pulley">
    <path d="M182 62 136 132M136 132 286 62" stroke="#7A5A3A" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <path d="M136 118V98" stroke="#1E2B4F" stroke-width="5" stroke-linecap="round"/>
    <circle cx="136" cy="134" r="15" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="7"/>
    <circle cx="136" cy="134" r="4.5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
    <path d="M286 92V64m0 0-8 9m8-9 8 9" stroke="#FF7A59" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${sparkle(292, 116)}
</svg>`;

const pulley2 = {
  id: 'two-rope-lift',
  order: 9,
  machineId: 'pulley',
  title: 'Two-Rope Lift',
  sceneTitle: 'Heavy bale under a hoist',
  mission: 'Lift the heavy hay bale with half the pull. Hang the pulley in the best spot.',
  conceptTitle: 'A moving pulley shares the load',
  conceptText:
    'A pulley that hangs still on the beam only changes the way you pull. One rope still holds the full weight. Clip the pulley to the load instead. Now the pulley rides up with the load, and two rope parts share the weight. You pull with half the force!',
  remember: 'Pulley on the load = two ropes share the weight.',
  hint:
    'A pulley fixed to the beam only changes the pull direction. A pulley that travels with the load is held by two rope parts. Two parts share the weight, so each part feels half.',
  explanation:
    'The pulley rode up with the bale. Two rope parts shared the weight, so you lifted the heavy bale with half the pull!',
  slot: { x: 136, y: 128, label: 'Clip the pulley to the top of the bale' },
  slots: [
    {
      x: 246,
      y: 88,
      caption: 'On beam',
      label: 'Hang the pulley under the beam',
      correct: false,
      fail: 'A fixed pulley on the beam only changes the pull direction. One rope still holds the full weight of the bale. Try the bale.',
    },
    {
      x: 136,
      y: 128,
      caption: 'On bale',
      label: 'Clip the pulley to the top of the bale',
      correct: true,
    },
  ],
  scene: twoRopeLiftScene,
  resultDelay: 1750,
};

export default pulley2;
