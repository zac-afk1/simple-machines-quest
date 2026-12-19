// Lesson: Inclined Plane. Owns the lesson text, quiz, and SVG art for the ramp.

const heroArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A crate slides up a ramp to reach a loading dock. A dotted line shows the tall straight lift the ramp replaces.">
  <circle cx="274" cy="34" r="19" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="54" cy="34" rx="28" ry="10"/><ellipse cx="82" cy="30" rx="19" ry="8"/></g>
  <path d="M0 170H320V200H0Z" fill="#BFE8A8"/>
  <path d="M0 184H320V200H0Z" fill="#8FD47C" opacity=".7"/>
  <!-- dock -->
  <rect x="224" y="102" width="90" height="14" rx="5" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M238 116v54M300 116v54M252 144h38" stroke="#8A5A2B" stroke-width="9" stroke-linecap="round"/>
  <path d="M238 116v54M300 116v54" stroke="#1E2B4F" stroke-width="3" opacity=".35"/>
  <!-- straight lift path -->
  <path d="M96 146V72" stroke="#1E2B4F" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round" opacity=".45"/>
  <!-- ramp -->
  <path d="M38 168 226 104" stroke="#A66A00" stroke-width="19" stroke-linecap="round"/>
  <path d="M38 166 226 102" stroke="#F2B21C" stroke-width="12" stroke-linecap="round"/>
  <path d="M196 112 228 100v12z" fill="#F2B21C"/>
  <!-- crate -->
  <g transform="rotate(-19 126 128)">
    <rect x="102" y="102" width="48" height="42" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M102 116h48M102 130h48M126 102v42" stroke="#B9854B" stroke-width="3" opacity=".65"/>
  </g>
  <circle cx="188" cy="76" r="21" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M188 62v28m0 0-7-8m7 8 7-8" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="100" y="60" text-anchor="middle">straight up = hard</text>
  <text class="art-label" x="126" y="188" text-anchor="middle">ramp = easier!</text>
  <text class="art-label" x="266" y="90" text-anchor="middle">loading dock</text>
</svg>`;

const howArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A gentle ramp is long and needs less force. A steep ramp is short and needs more force.">
  <rect x="8" y="10" width="148" height="180" rx="20" fill="#FFFFFF" opacity=".82"/>
  <rect x="164" y="10" width="148" height="180" rx="20" fill="#FFFFFF" opacity=".82"/>
  <!-- gentle ramp -->
  <path d="M28 138 132 86V138Z" fill="#F2B21C" fill-opacity=".28" stroke="#E89B12" stroke-width="5" stroke-linejoin="round"/>
  <rect x="128" y="62" width="22" height="76" rx="5" fill="#E9D1B4" stroke="#1E2B4F" stroke-width="3.5"/>
  <rect x="92" y="84" width="28" height="24" rx="5" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="3.5" transform="rotate(-26 106 96)"/>
  <path d="M52 100 84 84m0 0-9 0m9 0-3 8" stroke="#2ECFA8" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="78" y="152" text-anchor="middle">Gentle + long</text>
  <text class="art-label" x="78" y="169" text-anchor="middle" style="font-size:10px;fill:#0A7A64;letter-spacing:0">less force</text>
  <text class="art-label" x="78" y="183" text-anchor="middle" style="font-size:10px;fill:#55617F;letter-spacing:0">longer path</text>
  <!-- steep ramp -->
  <path d="M188 138 236 86V138Z" fill="#FF7A59" fill-opacity=".22" stroke="#FF7A59" stroke-width="5" stroke-linejoin="round"/>
  <rect x="232" y="62" width="22" height="76" rx="5" fill="#E9D1B4" stroke="#1E2B4F" stroke-width="3.5"/>
  <rect x="208" y="76" width="26" height="23" rx="5" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="3.5" transform="rotate(-46 221 87)"/>
  <path d="M270 102 252 92m0 0 9 0m-9 0 4 8" stroke="#EF5B5B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M276 116 256 104m0 0 9 0m-9 0 5 8" stroke="#EF5B5B" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".65"/>
  <text class="art-label" x="238" y="152" text-anchor="middle">Steep + short</text>
  <text class="art-label" x="238" y="169" text-anchor="middle" style="font-size:10px;fill:#C53636;letter-spacing:0">more force</text>
  <text class="art-label" x="238" y="183" text-anchor="middle" style="font-size:10px;fill:#55617F;letter-spacing:0">shorter path</text>
</svg>`;

const exampleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A child pushes a box up a ramp into the back of a moving truck.">
  <circle cx="44" cy="34" r="19" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="110" cy="34" rx="28" ry="10"/><ellipse cx="138" cy="30" rx="19" ry="8"/></g>
  <!-- truck -->
  <rect x="200" y="82" width="112" height="76" rx="12" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4.5"/>
  <rect x="212" y="92" width="88" height="48" rx="7" fill="#3B2E4F" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M212 92h88" stroke="#FFD447" stroke-width="5" stroke-dasharray="8 8"/>
  <circle cx="222" cy="160" r="17" fill="#3A4560" stroke="#1E2B4F" stroke-width="4.5"/>
  <circle cx="222" cy="160" r="6" fill="#B8C3D8"/>
  <circle cx="292" cy="160" r="17" fill="#3A4560" stroke="#1E2B4F" stroke-width="4.5"/>
  <circle cx="292" cy="160" r="6" fill="#B8C3D8"/>
  <path d="M196 158H54" stroke="#1E2B4F" stroke-width="4" opacity=".28" stroke-linecap="round"/>
  <!-- ramp -->
  <path d="M40 160 208 122" stroke="#A66A00" stroke-width="15" stroke-linecap="round"/>
  <path d="M40 158 208 120" stroke="#F2B21C" stroke-width="9" stroke-linecap="round"/>
  <!-- box -->
  <g transform="rotate(-17 112 128)">
    <rect x="88" y="106" width="48" height="42" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
    <path d="M88 120h48M112 106v42" stroke="#B9854B" stroke-width="3" opacity=".65"/>
  </g>
  <!-- child pushing -->
  <circle cx="58" cy="98" r="21" fill="#FFB27A" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M38 90 36 70 54 82ZM78 90 80 70 62 82Z" fill="#FFB27A" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="51" cy="98" r="3.3" fill="#1E2B4F"/><circle cx="67" cy="98" r="3.3" fill="#1E2B4F"/>
  <path d="M52 107Q59 112 66 106" stroke="#1E2B4F" stroke-width="3" fill="none" stroke-linecap="round"/>
  <rect x="38" y="119" width="40" height="34" rx="12" fill="#2ECFA8" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M76 124 92 118M76 134 94 126" stroke="#FFB27A" stroke-width="8" stroke-linecap="round"/>
  <path d="M48 150v10M66 150v10" stroke="#1E2B4F" stroke-width="8" stroke-linecap="round"/>
  <text class="art-label" x="120" y="190" text-anchor="middle">a ramp makes loading easy</text>
</svg>`;

export default {
  id: 'inclined-plane',
  order: 4,
  name: 'Inclined Plane',
  nickname: 'The Friendly Slope',
  color: '#E89B12',
  soft: '#FFF0CC',
  heroLine: 'A ramp is a flat surface that is tilted up, so you can slide a load instead of lifting it straight up.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'A ramp is a tilted surface',
      text: 'An inclined plane is a flat surface that is sloped. Another word for it is a ramp. You slide a load up the slope instead of lifting it straight up.',
      art: heroArt,
      caption: 'Instead of straight up, slide along the slope.',
    },
    {
      id: 'how',
      badge: 'How it works',
      title: 'Easier, but longer',
      text: 'A gentle ramp makes lifting easier because you push with less force. But you push the load along a longer path. A steep ramp is shorter, and it takes more force.',
      art: howArt,
      caption: 'Gentle ramp: less force, more distance.',
    },
    {
      id: 'example',
      badge: 'Real-life example',
      title: 'Ramp at the moving truck',
      text: 'Moving trucks carry a ramp. Workers roll heavy boxes up the ramp and into the truck. Skate park ramps and wheelchair ramps are inclined planes too.',
      art: exampleArt,
      caption: 'Ramps make heavy loads easier to move up.',
    },
  ],
  quiz: [
    {
      question: 'What is another name for an inclined plane?',
      options: ['A ramp', 'A pulley', 'A lever'],
      answer: 0,
      explain: 'An inclined plane is a sloped surface. We call it a ramp.',
    },
    {
      question: 'What does a ramp change about lifting a heavy box?',
      options: ['The box weighs nothing', 'You push with less force', 'You do no work at all'],
      answer: 1,
      explain: 'A ramp lets you use less force. You still push the box, just over a longer path.',
    },
    {
      question: 'A gentle ramp is longer than a steep ramp. How much force does it need?',
      options: ['More force', 'The same force', 'Less force'],
      answer: 2,
      explain: 'A gentler slope needs less force, but you move the load a longer distance.',
    },
  ],
};
