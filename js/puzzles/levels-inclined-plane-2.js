// Inclined plane, level 2: Gentle Slope. The child picks the ramp to get a heavy barrel onto a dock.
import { sky, sparkle, grassBase } from './extraKit.js';

export const gentleSlopeScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A heavy barrel sits on the ground beside a loading dock. Dashed lines show a steep ramp and a gentle ramp. Two glowing spots let you pick a ramp.">
  ${sky(40, 34)}
  ${grassBase()}
  <!-- loading dock -->
  <rect x="250" y="110" width="106" height="94" rx="9" fill="#C9935E" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M250 134h106M250 158h106M250 180h106M288 110v94M326 110v94" stroke="#A66A34" stroke-width="3.2" opacity=".55"/>
  <rect x="242" y="102" width="116" height="15" rx="6" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M336 102V54" stroke="#8A5A2B" stroke-width="6" stroke-linecap="round"/>
  <path d="M336 56 306 66 336 76Z" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <text class="art-label" x="304" y="132" text-anchor="middle" style="font-size:9px">DOCK</text>
  <!-- heavy barrel on the ground -->
  <g class="anim-barrel">
    <rect x="30" y="164" width="46" height="40" rx="12" fill="#E9BC85" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M32 176H74M32 192H74" stroke="#8A5A2B" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 170v28M54 170v28M64 170v28" stroke="#B27A3F" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <text class="art-label" x="53" y="216" text-anchor="middle" style="font-size:9px">heavy barrel</text>
  </g>
  <!-- dashed ramp choices -->
  <g class="ghost">
    <path d="M212 200 242 118" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 8" opacity=".4" stroke-linecap="round"/>
    <path d="M84 196 242 112" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 8" opacity=".4" stroke-linecap="round"/>
  </g>
  <!-- the gentle ramp appears on solve -->
  <g class="anim-ramp">
    <path d="M84 198 244 111" stroke="#A66A00" stroke-width="18" stroke-linecap="round"/>
    <path d="M84 196 244 109" stroke="#F2B21C" stroke-width="11" stroke-linecap="round"/>
    <path d="M212 100 246 106 236 120Z" fill="#F2B21C"/>
  </g>
  ${sparkle(282, 66)}
</svg>`;

const inclined2 = {
  id: 'gentle-slope',
  order: 13,
  machineId: 'inclined-plane',
  title: 'Gentle Slope',
  sceneTitle: 'Barrel to the loading dock',
  mission: 'Roll the heavy barrel onto the dock with a small push. Pick the best ramp.',
  conceptTitle: 'A gentle ramp needs a smaller push',
  conceptText:
    'A ramp is an inclined plane. A short ramp that climbs fast is steep, so the push up it still feels heavy. A long ramp that climbs slowly is gentle. You push the barrel a longer way, but each step of the climb is small, so it takes less force.',
  remember: 'Gentle slope = less push, longer path.',
  hint:
    'Steep ramps climb fast, so they still need a big push. Gentle ramps climb slowly over a long path. The gentler the slope, the smaller the push.',
  explanation:
    'The gentle ramp made the climb slow and easy. You pushed the barrel a long way, but with a much smaller push!',
  slot: { x: 152, y: 160, label: 'Pick the long, gentle ramp' },
  slots: [
    {
      x: 152,
      y: 160,
      caption: 'Gentle',
      label: 'Pick the long, gentle ramp',
      correct: true,
    },
    {
      x: 228,
      y: 160,
      caption: 'Steep',
      label: 'Pick the short, steep ramp',
      correct: false,
      fail: 'That ramp is short but very steep. Pushing the heavy barrel up it still takes a big push. Try the long, gentle ramp.',
    },
  ],
  scene: gentleSlopeScene,
  resultDelay: 1800,
};

export default inclined2;
