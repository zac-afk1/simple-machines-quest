// Wedge, level 3: Right Way Round. The child picks how to set a wedge into a cracked boulder.
import { sky, sparkle, grassBase } from './extraKit.js';

export const rightWayRoundScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A big boulder with a crack on top. Three dashed wedges float above it: point up, point down, and sideways. Three glowing spots let you pick the way the wedge should go.">
  ${sky(40, 34)}
  ${grassBase(196, 214, 186)}
  <!-- boulder halves with a crack between them -->
  <g class="anim-rockL">
    <path d="M176 126C118 126 86 162 96 204H168L160 176 172 152Z" fill="#B8C2D4" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M110 170c6-6 14-8 22-6M104 188c6 4 14 4 20 2" stroke="#8C99B3" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  </g>
  <g class="anim-rockR">
    <path d="M176 126C234 126 266 162 256 204H168L160 176 172 152Z" fill="#B8C2D4" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M238 166c-6-4-14-4-20 0M232 188c-6 4-14 4-20 2" stroke="#8C99B3" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  </g>
  <path d="M176 126 172 152 160 176 168 204" fill="none" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="176" y="224" text-anchor="middle" style="font-size:9px">big boulder</text>
  <!-- dashed wedge choices -->
  <g class="ghost">
    <path d="M72 70H112L92 28Z" fill="#FFFFFF" fill-opacity=".5" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 6" stroke-linejoin="round"/>
    <path d="M154 28H190L180 70H164Z" fill="#FFFFFF" fill-opacity=".5" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 6" stroke-linejoin="round"/>
    <path d="M262 28V70L226 49Z" fill="#FFFFFF" fill-opacity=".5" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 6" stroke-linejoin="round"/>
  </g>
  <!-- the right wedge appears on solve: point down, into the crack -->
  <g class="anim-wedge">
    <path d="M158 84H194L184 126H168Z" fill="#C8D3E6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M168 94 169 114" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".75"/>
  </g>
  <g class="anim-outs">
    <path d="M76 160H48m0 0 9-7m-9 7 9 7" stroke="#E7528E" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M276 160h28m0 0-9-7m9 7-9 7" stroke="#E7528E" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${sparkle(306, 98)}
</svg>`;

const wedge3 = {
  id: 'right-way-round',
  order: 16,
  machineId: 'wedge',
  title: 'Right Way Round',
  sceneTitle: 'Cracked boulder',
  mission: 'Split the boulder along the crack. Pick the way to put the wedge in.',
  conceptTitle: 'Put the point in the crack',
  conceptText:
    'A wedge is thick at one end and pointed at the other. The thick end is there for your push. The pointed end is there to enter the crack. When the point goes down into the crack, your push spreads the two sides apart. A flat or sideways wedge just bumps the rock and does not split it.',
  remember: 'Push the thick end, point goes in.',
  hint:
    'A wedge works like two ramps back to back. Start with the thin point in the crack, then push down on the thick end. That is the only way the wedge can spread the crack open.',
  explanation:
    'The point slipped into the crack and the thick end took your push. The two sides of the wedge spread the rock apart!',
  slot: { x: 176, y: 96, label: 'Point the wedge down into the crack' },
  slots: [
    {
      x: 92,
      y: 96,
      caption: 'Upside down',
      label: 'Set the flat end on the crack',
      correct: false,
      fail: 'The flat end is on the crack. The thick end should take your push, so turn it over and put the point in the crack.',
    },
    {
      x: 176,
      y: 96,
      caption: 'Point down',
      label: 'Point the wedge down into the crack',
      correct: true,
    },
    {
      x: 260,
      y: 96,
      caption: 'Sideways',
      label: 'Lay the wedge sideways on the boulder',
      correct: false,
      fail: 'A wedge pushed sideways just bumps the rock. Turn it so the point goes down into the crack.',
    },
  ],
  scene: rightWayRoundScene,
  resultDelay: 1800,
};

export default wedge3;
