// Puzzle levels and all of their data: concept cards, hints, answers, slots and SVG scenes.
// The scene functions return inline SVG for a 360 x 240 stage. Elements that appear when
// the puzzle is solved carry an "anim-..." class. See css/puzzles.css for their animations.

import { MACHINE_ORDER } from '../core/machines.js';
import lever2 from './levels-lever-2.js';
import lever3 from './levels-lever-3.js';
import pulley2 from './levels-pulley-2.js';
import pulley3 from './levels-pulley-3.js';
import wheel2 from './levels-wheel-axle-2.js';
import wheel3 from './levels-wheel-axle-3.js';
import inclined2 from './levels-inclined-plane-2.js';
import inclined3 from './levels-inclined-plane-3.js';
import wedge2 from './levels-wedge-2.js';
import wedge3 from './levels-wedge-3.js';
import screw2 from './levels-screw-2.js';
import screw3 from './levels-screw-3.js';

/* ------------------------------------------------------------------ */
/* Scene art                                                           */
/* ------------------------------------------------------------------ */

export const logJamScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A heavy log sits on a high grassy ledge. A flag waits on the lower ground to the right.">
  <circle cx="310" cy="36" r="20" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".92"><ellipse cx="56" cy="36" rx="28" ry="10"/><ellipse cx="84" cy="32" rx="19" ry="8"/></g>
  <path d="M0 172 62 92 118 156 186 84 264 168 318 118 360 160V240H0Z" fill="#B7D4FB"/>
  <path d="M0 186 62 120 118 172 186 112 264 180 318 140 360 172V240H0Z" fill="#D5E8FF" opacity=".75"/>
  <path d="M168 212 Q250 194 360 204V240H168Z" fill="#A5DD90"/>
  <path d="M168 212 Q250 194 360 204" stroke="#6FC55F" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M318 202V108" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>
  <path d="M318 110 286 122 318 134Z" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="318" cy="202" rx="16" ry="6" fill="#8FCF7D"/>
  <path d="M0 130H214L202 150 188 158 176 204H0Z" fill="#C79A6B" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M0 132H214" stroke="#7CC96B" stroke-width="12" stroke-linecap="round"/>
  <path d="M16 160l18 8M58 178l20 6M120 164l16 10M32 192l14 6M86 196l12 2" stroke="#A8784C" stroke-width="4" stroke-linecap="round" opacity=".75"/>
  <g class="anim-lever">
    <path d="M186 132 198 114 210 132Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
    <path d="M122 122 266 96" stroke="#7A4A22" stroke-width="11" stroke-linecap="round"/>
    <path d="M126 117 262 92" stroke="#C9935E" stroke-width="4" stroke-linecap="round"/>
    <circle cx="282" cy="74" r="17" fill="#FF7A59" stroke="#1E2B4F" stroke-width="3.5"/>
    <path d="M282 62v22m0 0-6-7m6 7 6-7" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g class="anim-log">
    <rect x="104" y="84" width="92" height="48" rx="22" fill="#C98A54" stroke="#1E2B4F" stroke-width="4.5"/>
    <ellipse cx="125" cy="108" rx="12" ry="20" fill="#E2B27A" stroke="#1E2B4F" stroke-width="3.5"/>
    <ellipse cx="125" cy="108" rx="6" ry="10" fill="none" stroke="#A66A34" stroke-width="3"/>
    <path d="M148 92c18-4 28 8 24 16M158 118c14 0 22 6 26 4" stroke="#8E5A2B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <text class="art-label" x="164" y="112" text-anchor="middle" style="font-size:9px">heavy log</text>
  </g>
</svg>`;

export const wellWishesScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A bucket sits deep in a stone well under a little roof. A pulley has not been added yet.">
  <circle cx="308" cy="36" r="20" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".92"><ellipse cx="54" cy="36" rx="28" ry="10"/><ellipse cx="82" cy="32" rx="19" ry="8"/></g>
  <path d="M0 182 Q70 160 140 176 T280 170 T360 178V240H0Z" fill="#B6E5A2"/>
  <path d="M0 204 Q90 188 190 202 T360 196V240H0Z" fill="#8FD47C"/>
  <ellipse cx="90" cy="224" rx="28" ry="9" fill="#7BC56B" opacity=".7"/>
  <ellipse cx="312" cy="218" rx="34" ry="10" fill="#7BC56B" opacity=".7"/>
  <!-- roof and posts -->
  <path d="M198 62V152M302 62V152" stroke="#1E2B4F" stroke-width="16" stroke-linecap="round"/>
  <path d="M198 62V152M302 62V152" stroke="#B07A43" stroke-width="9" stroke-linecap="round"/>
  <path d="M182 62 250 20 318 62Z" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M212 54 250 30 288 54" stroke="#FFB7A3" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
  <rect x="192" y="58" width="116" height="13" rx="6.5" fill="#B07A43" stroke="#1E2B4F" stroke-width="4"/>
  <!-- well -->
  <path d="M200 150 C200 138 300 138 300 150V198 C300 212 200 212 200 198Z" fill="#B9C4D6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <ellipse cx="250" cy="150" rx="50" ry="16" fill="#C9D3E3" stroke="#1E2B4F" stroke-width="4.5"/>
  <ellipse cx="250" cy="150" rx="37" ry="11" fill="#2E3B5E"/>
  <path d="M200 150 C200 162 300 162 300 150" fill="none" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M214 172h30M252 180h34M222 192h46M262 164h22" stroke="#8C99B3" stroke-width="4" stroke-linecap="round" opacity=".75"/>
  <!-- bucket in the well -->
  <g class="anim-bucket">
    <path d="M234 148V132C234 116 266 116 266 132V148" fill="none" stroke="#7A5A3A" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M231 144H269L264 178H236Z" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M233 154H267M234 168H265" stroke="#1E2B4F" stroke-width="2.8" opacity=".35"/>
    <path d="M240 157v10M250 157v11M260 157v10" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity=".45"/>
  </g>
  <!-- pulley appears on solve -->
  <g class="anim-pulley">
    <path d="M250 66V62" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
    <path d="M236 78V84M264 78V84" stroke="#7A5A3A" stroke-width="4" stroke-linecap="round"/>
    <circle cx="250" cy="74" r="14" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="7"/>
    <circle cx="250" cy="74" r="4.5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
  </g>
  <g class="anim-sparkle">
    <path d="M206 104l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM300 96l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFD447"/>
  </g>
</svg>`;

export const rollWithItScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A heavy crate sits on wooden skids. A camp flag is far to the right. The crate needs wheels.">
  <circle cx="308" cy="34" r="20" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".92"><ellipse cx="54" cy="34" rx="28" ry="10"/><ellipse cx="82" cy="30" rx="19" ry="8"/></g>
  <path d="M0 176 Q70 156 140 170 T280 164 T360 172V240H0Z" fill="#C7ECA9"/>
  <path d="M0 196H360V240H0Z" fill="#E7D5B5"/>
  <path d="M0 196H360" stroke="#C9B28B" stroke-width="5"/>
  <path d="M28 200h34M132 208h28M250 202h32" stroke="#D6C29F" stroke-width="5" stroke-linecap="round"/>
  <!-- little tree -->
  <path d="M168 174V138" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>
  <circle cx="168" cy="128" r="24" fill="#63C98F"/>
  <circle cx="152" cy="138" r="16" fill="#55BD83"/>
  <circle cx="184" cy="138" r="15" fill="#55BD83"/>
  <!-- camp flag -->
  <path d="M326 194V102" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>
  <path d="M326 104 294 116 326 128Z" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <text class="art-label" x="326" y="92" text-anchor="middle">camp</text>
  <!-- speed lines appear on solve -->
  <g class="anim-speed">
    <path d="M16 118h24M8 134h30M20 150h18" stroke="#1E2B4F" stroke-width="5" stroke-linecap="round" opacity=".35"/>
  </g>
  <!-- crate on skids -->
  <g class="anim-cart">
    <rect x="46" y="104" width="64" height="52" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M46 118h64M46 136h64M70 104v52M90 104v52" stroke="#B9854B" stroke-width="3" opacity=".6"/>
    <text class="art-label" x="78" y="101" text-anchor="middle" style="font-size:9px">heavy crate</text>
    <rect x="36" y="154" width="84" height="12" rx="5" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4"/>
    <rect x="42" y="166" width="14" height="28" rx="4" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="3.5"/>
    <rect x="100" y="166" width="14" height="28" rx="4" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="3.5"/>
    <g class="anim-wheels">
      <path d="M56 178H100" stroke="#1E2B4F" stroke-width="7" stroke-linecap="round"/>
      <g class="anim-wheel wheel-a">
        <circle cx="56" cy="178" r="16" fill="#FFFFFF" stroke="#12B394" stroke-width="8"/>
        <path d="M56 166v24M44 178h24" stroke="#0A7A64" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="56" cy="178" r="4" fill="#FFD447" stroke="#1E2B4F" stroke-width="2"/>
      </g>
      <g class="anim-wheel wheel-b">
        <circle cx="100" cy="178" r="16" fill="#FFFFFF" stroke="#12B394" stroke-width="8"/>
        <path d="M100 166v24M88 178h24" stroke="#0A7A64" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="100" cy="178" r="4" fill="#FFD447" stroke="#1E2B4F" stroke-width="2"/>
      </g>
    </g>
  </g>
</svg>`;

export const rampRescueScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A heavy box sits on the ground beside a tall loading dock. The box needs a ramp to reach the dock.">
  <circle cx="310" cy="34" r="20" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".92"><ellipse cx="56" cy="34" rx="28" ry="10"/><ellipse cx="84" cy="30" rx="19" ry="8"/></g>
  <path d="M0 186 Q80 170 160 184 T320 180V240H0Z" fill="#C7ECA9"/>
  <path d="M0 204 Q100 190 200 204 T360 198V240H0Z" fill="#93D57D"/>
  <!-- loading dock -->
  <rect x="230" y="110" width="118" height="94" rx="9" fill="#C9935E" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M230 134h118M230 158h118M230 180h118M270 110v94M310 110v94" stroke="#A66A34" stroke-width="3.2" opacity=".55"/>
  <rect x="222" y="102" width="128" height="15" rx="6" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M320 102V54" stroke="#8A5A2B" stroke-width="6" stroke-linecap="round"/>
  <path d="M320 56 290 66 320 76Z" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="252" cy="146" r="8" fill="#FFD447" stroke="#1E2B4F" stroke-width="3"/>
  <text class="art-label" x="288" y="132" text-anchor="middle" style="font-size:9px">DOCK</text>
  <!-- guide path -->
  <path d="M80 190 238 112" stroke="#1E2B4F" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2 11" opacity=".4"/>
  <!-- ramp appears on solve -->
  <g class="anim-ramp">
    <path d="M54 198 240 106" stroke="#A66A00" stroke-width="18" stroke-linecap="round"/>
    <path d="M54 196 240 104" stroke="#F2B21C" stroke-width="11" stroke-linecap="round"/>
    <path d="M208 100 242 102 230 116Z" fill="#F2B21C"/>
  </g>
  <!-- heavy box -->
  <g class="anim-box">
    <rect x="26" y="152" width="50" height="42" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M26 166h50M26 180h50M51 152v42" stroke="#B9854B" stroke-width="3" opacity=".65"/>
    <text class="art-label" x="51" y="145" text-anchor="middle" style="font-size:9px">heavy box</text>
  </g>
  <g class="anim-sparkle">
    <path d="M268 60l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM302 84l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFD447"/>
  </g>
</svg>`;

export const campfireSplitScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A round log stands on a chopping stump at a campsite. It needs a wedge to split for the campfire.">
  <circle cx="306" cy="34" r="20" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".92"><ellipse cx="56" cy="34" rx="28" ry="10"/><ellipse cx="84" cy="30" rx="19" ry="8"/></g>
  <path d="M0 170 58 92 112 148 166 88 232 160 292 104 360 156V240H0Z" fill="#B7D4FB"/>
  <path d="M0 186 58 122 112 170 166 116 232 178 292 134 360 174V240H0Z" fill="#D5E8FF" opacity=".75"/>
  <path d="M0 200 Q90 186 180 200 T360 194V240H0Z" fill="#9FD98A"/>
  <path d="M0 218 Q100 204 200 218 T360 212V240H0Z" fill="#7BC56B"/>
  <!-- tent left -->
  <path d="M14 196 50 124 88 196Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M38 196 50 152 62 196Z" fill="#C98700"/>
  <path d="M50 124V102" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round"/>
  <path d="M50 102l18 5-18 6z" fill="#FF7A59"/>
  <!-- little pines right -->
  <path d="M304 196V166" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>
  <path d="M304 128 280 170H328Z" fill="#4CB57A" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <path d="M304 112 286 144H322Z" fill="#63C98F" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <!-- stump -->
  <path d="M116 174 C116 160 244 160 244 174V208 C244 224 116 224 116 208Z" fill="#A66A34" stroke="#1E2B4F" stroke-width="4.5"/>
  <ellipse cx="180" cy="171" rx="64" ry="17" fill="#D9A15F" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M132 192 138 214M228 192 222 214" stroke="#7A4A22" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  <!-- log halves -->
  <g class="anim-logL">
    <path d="M180 96 C158 92 140 102 140 128 C140 146 154 160 180 160Z" fill="#D9A15F" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M154 112c8 2 12 8 12 16M152 132c6 0 10 4 12 10" stroke="#A66A34" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M180 96 174 104 180 112Z" fill="#7A4A22"/>
  </g>
  <g class="anim-logR">
    <path d="M180 96 C202 92 220 102 220 128 C220 146 206 160 180 160Z" fill="#D9A15F" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M206 112c-8 2-12 8-12 16M208 132c-6 0-10 4-12 10" stroke="#A66A34" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M180 96 186 104 180 112Z" fill="#7A4A22"/>
  </g>
  <!-- wedge appears on solve -->
  <g class="anim-wedge">
    <path d="M162 56H198L185 96H175Z" fill="#C8D3E6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M170 64 171 82" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  </g>
  <g class="anim-outs">
    <path d="M124 126H96m0 0 9-7m-9 7 9 7" stroke="#E7528E" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M236 126h28m0 0-9-7m9 7-9 7" stroke="#E7528E" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g class="anim-sparkle">
    <path d="M270 72l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFD447"/>
  </g>
</svg>`;

export const nailedItScene = () => `
<svg viewBox="0 0 360 240" class="puzzle-svg" role="img" aria-label="A wooden treehouse board is held by a nail that is wiggling loose. The board needs a screw to hold it tight.">
  <circle cx="304" cy="34" r="20" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".92"><ellipse cx="56" cy="34" rx="28" ry="10"/><ellipse cx="84" cy="30" rx="19" ry="8"/></g>
  <!-- tree -->
  <path d="M290 206V70" stroke="#1E2B4F" stroke-width="34" stroke-linecap="round"/>
  <path d="M290 206V70" stroke="#A66A34" stroke-width="26" stroke-linecap="round"/>
  <path d="M280 104c8-4 14-2 20 2M282 142c8 4 14 2 18-2" stroke="#7A4A22" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/>
  <circle cx="286" cy="46" r="38" fill="#55BD83"/>
  <circle cx="256" cy="58" r="26" fill="#63C98F"/>
  <circle cx="322" cy="62" r="26" fill="#63C98F"/>
  <circle cx="288" cy="72" r="24" fill="#4CB57A"/>
  <path d="M0 202 Q90 188 180 202 T360 196V240H0Z" fill="#A5DD90"/>
  <path d="M0 218 Q100 206 200 218 T360 212V240H0Z" fill="#7BC56B"/>
  <!-- board supports -->
  <path d="M74 170V204M286 170V204M90 184 270 184" stroke="#8A5A2B" stroke-width="12" stroke-linecap="round"/>
  <path d="M74 170V204M286 170V204M90 184 270 184" stroke="#1E2B4F" stroke-width="3" stroke-linecap="round" opacity=".25"/>
  <!-- board -->
  <rect x="42" y="126" width="278" height="46" rx="10" fill="#E9BC85" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M62 140c22-6 40 8 64 2M190 154c24-6 40 6 62 0M260 136c14-4 24 2 36-2" stroke="#B27A3F" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/>
  <text class="art-label" x="258" y="149" text-anchor="middle">treehouse deck</text>
  <!-- loose nail -->
  <g class="anim-nail-wiggle">
    <path d="M108 132q-6 8 0 16M102 136q-3 4 0 8" stroke="#1E2B4F" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".55"/>
  </g>
  <g class="anim-nail">
    <path d="M130 118V152" stroke="#1E2B4F" stroke-width="11" stroke-linecap="round"/>
    <path d="M130 118V152" stroke="#C8D3E6" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="128" cy="116" rx="13" ry="5.5" fill="#C8D3E6" stroke="#1E2B4F" stroke-width="3.5"/>
  </g>
  <!-- screw appears on solve -->
  <g class="anim-screw">
    <rect x="194" y="96" width="34" height="14" rx="5.5" fill="#7C5CE6" stroke="#1E2B4F" stroke-width="4"/>
    <path d="M203 103h16" stroke="#E9E1FF" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M199 110H223L219 166H203Z" fill="#FFFFFF" stroke="#7C5CE6" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M200 122 222 128M200 135 222 141M201 148 221 153" stroke="#7C5CE6" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g class="anim-sparkle">
    <path d="M162 82l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM244 74l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFD447"/>
  </g>
</svg>`;

/* ------------------------------------------------------------------ */
/* Puzzle levels                                                       */
/* ------------------------------------------------------------------ */

const BASE_PUZZLES = [
  {
    id: 'log-jam',
    order: 1,
    machineId: 'lever',
    title: 'Log Jam',
    sceneTitle: 'Log on a ledge',
    mission: 'Tip the heavy log off the ledge so the trail is clear.',
    conceptTitle: 'A lever turns a small push into a big tip',
    conceptText:
      'The log is stuck on the high ledge. A lever is a bar that rests on a pivot called a fulcrum. When the fulcrum is close to the log, pushing down on the long arm lifts the short arm and tips the log off.',
    remember: 'Fulcrum near the load means more tipping power.',
    hint: 'Look for the bar that rests on a pivot.',
    explanation: 'Your push on the long arm lifted the short arm. The lever tipped the log right off the ledge!',
    slot: { x: 196, y: 120, label: 'Place the lever at the ledge edge' },
    scene: logJamScene,
    resultDelay: 1650,
  },
  {
    id: 'well-wishes',
    order: 2,
    machineId: 'pulley',
    title: 'Well Wishes',
    sceneTitle: 'Bucket in a well',
    mission: 'Bring the bucket up out of the deep well.',
    conceptTitle: 'A pulley changes the way you pull',
    conceptText:
      'The bucket is deep in the well. A pulley is a wheel that guides a rope. Pull down on the rope, and the bucket goes up! One fixed pulley changes the direction of your pull.',
    remember: 'Pulley: pull down, and the load goes up.',
    hint: 'You need a wheel and a rope above the well.',
    explanation: 'The pulley wheel guided the rope. Your downward pull became an upward lift for the bucket!',
    slot: { x: 250, y: 74, label: 'Place the pulley under the well roof' },
    scene: wellWishesScene,
    resultDelay: 1700,
  },
  {
    id: 'roll-with-it',
    order: 3,
    machineId: 'wheel-axle',
    title: 'Roll With It',
    sceneTitle: 'Heavy crate to the camp',
    mission: 'Move the heavy crate across the trail to the camp flag.',
    conceptTitle: 'Wheels turn dragging into rolling',
    conceptText:
      'Sliding a heavy crate takes a big push. Add a wheel and axle, and the crate rolls. Rolling has much less friction. The big wheels turn on the axle like a lever, so the heavy crate moves with less push.',
    remember: 'Wheels cut friction, so heavy loads roll.',
    hint: 'You need the round machine that lets the crate roll.',
    explanation: 'The wheels rolled along the trail instead of dragging. The heavy crate reached camp with less push!',
    slot: { x: 78, y: 178, label: 'Place the wheel and axle under the crate' },
    scene: rollWithItScene,
    resultDelay: 2700,
  },
  {
    id: 'ramp-rescue',
    order: 4,
    machineId: 'inclined-plane',
    title: 'Ramp Rescue',
    sceneTitle: 'Heavy box on the floor',
    mission: 'Get the heavy box up onto the loading dock.',
    conceptTitle: 'A ramp turns a big lift into a gentle slide',
    conceptText:
      'Lifting the heavy box straight up is hard. A ramp is an inclined plane. It lets you push the box up a gentle slope with less force. You push along a longer path, but the job is easier.',
    remember: 'Ramp: less force, longer path.',
    hint: 'Look for the machine that makes a gentle slope.',
    explanation: 'The ramp let you use less force to raise the box. It traveled a longer path, up the slope, onto the dock!',
    slot: { x: 146, y: 152, label: 'Place the ramp from the ground to the dock' },
    scene: rampRescueScene,
    resultDelay: 1800,
  },
  {
    id: 'campfire-split',
    order: 5,
    machineId: 'wedge',
    title: 'Campfire Split',
    sceneTitle: 'Log for the campfire',
    mission: 'Split the round log so the campfire can burn.',
    conceptTitle: 'A wedge turns one push into two',
    conceptText:
      'A wedge is two inclined planes joined back to back. It is thick at the top and pointed at the bottom. Push the thick end down, and the pointed end pushes the log apart to the sides.',
    remember: 'Wedge: push down, split apart.',
    hint: 'You need the machine shaped like a thick triangle with a point.',
    explanation: 'The wedge turned your downward push into two sideways pushes. The log split clean in two!',
    slot: { x: 180, y: 80, label: 'Place the wedge on top of the log' },
    scene: campfireSplitScene,
    resultDelay: 1700,
  },
  {
    id: 'nailed-it',
    order: 6,
    machineId: 'screw',
    title: 'Nailed It!',
    sceneTitle: 'Nail in wood',
    mission: 'The treehouse deck is coming loose. Hold it tight with the right machine.',
    conceptTitle: 'A screw is a ramp wrapped around a post',
    conceptText:
      'The nail keeps wiggling loose! A screw has a spiral ridge called a thread. Turning the screw makes the thread grip the wood. It goes in slowly, but it holds on tight. A screw is an inclined plane wrapped around a post.',
    remember: 'Screw: turn it to grip tight.',
    hint: 'You need the machine with spiral threads that you turn.',
    explanation: 'The screw spun into the board and its threads gripped the wood. The deck will stay tight now!',
    slot: { x: 212, y: 120, label: 'Place the screw in the wooden board' },
    scene: nailedItScene,
    resultDelay: 1800,
  },
];

/* ------------------------------------------------------------------ */
/* Extra levels: levels 2 and 3 of each machine                        */
/* ------------------------------------------------------------------ */

/** The first puzzle of each machine, in machine order. */
export const BASE_PUZZLE_ORDER = BASE_PUZZLES;

/** Level 2 and level 3 for each machine, in machine order. */
export const EXTRA_LEVELS = {
  lever: [lever2, lever3],
  pulley: [pulley2, pulley3],
  'wheel-axle': [wheel2, wheel3],
  'inclined-plane': [inclined2, inclined3],
  wedge: [wedge2, wedge3],
  screw: [screw2, screw3],
};

export const EXTRA_PUZZLES = MACHINE_ORDER.flatMap((machineId) => EXTRA_LEVELS[machineId] || []);

// Full trail: for each machine, its first puzzle and then its two extra levels.
export const PUZZLES = MACHINE_ORDER.flatMap((machineId) => [
  ...BASE_PUZZLES.filter((puzzle) => puzzle.machineId === machineId),
  ...(EXTRA_LEVELS[machineId] || []),
]);

export const PUZZLE_MAP = Object.fromEntries(PUZZLES.map((puzzle) => [puzzle.id, puzzle]));

export function getPuzzle(id) {
  return PUZZLE_MAP[id] || null;
}

export function getNextPuzzleId(id) {
  const index = PUZZLES.findIndex((puzzle) => puzzle.id === id);
  if (index === -1 || index === PUZZLES.length - 1) return null;
  return PUZZLES[index + 1].id;
}

/** The puzzle that must be solved before this one opens. First puzzles return null. */
export function getUnlockRequirement(puzzleId) {
  const puzzle = PUZZLE_MAP[puzzleId];
  if (!puzzle) return null;
  const series = PUZZLES.filter((p) => p.machineId === puzzle.machineId);
  const index = series.findIndex((p) => p.id === puzzleId);
  return index > 0 ? series[index - 1] : null;
}

/** First puzzles are always open. Level 2 opens after level 1, and level 3 after level 2. */
export function isPuzzleUnlocked(profile, puzzleId) {
  const prev = getUnlockRequirement(puzzleId);
  return !prev || !!profile?.puzzles?.[prev.id]?.solved;
}

/** First puzzle that is not solved yet, matched to the given machine when possible. */
export function getRecommendedPuzzle(profile) {
  const unsolved = PUZZLES.find((puzzle) => !profile?.puzzles?.[puzzle.id]?.solved);
  return unsolved || null;
}

export const PUZZLE_MACHINE_ORDER = MACHINE_ORDER;
