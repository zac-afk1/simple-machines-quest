// Lesson: Lever classes. Owns the lesson text, quiz, and SVG art for the second lever lesson.

const classesArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="Three levers. A see-saw, a wheelbarrow, and tweezers show the fulcrum in three different spots.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <!-- class 1 see-saw -->
  <path d="M34 118 96 118" stroke="#F2793B" stroke-width="12" stroke-linecap="round"/>
  <path d="M65 118 65 152" stroke="#FFD447" stroke-width="6" stroke-linecap="round"/>
  <path d="M65 152 53 164 77 164Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="3" stroke-linejoin="round"/>
  <text class="art-label" x="65" y="100" text-anchor="middle" style="font-size:9px">class 1</text>
  <!-- class 2 wheelbarrow -->
  <path d="M120 128 200 128" stroke="#F2793B" stroke-width="12" stroke-linecap="round"/>
  <path d="M132 128 132 156" stroke="#FFD447" stroke-width="6" stroke-linecap="round"/>
  <path d="M132 156 120 168 144 168Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="3" stroke-linejoin="round"/>
  <rect x="156" y="104" width="26" height="24" rx="5" fill="#FF9D6E" stroke="#1E2B4F" stroke-width="3"/>
  <text class="art-label" x="160" y="100" text-anchor="middle" style="font-size:9px">class 2</text>
  <!-- class 3 tweezers -->
  <path d="M232 124 300 124" stroke="#F2793B" stroke-width="12" stroke-linecap="round"/>
  <path d="M258 124 258 150" stroke="#FFD447" stroke-width="6" stroke-linecap="round"/>
  <path d="M258 150 246 162 270 162Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="286" cy="104" r="10" fill="#B8C3D8" stroke="#1E2B4F" stroke-width="3"/>
  <text class="art-label" x="266" y="100" text-anchor="middle" style="font-size:9px">class 3</text>
  <text class="art-label" x="160" y="190" text-anchor="middle">three classes of levers</text>
</svg>`;

const class1Art = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A see-saw with the fulcrum in the middle. Two children sit on opposite ends.">
  <circle cx="270" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M38 122 282 122" stroke="#2F8BFF" stroke-width="13" stroke-linecap="round"/>
  <path d="M135 174 160 140 185 174Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <circle cx="58" cy="92" r="18" fill="#FFB27A" stroke="#1E2B4F" stroke-width="3.5"/>
  <circle cx="262" cy="92" r="18" fill="#FFB27A" stroke="#1E2B4F" stroke-width="3.5"/>
  <text class="art-label" x="160" y="110" text-anchor="middle">fulcrum</text>
  <text class="art-label" x="58" y="62" text-anchor="middle">load</text>
  <text class="art-label" x="262" y="62" text-anchor="middle">push</text>
  <text class="art-label" x="160" y="190" text-anchor="middle">class 1: fulcrum in the middle</text>
</svg>`;

const class2Art = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A wheelbarrow with the load between the wheel and your hands.">
  <circle cx="270" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M44 146 270 126" stroke="#F2793B" stroke-width="13" stroke-linecap="round"/>
  <circle cx="56" cy="160" r="22" fill="#FFFFFF" stroke="#F2793B" stroke-width="7"/>
  <circle cx="56" cy="160" r="6" fill="#FFD447" stroke="#1E2B4F" stroke-width="3"/>
  <rect x="120" y="96" width="46" height="34" rx="7" fill="#FF9D6E" stroke="#1E2B4F" stroke-width="4"/>
  <circle cx="262" cy="96" r="18" fill="#FFB27A" stroke="#1E2B4F" stroke-width="3.5"/>
  <text class="art-label" x="56" y="130" text-anchor="middle">fulcrum</text>
  <text class="art-label" x="143" y="88" text-anchor="middle">load</text>
  <text class="art-label" x="262" y="66" text-anchor="middle">push</text>
  <text class="art-label" x="160" y="190" text-anchor="middle">class 2: load in the middle</text>
</svg>`;

const class3Art = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="Tweezers with your fingers in the middle, between the pivot and the tip.">
  <circle cx="270" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M44 124 276 124" stroke="#F2793B" stroke-width="13" stroke-linecap="round"/>
  <path d="M44 124 44 156" stroke="#FFD447" stroke-width="6" stroke-linecap="round"/>
  <path d="M44 156 32 168 56 168Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="140" cy="90" r="18" fill="#FFB27A" stroke="#1E2B4F" stroke-width="3.5"/>
  <circle cx="260" cy="100" r="16" fill="#B8C3D8" stroke="#1E2B4F" stroke-width="3.5"/>
  <text class="art-label" x="44" y="112" text-anchor="middle">fulcrum</text>
  <text class="art-label" x="140" y="60" text-anchor="middle">push</text>
  <text class="art-label" x="260" y="72" text-anchor="middle">load</text>
  <text class="art-label" x="160" y="190" text-anchor="middle">class 3: push in the middle</text>
</svg>`;

const tipArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A nutcracker and a fishing rod show two more lever classes.">
  <circle cx="270" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <text class="art-label" x="90" y="46" text-anchor="middle">nutcracker</text>
  <path d="M40 120 140 100" stroke="#F2793B" stroke-width="13" stroke-linecap="round"/>
  <path d="M52 120 52 150" stroke="#FFD447" stroke-width="6" stroke-linecap="round"/>
  <path d="M52 150 40 162 64 162Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="132" cy="86" r="14" fill="#B8C3D8" stroke="#1E2B4F" stroke-width="3"/>
  <text class="art-label" x="230" y="46" text-anchor="middle">fishing rod</text>
  <path d="M190 140 290 90" stroke="#F2793B" stroke-width="13" stroke-linecap="round"/>
  <path d="M190 140 190 160" stroke="#FFD447" stroke-width="6" stroke-linecap="round"/>
  <path d="M190 160 178 172 202 172Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="230" cy="70" r="10" fill="#FFB27A" stroke="#1E2B4F" stroke-width="3"/>
  <text class="art-label" x="160" y="190" text-anchor="middle">class 2 and class 3 in daily life</text>
</svg>`;

export default {
  id: 'lever-classes',
  machineId: 'lever',
  order: 7,
  name: 'Lever Classes',
  nickname: 'The Three Tips',
  color: '#F2793B',
  soft: '#FFE5D6',
  heroLine: 'Levers come in three classes. The fulcrum, load, and push can sit in different spots.',
  slides: [
    {
      id: 'classes',
      badge: 'Meet the machine',
      title: 'Levers come in three classes',
      text: 'A lever is a bar on a pivot. The fulcrum, load, and push can sit in different spots. Those spots make three classes.',
      art: classesArt,
      caption: 'The fulcrum, load, and push can move.',
    },
    {
      id: 'class1',
      badge: 'Class 1',
      title: 'Fulcrum in the middle',
      text: 'In a class 1 lever, the fulcrum sits between the load and your push. A see-saw is a class 1 lever.',
      art: class1Art,
      caption: 'See-saw: fulcrum in the middle.',
    },
    {
      id: 'class2',
      badge: 'Class 2',
      title: 'Load in the middle',
      text: 'In a class 2 lever, the load sits between the fulcrum and your push. A wheelbarrow is a class 2 lever.',
      art: class2Art,
      caption: 'Wheelbarrow: load in the middle.',
    },
    {
      id: 'class3',
      badge: 'Class 3',
      title: 'Push in the middle',
      text: 'In a class 3 lever, your push sits between the fulcrum and the load. Tweezers are a class 3 lever.',
      art: class3Art,
      caption: 'Tweezers: push in the middle.',
    },
    {
      id: 'tip',
      badge: 'Real life',
      title: 'Spot the fulcrum',
      text: 'Look for the pivot to name the class. A nutcracker is class 2. A fishing rod is class 3.',
      art: tipArt,
      caption: 'Find the pivot, name the class.',
    },
  ],
  quiz: [
    {
      question: 'What makes the three classes of levers different?',
      options: ['Where the fulcrum sits', 'The color of the bar', 'The weight of the load'],
      answer: 0,
      explain: 'The spot of the fulcrum, load, and push changes the class.',
    },
    {
      question: 'A see-saw is which class of lever?',
      options: ['Class 1', 'Class 2', 'Class 3'],
      answer: 0,
      explain: 'A see-saw has the fulcrum in the middle, so it is class 1.',
    },
    {
      question: 'A wheelbarrow is which class of lever?',
      options: ['Class 1', 'Class 2', 'Class 3'],
      answer: 1,
      explain: 'The load sits between the wheel and your hands, so it is class 2.',
    },
    {
      question: 'Tweezers are which class of lever?',
      options: ['Class 1', 'Class 2', 'Class 3'],
      answer: 2,
      explain: 'Your fingers push in the middle, so tweezers are class 3.',
    },
    {
      question: 'In a class 2 lever, what sits in the middle?',
      options: ['The fulcrum', 'The load', 'Your push'],
      answer: 1,
      explain: 'Class 2 has the load between the fulcrum and your push.',
    },
  ],
};
