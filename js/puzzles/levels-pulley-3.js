// Pulley, level 3: Block Team. The child picks where the second pulley of a two-pulley set goes.
import { sky, sparkle, grassBase } from './extraKit.js';

export const blockTeamScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A heavy crate sits under a wooden hoist beam with one pulley on the beam. Three glowing spots show where the second pulley could go.">
  ${sky(308, 34)}
  ${grassBase()}
  <path d="M0 204H360V240H0Z" fill="#E7D5B5"/>
  <path d="M0 204H360" stroke="#C9B28B" stroke-width="5"/>
  <!-- hoist frame -->
  <rect x="30" y="38" width="302" height="24" rx="8" fill="#B07A43" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M54 62V204M308 62V204" stroke="#1E2B4F" stroke-width="16" stroke-linecap="round"/>
  <path d="M54 62V204M308 62V204" stroke="#B07A43" stroke-width="9" stroke-linecap="round"/>
  <text class="art-label" x="290" y="54" text-anchor="middle" style="font-size:9px">strong beam</text>
  <!-- first pulley already on the beam -->
  <path d="M184 62V72" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
  <circle cx="184" cy="84" r="13" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="7"/>
  <circle cx="184" cy="84" r="4.5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
  <text class="art-label" x="184" y="112" text-anchor="middle" style="font-size:9px">first pulley</text>
  <!-- heavy crate -->
  <g class="anim-load">
    <rect x="84" y="152" width="58" height="50" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M84 168h58M84 184h58M113 152v50" stroke="#B9854B" stroke-width="3" opacity=".65"/>
    <path d="M96 152c0-10 34-10 34 0" fill="none" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/>
    <text class="art-label" x="113" y="145" text-anchor="middle" style="font-size:9px">heavy crate</text>
  </g>
  <!-- second pulley and rope appear on solve -->
  <g class="anim-pulley">
    <path d="M308 110 226 80M226 80 112 142M112 142 148 62" stroke="#7A5A3A" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <circle cx="226" cy="74" r="13" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="7"/>
    <circle cx="226" cy="74" r="4.5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
    <circle cx="112" cy="142" r="13" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="7"/>
    <circle cx="112" cy="142" r="4.5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
    <path d="M308 132V108m0 0-8 9m8-9 8 9" stroke="#FF7A59" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${sparkle(266, 110)}
</svg>`;

const pulley3 = {
  id: 'block-team',
  order: 10,
  machineId: 'pulley',
  title: 'Block Team',
  sceneTitle: 'Crate under the hoist beam',
  mission: 'Use two pulleys to lift the heavy crate with less pull. Pick where the second pulley goes.',
  conceptTitle: 'One pulley guides, one pulley shares',
  conceptText:
    'You have two pulleys and one rope. The first pulley hangs on the beam and guides the rope. Where should the second pulley go? Clip it to the beam, and both wheels only guide the rope: one rope part still holds all the weight. Clip it to the crate, and the lower wheel rides with the crate. Now two rope parts share the weight, so the pull is half.',
  remember: 'A pulley on the load makes the load lighter to pull.',
  hint:
    'A pulley that stays still only changes the direction of the rope. A pulley that moves with the load lets two rope parts hold it. Two parts share the weight, so the pull gets smaller.',
  explanation:
    'The upper pulley guided the rope and the lower pulley rode with the crate. Two rope parts shared the load, so the crate felt much lighter!',
  slot: { x: 112, y: 130, label: 'Clip the second pulley to the crate' },
  slots: [
    {
      x: 240,
      y: 110,
      caption: 'To beam',
      label: 'Clip the second pulley to the beam',
      correct: false,
      fail: 'A second pulley on the beam only guides the rope. One rope part still holds all the weight. Try clipping it to the crate.',
    },
    {
      x: 112,
      y: 130,
      caption: 'To crate',
      label: 'Clip the second pulley to the crate',
      correct: true,
    },
    {
      x: 214,
      y: 190,
      caption: 'To ground',
      label: 'Stake the second pulley to the ground',
      correct: false,
      fail: 'A pulley staked to the ground does not share the load. It only changes the pull direction. Try clipping it to the crate.',
    },
  ],
  scene: blockTeamScene,
  resultDelay: 1750,
};

export default pulley3;
