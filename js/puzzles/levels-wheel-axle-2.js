// Wheel and axle, level 2: Crank It. The child picks the crank handle length on a well windlass.
import { sky, sparkle, grassBase } from './extraKit.js';

export const crankItScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A stone well with a wooden frame, an axle and a bucket inside. Dashed marks show a short crank and a long crank on the axle.">
  ${sky(40, 34)}
  ${grassBase()}
  <!-- stone well -->
  <path d="M250 156C250 144 350 144 350 156V196C350 212 250 212 250 196Z" fill="#B9C4D6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <ellipse cx="300" cy="156" rx="50" ry="15" fill="#C9D3E3" stroke="#1E2B4F" stroke-width="4.5"/>
  <ellipse cx="300" cy="156" rx="37" ry="10" fill="#2E3B5E"/>
  <path d="M262 176h28M300 184h32M272 196h44" stroke="#8C99B3" stroke-width="4" stroke-linecap="round" opacity=".75"/>
  <!-- frame -->
  <path d="M264 156V74M336 156V74" stroke="#1E2B4F" stroke-width="16" stroke-linecap="round"/>
  <path d="M264 156V74M336 156V74" stroke="#B07A43" stroke-width="9" stroke-linecap="round"/>
  <rect x="252" y="64" width="96" height="16" rx="7" fill="#B07A43" stroke="#1E2B4F" stroke-width="4"/>
  <!-- axle and rope drum -->
  <path d="M262 96H338" stroke="#1E2B4F" stroke-width="11" stroke-linecap="round"/>
  <path d="M262 96H338" stroke="#8C99B3" stroke-width="5" stroke-linecap="round"/>
  <rect x="284" y="86" width="34" height="20" rx="6" fill="#E9BC85" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M300 106V146" stroke="#7A5A3A" stroke-width="4.5" stroke-linecap="round"/>
  <!-- bucket in the well -->
  <g class="anim-bucket">
    <path d="M286 138C286 124 314 124 314 138" fill="none" stroke="#7A5A3A" stroke-width="4" stroke-linecap="round"/>
    <path d="M284 138H316L311 172H289Z" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M286 148H314M287 162H313" stroke="#1E2B4F" stroke-width="2.8" opacity=".35"/>
    <text class="art-label" x="322" y="164" text-anchor="start" style="font-size:9px">full</text>
  </g>
  <!-- ghost crank choices -->
  <g class="ghost">
    <circle cx="256" cy="96" r="74" fill="none" stroke="#1E2B4F" stroke-width="3" stroke-dasharray="4 9" opacity=".3"/>
    <path d="M256 96 230 78" stroke="#1E2B4F" stroke-width="9" stroke-linecap="round" opacity=".35"/>
    <circle cx="230" cy="78" r="9" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="3" stroke-dasharray="3 4"/>
    <path d="M256 96 200 137" stroke="#1E2B4F" stroke-width="9" stroke-linecap="round" opacity=".35"/>
    <circle cx="200" cy="137" r="9" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="3" stroke-dasharray="3 4"/>
  </g>
  <!-- the big crank wheel appears on solve -->
  <g class="anim-wheels">
    <path d="M256 96 200 137" stroke="#7A4A22" stroke-width="11" stroke-linecap="round"/>
    <circle cx="256" cy="96" r="42" fill="none" stroke="#12B394" stroke-width="8"/>
    <circle cx="256" cy="96" r="42" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="10 13" opacity=".7"/>
    <path d="M256 54V138M214 96H298" stroke="#0A7A64" stroke-width="4" stroke-linecap="round"/>
    <circle cx="200" cy="137" r="10" fill="#FF7A59" stroke="#1E2B4F" stroke-width="3.5"/>
    <circle cx="256" cy="96" r="7" fill="#FFD447" stroke="#1E2B4F" stroke-width="3"/>
  </g>
  ${sparkle(62, 62)}
</svg>`;

const wheel2 = {
  id: 'crank-it',
  order: 11,
  machineId: 'wheel-axle',
  title: 'Crank It',
  sceneTitle: 'Bucket in the stone well',
  mission: 'Lift the full bucket out of the well with an easy turn. Pick the crank handle.',
  conceptTitle: 'A long crank is like a big wheel',
  conceptText:
    'The crank turns the axle and winds the rope. A short handle makes a small circle. A long handle makes a big circle, like a big wheel on a small axle. Your hand travels a long way around the big circle, so a small push on the handle lifts the heavy bucket.',
  remember: 'Bigger turn = easier lift.',
  hint:
    'The handle is the wheel of the wheel and axle. A longer handle travels around a bigger circle. Your hand goes farther, and the bucket gets easier to lift.',
  explanation:
    'The long crank swept a big circle around the axle. Your small push turned into a strong lift, and the bucket rose out of the well!',
  slot: { x: 200, y: 137, label: 'Pick the long crank handle' },
  slots: [
    {
      x: 230,
      y: 78,
      caption: 'Short crank',
      label: 'Pick the short crank handle',
      correct: false,
      fail: 'A short crank makes a small turn. Your hand has little help, so the bucket still feels heavy. Try the long crank.',
    },
    {
      x: 200,
      y: 137,
      caption: 'Long crank',
      label: 'Pick the long crank handle',
      correct: true,
    },
  ],
  scene: crankItScene,
  resultDelay: 1800,
};

export default wheel2;
