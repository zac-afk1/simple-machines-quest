// Wheel and axle, level 3: Big Wheel. The child picks which cart moves a heavy crate with less push.
import { sky, sparkle, grassBase } from './extraKit.js';

export const bigWheelScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="Two carts hold the same heavy crate. Dashed wheels show small wheels on the left cart and big wheels on the right cart. Two glowing spots let you pick a cart.">
  ${sky(40, 34)}
  ${grassBase(168, 150, 196)}
  <path d="M0 204H360V240H0Z" fill="#E7D5B5"/>
  <path d="M0 204H360" stroke="#C9B28B" stroke-width="5"/>
  <path d="M40 216h30M160 222h26M240 216h30" stroke="#D6C29F" stroke-width="5" stroke-linecap="round"/>
  <!-- left cart: heavy crate, ghost small wheels -->
  <g>
    <rect x="36" y="116" width="68" height="52" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M36 130h68M36 146h68M58 116v52M82 116v52" stroke="#B9854B" stroke-width="3" opacity=".6"/>
    <rect x="24" y="168" width="92" height="12" rx="5" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4"/>
    <g class="ghost">
      <circle cx="48" cy="190" r="13" fill="none" stroke="#1E2B4F" stroke-width="5" stroke-dasharray="4 6" opacity=".45"/>
      <circle cx="92" cy="190" r="13" fill="none" stroke="#1E2B4F" stroke-width="5" stroke-dasharray="4 6" opacity=".45"/>
    </g>
  </g>
  <!-- right cart: same heavy crate, ghost big wheels -->
  <g class="anim-cart">
    <rect x="222" y="98" width="76" height="52" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M222 112h76M222 128h76M246 98v52M272 98v52" stroke="#B9854B" stroke-width="3" opacity=".6"/>
    <rect x="204" y="150" width="116" height="13" rx="5" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4"/>
    <g class="ghost">
      <circle cx="236" cy="180" r="24" fill="none" stroke="#1E2B4F" stroke-width="6" stroke-dasharray="5 8" opacity=".4"/>
      <circle cx="292" cy="180" r="24" fill="none" stroke="#1E2B4F" stroke-width="6" stroke-dasharray="5 8" opacity=".4"/>
    </g>
    <!-- solid big wheels appear on solve -->
    <g class="anim-wheels">
      <g class="anim-wheel-a">
        <circle cx="236" cy="180" r="24" fill="#FFFFFF" stroke="#12B394" stroke-width="8"/>
        <path d="M236 160v40M216 180h40" stroke="#0A7A64" stroke-width="4" stroke-linecap="round"/>
        <circle cx="236" cy="180" r="5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
      </g>
      <g class="anim-wheel-b">
        <circle cx="292" cy="180" r="24" fill="#FFFFFF" stroke="#12B394" stroke-width="8"/>
        <path d="M292 160v40M272 180h40" stroke="#0A7A64" stroke-width="4" stroke-linecap="round"/>
        <circle cx="292" cy="180" r="5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
      </g>
    </g>
  </g>
  <g class="anim-speed">
    <path d="M350 118h8M344 134h14M348 150h8" stroke="#1E2B4F" stroke-width="5" stroke-linecap="round" opacity=".35"/>
  </g>
  ${sparkle(160, 62)}
</svg>`;

const wheel3 = {
  id: 'big-wheel',
  order: 12,
  machineId: 'wheel-axle',
  title: 'Big Wheel',
  sceneTitle: 'Two carts, one heavy crate',
  mission: 'Move the heavy crate with the smallest push. Pick the cart with the wheels that help most.',
  conceptTitle: 'Big wheels turn farther than the axle',
  conceptText:
    'A wheel and axle is two wheels joined together: a big one and a small one. The big wheel always travels farther than the small axle. A bigger wheel makes that turning distance even longer, so the crate rolls with less push. Small wheels turn only a little, so they give only a little help.',
  remember: 'Big wheel, small axle = big boost.',
  hint:
    'Compare the wheels on the two carts. A bigger wheel goes around a bigger circle for the same turn of the axle. More turning distance means less push for the crate.',
  explanation:
    'The big wheels swept a long way around while the axle turned a little. The crate rolled along with a very small push!',
  slot: { x: 260, y: 118, label: 'Pick the cart with the big wheels' },
  slots: [
    {
      x: 70,
      y: 140,
      caption: 'Small wheels',
      label: 'Pick the cart with the small wheels',
      correct: false,
      fail: 'Small wheels make a short turn. The axle turns only a little way, so the crate still needs a big push. Try the big wheels.',
    },
    {
      x: 260,
      y: 118,
      caption: 'Big wheels',
      label: 'Pick the cart with the big wheels',
      correct: true,
    },
  ],
  scene: bigWheelScene,
  resultDelay: 2500,
};

export default wheel3;
