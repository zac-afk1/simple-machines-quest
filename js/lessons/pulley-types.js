// Lesson: Pulley types. Owns the lesson text, quiz, and SVG art for the second pulley lesson.

const typesArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="Three pulleys: fixed, movable, and block and tackle.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <rect x="20" y="30" width="80" height="120" rx="14" fill="#FFFFFF" opacity=".75"/>
  <rect x="120" y="30" width="80" height="120" rx="14" fill="#FFFFFF" opacity=".75"/>
  <rect x="220" y="30" width="80" height="120" rx="14" fill="#FFFFFF" opacity=".75"/>
  <text class="art-label" x="60" y="46" text-anchor="middle" style="font-size:9px">fixed</text>
  <text class="art-label" x="160" y="46" text-anchor="middle" style="font-size:9px">movable</text>
  <text class="art-label" x="260" y="46" text-anchor="middle" style="font-size:9px">block & tackle</text>
  <circle cx="60" cy="70" r="12" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <circle cx="60" cy="70" r="4" fill="#FFD447" stroke="#1E2B4F" stroke-width="2"/>
  <circle cx="160" cy="90" r="12" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <circle cx="160" cy="90" r="4" fill="#FFD447" stroke="#1E2B4F" stroke-width="2"/>
  <circle cx="245" cy="60" r="10" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <circle cx="275" cy="60" r="10" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <circle cx="245" cy="95" r="10" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <circle cx="275" cy="95" r="10" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <text class="art-label" x="160" y="190" text-anchor="middle">three kinds of pulleys</text>
</svg>`;

const fixedArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A fixed pulley on a beam. Pulling down lifts the load up.">
  <circle cx="270" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <rect x="40" y="30" width="240" height="12" rx="6" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M160 42v14" stroke="#1E2B4F" stroke-width="5" stroke-linecap="round"/>
  <circle cx="160" cy="70" r="16" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="7"/>
  <circle cx="160" cy="70" r="5" fill="#FFD447" stroke="#1E2B4F" stroke-width="3"/>
  <path d="M148 80v40M172 80v60" stroke="#7A5A3A" stroke-width="5" stroke-linecap="round"/>
  <rect x="126" y="122" width="44" height="34" rx="7" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M196 140v-40m0 0-8 9m8-9 8 9" stroke="#FF7A59" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="160" y="95" text-anchor="middle">fixed</text>
  <text class="art-label" x="160" y="190" text-anchor="middle">fixed: same force, new direction</text>
</svg>`;

const movableArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A movable pulley moves with the load and cuts the force in half.">
  <circle cx="270" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <rect x="40" y="30" width="240" height="12" rx="6" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M120 42v28M200 42v28" stroke="#7A5A3A" stroke-width="4" stroke-linecap="round"/>
  <circle cx="160" cy="90" r="16" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="7"/>
  <circle cx="160" cy="90" r="5" fill="#FFD447" stroke="#1E2B4F" stroke-width="3"/>
  <rect x="138" y="110" width="44" height="34" rx="7" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M230 120v-40m0 0-8 9m8-9 8 9" stroke="#FF7A59" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="160" y="70" text-anchor="middle">movable</text>
  <text class="art-label" x="160" y="190" text-anchor="middle">movable: half the force, twice the rope</text>
</svg>`;

const blockArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A block and tackle with many wheels lifts a heavy crate with a small pull.">
  <circle cx="270" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <rect x="60" y="26" width="200" height="12" rx="6" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="4"/>
  <circle cx="100" cy="52" r="12" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="6"/>
  <circle cx="160" cy="52" r="12" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="6"/>
  <circle cx="220" cy="52" r="12" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="6"/>
  <circle cx="130" cy="96" r="12" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="6"/>
  <circle cx="190" cy="96" r="12" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="6"/>
  <rect x="120" y="120" width="80" height="36" rx="8" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M250 130v-50m0 0-8 9m8-9 8 9" stroke="#FF7A59" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="160" y="180" text-anchor="middle">block and tackle: many wheels</text>
</svg>`;

const exampleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A crane uses a block and tackle to lift a heavy beam.">
  <circle cx="270" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <rect x="220" y="40" width="16" height="128" rx="6" fill="#8A5A2B" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M200 40 256 40" stroke="#8A5A2B" stroke-width="10" stroke-linecap="round"/>
  <circle cx="208" cy="56" r="10" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <circle cx="232" cy="56" r="10" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <circle cx="220" cy="80" r="10" fill="#FFFFFF" stroke="#2F8BEF" stroke-width="5"/>
  <rect x="196" y="100" width="52" height="28" rx="6" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M100 140 196 114" stroke="#7A5A3A" stroke-width="5" stroke-linecap="round"/>
  <circle cx="90" cy="100" r="18" fill="#FFB27A" stroke="#1E2B4F" stroke-width="3.5"/>
  <text class="art-label" x="160" y="190" text-anchor="middle">crane: block and tackle</text>
</svg>`;

export default {
  id: 'pulley-types',
  machineId: 'pulley',
  order: 8,
  name: 'Pulley Types',
  nickname: 'The Sky Hook Plus',
  color: '#2F8BEF',
  soft: '#DCECFF',
  heroLine: 'Pulleys come in fixed, movable, and block and tackle. Each one changes the effort in a new way.',
  slides: [
    {
      id: 'types',
      badge: 'Meet the machine',
      title: 'Three kinds of pulleys',
      text: 'A pulley can be fixed, movable, or a block and tackle. Each one changes how hard you must pull and how far the rope moves.',
      art: typesArt,
      caption: 'Fixed, movable, and block and tackle.',
    },
    {
      id: 'fixed',
      badge: 'Fixed pulley',
      title: 'Fixed pulley changes direction',
      text: 'A fixed pulley stays put. It does not cut the force. It just lets you pull down to lift up.',
      art: fixedArt,
      caption: 'Fixed: same force, new direction.',
    },
    {
      id: 'movable',
      badge: 'Movable pulley',
      title: 'Movable pulley cuts force in half',
      text: 'A movable pulley moves with the load. It cuts the force in half. You pull the rope twice as far.',
      art: movableArt,
      caption: 'Movable: half the force, twice the rope.',
    },
    {
      id: 'block',
      badge: 'Block and tackle',
      title: 'Block and tackle uses many wheels',
      text: 'A block and tackle has several wheels. It cuts the force even more. You pull the rope a long way.',
      art: blockArt,
      caption: 'Block and tackle: many wheels.',
    },
    {
      id: 'example',
      badge: 'Real life',
      title: 'Cranes and flagpoles',
      text: 'A crane uses a block and tackle to lift heavy beams. A flagpole uses one fixed pulley.',
      art: exampleArt,
      caption: 'Cranes and flagpoles use pulleys.',
    },
  ],
  quiz: [
    {
      question: 'Which pulley changes the direction of your pull but not the force?',
      options: ['Fixed pulley', 'Movable pulley', 'Block and tackle'],
      answer: 0,
      explain: 'A fixed pulley changes direction only.',
    },
    {
      question: 'Which pulley cuts the force in half?',
      options: ['Fixed pulley', 'Movable pulley', 'Block and tackle'],
      answer: 1,
      explain: 'A movable pulley cuts the force in half.',
    },
    {
      question: 'A movable pulley makes you pull the rope how far?',
      options: ['Half as far', 'The same distance', 'Twice as far'],
      answer: 2,
      explain: 'You pull twice as far to lift the load.',
    },
    {
      question: 'What is a block and tackle?',
      options: ['One wheel', 'A rope with no wheel', 'Several pulleys together'],
      answer: 2,
      explain: 'A block and tackle uses several wheels.',
    },
    {
      question: 'Which pulley gives the biggest force cut?',
      options: ['Fixed pulley', 'Movable pulley', 'Block and tackle'],
      answer: 2,
      explain: 'More wheels cut the force more.',
    },
  ],
};
