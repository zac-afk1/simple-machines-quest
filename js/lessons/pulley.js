// Lesson: Pulley. Owns the lesson text, quiz, and SVG art for the pulley.

const heroArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A rope runs over a pulley wheel. A crate rises on the left while a hand pulls the rope down on the right.">
  <circle cx="278" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="54" cy="34" rx="28" ry="10"/><ellipse cx="82" cy="30" rx="19" ry="8"/></g>
  <path d="M0 166 Q80 154 160 166 T320 162 V200 H0Z" fill="#C7ECA9"/>
  <path d="M0 182 Q100 172 200 183 T320 178 V200 H0Z" fill="#93D57D"/>
  <rect x="96" y="20" width="128" height="12" rx="6" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M160 32v18" stroke="#1E2B4F" stroke-width="5" stroke-linecap="round"/>
  <circle cx="160" cy="68" r="23" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="8"/>
  <circle cx="160" cy="68" r="7" fill="#FFD447" stroke="#1E2B4F" stroke-width="3.5"/>
  <path d="M144 73V120M176 73V156" stroke="#7A5A3A" stroke-width="5" stroke-linecap="round"/>
  <path d="M138 122v20M150 122v20" stroke="#2F8BEF" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <rect x="120" y="134" width="48" height="42" rx="8" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M120 148h48M144 134v14" stroke="#1E2B4F" stroke-width="3.5" opacity=".5"/>
  <path d="M120 142C104 136 96 146 104 158" stroke="#7A5A3A" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="244" cy="162" r="19" fill="#FFB27A" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M236 166Q244 174 252 166" stroke="#1E2B4F" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="238" cy="159" r="2.8" fill="#1E2B4F"/><circle cx="250" cy="159" r="2.8" fill="#1E2B4F"/>
  <path d="M244 143v-6" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
  <path d="M216 100v46m0 0-8-9m8 9 8-9" stroke="#FF7A59" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M104 128v-24m0 0-8 9m8-9 8 9" stroke="#2F8BEF" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="160" y="66" text-anchor="middle" dy="-1" style="font-size:9px;fill:#fff;stroke:#1C63C9;stroke-width:3px">PULLEY</text>
  <text class="art-label" x="68" y="150" text-anchor="middle">pull down</text>
  <text class="art-label" x="86" y="88" text-anchor="middle" style="fill:#1C63C9">load goes up</text>
</svg>`;

const howArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="Two pulley diagrams. A fixed pulley changes the direction of a pull. A movable pulley cuts the effort in half.">
  <rect x="8" y="10" width="148" height="180" rx="20" fill="#FFFFFF" opacity=".82"/>
  <rect x="164" y="10" width="148" height="180" rx="20" fill="#FFFFFF" opacity=".82"/>
  <!-- fixed pulley -->
  <rect x="44" y="26" width="76" height="9" rx="4.5" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="3"/>
  <path d="M82 35v9" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round"/>
  <circle cx="82" cy="55" r="12" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <circle cx="82" cy="55" r="3.5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2"/>
  <path d="M72 58v34M92 58v44" stroke="#7A5A3A" stroke-width="3.5" stroke-linecap="round"/>
  <rect x="58" y="92" width="28" height="24" rx="5" fill="#FFB04A" stroke="#1E2B4F" stroke-width="3.5"/>
  <path d="M58 94C46 90 42 98 48 106" stroke="#7A5A3A" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M124 92v30m0 0-6-7m6 7 6-7" stroke="#FF7A59" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M56 126v-14m0 0-5 6m5-6 5 6" stroke="#2F8BEF" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="82" y="150" text-anchor="middle">Fixed pulley</text>
  <text class="art-label" x="82" y="169" text-anchor="middle" style="font-size:10px;fill:#55617F;letter-spacing:0">changes direction</text>
  <text class="art-label" x="82" y="183" text-anchor="middle" style="font-size:10px;fill:#55617F;letter-spacing:0">same push</text>
  <!-- movable pulley -->
  <rect x="182" y="26" width="112" height="9" rx="4.5" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="3"/>
  <path d="M236 35v22" stroke="#7A5A3A" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M214 44v34a16 16 0 0 0 28 8" stroke="#7A5A3A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <circle cx="227" cy="82" r="14" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <circle cx="227" cy="82" r="4" fill="#FFD447" stroke="#1E2B4F" stroke-width="2"/>
  <path d="M247 96V48" stroke="#7A5A3A" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M213 100h28v24h-28z" fill="#FFB04A" stroke="#1E2B4F" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M213 109h28" stroke="#1E2B4F" stroke-width="3" opacity=".5"/>
  <path d="M286 130v-34m0 0-6 7m6-7 6 7" stroke="#FF7A59" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="238" y="150" text-anchor="middle">Movable pulley</text>
  <text class="art-label" x="238" y="169" text-anchor="middle" style="font-size:10px;fill:#55617F;letter-spacing:0">half the force!</text>
  <text class="art-label" x="238" y="183" text-anchor="middle" style="font-size:10px;fill:#55617F;letter-spacing:0">pull twice as far</text>
</svg>`;

const exampleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="At a flagpole, a child pulls a rope down and the flag rises up.">
  <circle cx="272" cy="34" r="19" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="54" cy="36" rx="28" ry="10"/><ellipse cx="82" cy="32" rx="19" ry="8"/></g>
  <path d="M0 166 Q80 154 160 166 T320 162 V200 H0Z" fill="#C7ECA9"/>
  <path d="M0 182 Q100 172 200 183 T320 178 V200 H0Z" fill="#93D57D"/>
  <path d="M148 166V46" stroke="#B9C4D6" stroke-width="10" stroke-linecap="round"/>
  <path d="M148 166V46" stroke="#E8EDF5" stroke-width="4" stroke-linecap="round"/>
  <circle cx="172" cy="42" r="9" fill="#2F8BEF" stroke="#1E2B4F" stroke-width="3"/>
  <path d="M158 42h26" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round"/>
  <path d="M158 44v54" stroke="#7A5A3A" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M186 44v76" stroke="#7A5A3A" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M160 54 C178 46 190 60 208 52 C222 46 232 54 238 58 L238 86 C228 80 218 77 208 82 C190 91 178 78 160 86Z" fill="#FF7A59" stroke="#1E2B4F" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M190 60l3 16M214 55l3 17" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".85"/>
  <circle cx="158" cy="91" r="4" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
  <circle cx="96" cy="132" r="20" fill="#FFB27A" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M76 124 74 104 92 116ZM116 124 118 104 100 116Z" fill="#FFB27A" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="89" cy="132" r="3.2" fill="#1E2B4F"/><circle cx="104" cy="132" r="3.2" fill="#1E2B4F"/>
  <path d="M90 141Q97 146 104 140" stroke="#1E2B4F" stroke-width="3" fill="none" stroke-linecap="round"/>
  <rect x="76" y="152" width="40" height="34" rx="12" fill="#2ECFA8" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M114 158 172 126" stroke="#FFB27A" stroke-width="8" stroke-linecap="round"/>
  <path d="M112 145l-14 8" stroke="#FFB27A" stroke-width="8" stroke-linecap="round"/>
  <path d="M198 150v-28m0 0-8 9m8-9 8 9" stroke="#2F8BEF" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="196" y="136" text-anchor="middle" style="fill:#1C63C9">up!</text>
  <text class="art-label" x="172" y="30" text-anchor="middle">pulley</text>
  <text class="art-label" x="100" y="196" text-anchor="middle">pull down</text>
</svg>`;

export default {
  id: 'pulley',
  order: 2,
  name: 'Pulley',
  nickname: 'The Sky Hook',
  color: '#2F8BEF',
  soft: '#DCECFF',
  heroLine: 'A pulley is a wheel with a rope that helps you lift things.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'A pulley is a wheel with a rope',
      text: 'The rope loops over a wheel called a pulley. When you pull one end of the rope, the other end moves the load.',
      art: heroArt,
      caption: 'Pull down on the rope, and the load goes up.',
    },
    {
      id: 'how',
      badge: 'How it works',
      title: 'Pulleys change how you pull',
      text: 'A fixed pulley changes the direction of your pull. A movable pulley moves with the load and cuts the effort in half. Then you pull the rope twice as far.',
      art: howArt,
      caption: 'Fixed pulley: same push. Movable pulley: half the push.',
    },
    {
      id: 'example',
      badge: 'Real-life example',
      title: 'Flagpole at the park',
      text: 'A flagpole uses a pulley at the top. You pull the rope down, and the flag climbs up the pole to the sky.',
      art: exampleArt,
      caption: 'Pull down, flag up!',
    },
  ],
  quiz: [
    {
      question: 'How do you make the flag go up a flagpole?',
      options: ['Pull the rope down', 'Pull the rope up', 'Push the pole'],
      answer: 0,
      explain: 'The pulley lets you pull down so the flag goes up.',
    },
    {
      question: 'What does one fixed pulley change?',
      options: ['The weight of the load', 'The direction of the pull', 'The color of the rope'],
      answer: 1,
      explain: 'A fixed pulley changes direction. It does not cut the force.',
    },
    {
      question: 'How much effort does a movable pulley take to lift a load?',
      options: ['Twice as much', 'The same amount', 'Half as much'],
      answer: 2,
      explain: 'A movable pulley cuts the effort in half. You pull the rope twice as far.',
    },
  ],
};
