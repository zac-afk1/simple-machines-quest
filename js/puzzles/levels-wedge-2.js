// Wedge, level 2: Sharp Splitter. The child picks a fat wedge or a thin wedge to split a log.
import { sky, sparkle, grassBase } from './extraKit.js';

export const sharpSplitterScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A round log stands on a chopping stump. Two dashed wedges float above it: a fat blunt wedge and a thin sharp wedge. Two glowing spots let you pick a wedge.">
  ${sky(306, 34)}
  <path d="M0 172 58 94 112 150 166 88 232 160 292 104 360 156V240H0Z" fill="#B7D4FB"/>
  <path d="M0 186 58 122 112 170 166 116 232 178 292 134 360 174V240H0Z" fill="#D5E8FF" opacity=".75"/>
  ${grassBase(200, 218, 190)}
  <!-- pines behind -->
  <path d="M322 196V166" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>
  <path d="M322 126 298 170H346Z" fill="#4CB57A" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <path d="M322 110 304 144H340Z" fill="#63C98F" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <!-- stump -->
  <path d="M116 174C116 160 244 160 244 174V208C244 224 116 224 116 208Z" fill="#A66A34" stroke="#1E2B4F" stroke-width="4.5"/>
  <ellipse cx="180" cy="172" rx="64" ry="17" fill="#D9A15F" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M132 192 138 214M228 192 222 214" stroke="#7A4A22" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  <!-- log halves -->
  <g class="anim-logL">
    <path d="M180 92C152 92 134 110 134 134C134 152 152 168 180 168Z" fill="#D9A15F" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M152 110c8 2 12 8 12 16M150 134c6 0 10 4 12 10" stroke="#A66A34" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  </g>
  <g class="anim-logR">
    <path d="M180 92C208 92 226 110 226 134C226 152 208 168 180 168Z" fill="#D9A15F" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M208 110c-8 2-12 8-12 16M210 134c-6 0-10 4-12 10" stroke="#A66A34" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  </g>
  <!-- dashed wedge choices -->
  <g class="ghost">
    <path d="M70 54H138L122 104H86Z" fill="#FFFFFF" fill-opacity=".5" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 6" stroke-linejoin="round"/>
    <path d="M250 50H288L275 110H263Z" fill="#FFFFFF" fill-opacity=".5" stroke="#1E2B4F" stroke-width="4" stroke-dasharray="5 6" stroke-linejoin="round"/>
  </g>
  <!-- the sharp wedge appears on solve -->
  <g class="anim-wedge">
    <path d="M164 48H196L186 96H174Z" fill="#C8D3E6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M174 56 174 78" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".75"/>
  </g>
  <g class="anim-outs">
    <path d="M126 126H98m0 0 9-7m-9 7 9 7" stroke="#E7528E" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M234 126h28m0 0-9-7m9 7-9 7" stroke="#E7528E" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${sparkle(214, 42)}
</svg>`;

const wedge2 = {
  id: 'sharp-splitter',
  order: 15,
  machineId: 'wedge',
  title: 'Sharp Splitter',
  sceneTitle: 'Big log on a stump',
  mission: 'Split the big log for the firewood pile. Pick the wedge that splits with less push.',
  conceptTitle: 'A thin wedge splits with less push',
  conceptText:
    'A wedge is two slopes joined back to back. A fat wedge has wide, blunt sides. Push it down, and it has to shove the wood far apart at once. A thin wedge has long, narrow sides. Its sharp point slips into the log, and its sides ease the wood apart with less push.',
  remember: 'Thin, sharp wedge = easier split.',
  hint:
    'Look at how wide the sides of each wedge are. A blunt wedge spreads the push out and needs more force. A narrow wedge turns your push into a strong sideways split.',
  explanation:
    'The thin wedge slipped its sharp point into the log. Its long sides eased the wood apart, and the log split with a small push!',
  slot: { x: 268, y: 128, label: 'Pick the thin, sharp wedge' },
  slots: [
    {
      x: 104,
      y: 128,
      caption: 'Fat wedge',
      label: 'Pick the fat, blunt wedge',
      correct: false,
      fail: 'A fat wedge is blunt. Its wide sides have to shove the wood far apart, so it needs more push. Try the thin wedge.',
    },
    {
      x: 268,
      y: 128,
      caption: 'Thin wedge',
      label: 'Pick the thin, sharp wedge',
      correct: true,
    },
  ],
  scene: sharpSplitterScene,
  resultDelay: 1800,
};

export default wedge2;
