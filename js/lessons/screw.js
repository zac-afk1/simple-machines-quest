// Lesson: Screw. Owns the lesson text, quiz, and SVG art for the screw.

const heroArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A big screw turns as its threads grip into a wooden board.">
  <circle cx="274" cy="32" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="32" rx="28" ry="10"/><ellipse cx="80" cy="28" rx="19" ry="8"/></g>
  <path d="M0 172H320V200H0Z" fill="#BFE8A8"/>
  <!-- board -->
  <rect x="46" y="140" width="228" height="36" rx="9" fill="#D9A15F" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M66 151c22-6 40 8 64 2M206 158c16-5 30 4 46-1" stroke="#A66A34" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/>
  <!-- screw shaft -->
  <path d="M146 62H174L168 152H152Z" fill="#FFFFFF" stroke="#7C5CE6" stroke-width="6" stroke-linejoin="round"/>
  <path d="M146 76 174 86M146 94 174 104M146 112 174 122M147 130 173 139" stroke="#7C5CE6" stroke-width="5" stroke-linecap="round"/>
  <!-- screw head -->
  <rect x="130" y="38" width="60" height="24" rx="9" fill="#7C5CE6" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M148 50h24" stroke="#E9E1FF" stroke-width="5" stroke-linecap="round"/>
  <!-- turn arrow -->
  <path d="M104 42 C94 56 100 72 118 76" stroke="#FF7A59" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M118 76l-10-4m10 4-2-10" stroke="#FF7A59" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M216 42c10 14 4 30-14 34" stroke="#FF7A59" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M202 76l10-4m-10 4 2-10" stroke="#FF7A59" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="242" y="34" text-anchor="middle">turn!</text>
  <text class="art-label" x="46" y="112" text-anchor="end" style="font-size:10px">threads grip</text>
  <path d="M50 108 142 100" stroke="#1E2B4F" stroke-width="2.2" stroke-dasharray="3 5" opacity=".5"/>
  <text class="art-label" x="160" y="191" text-anchor="middle">a screw grips wood tight</text>
</svg>`;

const howArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A screw is an inclined plane wrapped around a post. Turning the top makes the threads grip and lift.">
  <rect x="10" y="10" width="300" height="180" rx="22" fill="#FFFFFF" opacity=".78"/>
  <!-- turning arrow -->
  <path d="M106 42 C120 14 204 14 232 40" stroke="#FF7A59" stroke-width="6.5" fill="none" stroke-linecap="round"/>
  <path d="M232 40l-11-3m11 3l-3-11" stroke="#FF7A59" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="246" y="30" text-anchor="middle">turn</text>
  <!-- post with wrapped slope -->
  <rect x="128" y="50" width="64" height="102" rx="14" fill="#EDE6FF" stroke="#7C5CE6" stroke-width="5"/>
  <ellipse cx="160" cy="50" rx="32" ry="10" fill="#D8CCFF" stroke="#7C5CE6" stroke-width="5"/>
  <path d="M128 68 192 88M128 88 192 108M128 108 192 128M128 128 192 148" stroke="#7C5CE6" stroke-width="6" stroke-linecap="round"/>
  <path d="M128 148 C140 156 180 156 192 148" fill="none" stroke="#7C5CE6" stroke-width="5" stroke-linecap="round"/>
  <!-- lift arrow -->
  <path d="M232 124V84m0 0-8 9m8-9 8 9" stroke="#2F8BEF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="252" y="108" text-anchor="middle" style="fill:#1C63C9">grip</text>
  <path d="M100 104 124 96" stroke="#1E2B4F" stroke-width="2.2" opacity=".4"/>
  <text class="art-label" x="72" y="116" text-anchor="middle" style="font-size:9.5px">threads</text>
  <text class="art-label" x="160" y="175" text-anchor="middle">an inclined plane wrapped around a post</text>
</svg>`;

const exampleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A screw holds two wooden boards together. Turning it with a screwdriver makes it grip tight.">
  <circle cx="270" cy="32" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="54" cy="32" rx="27" ry="10"/><ellipse cx="82" cy="28" rx="18" ry="8"/></g>
  <!-- bottom board -->
  <rect x="58" y="120" width="204" height="48" rx="9" fill="#D9A15F" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M76 134c24-6 44 8 70 2M190 154c22-6 36 5 54-2" stroke="#A66A34" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".65"/>
  <!-- top board -->
  <rect x="86" y="82" width="148" height="40" rx="9" fill="#E9BC85" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M102 94c22-6 40 7 64 2M184 110c16-5 28 3 38-1" stroke="#B27A3F" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".65"/>
  <!-- screw -->
  <rect x="146" y="40" width="34" height="17" rx="7" fill="#7C5CE6" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M154 49h18" stroke="#E9E1FF" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M150 57H176L171 158H155Z" fill="#FFFFFF" stroke="#7C5CE6" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M151 70 175 78M151 86 175 94M151 102 175 110M152 118 174 126M153 134 172 141" stroke="#7C5CE6" stroke-width="4" stroke-linecap="round"/>
  <path d="M108 48 C96 62 102 78 120 82" stroke="#FF7A59" stroke-width="5.5" fill="none" stroke-linecap="round"/>
  <path d="M120 82l-9-4m9 4-2-9" stroke="#FF7A59" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M56 78l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM262 70l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFD447"/>
  <text class="art-label" x="160" y="190" text-anchor="middle">holds two boards tight</text>
</svg>`;

export default {
  id: 'screw',
  order: 6,
  name: 'Screw',
  nickname: 'The Spinning Gripper',
  color: '#7C5CE6',
  soft: '#EBE4FF',
  heroLine: 'A screw is an inclined plane wrapped around a post. Turning it makes it grip and move.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'A screw is a wrapped-up ramp',
      text: 'A screw has a ridge that wraps around and around a post. The ridge is called a thread. When you turn the screw, the thread pulls it in a little bit with every turn.',
      art: heroArt,
      caption: 'The threads are a ramp wrapped around a post.',
    },
    {
      id: 'how',
      badge: 'How it works',
      title: 'Turn a lot, move a little',
      text: 'A screw turns turning force into a strong push or pull. A screw with finer threads needs less force to turn, but you must turn it more times.',
      art: howArt,
      caption: 'Turning the top makes the screw grip and move.',
    },
    {
      id: 'example',
      badge: 'Real-life example',
      title: 'Screw in a treehouse',
      text: 'A screw holds two boards together tight. You turn it with a screwdriver, and its threads grip the wood. Jar lids and bottle caps use screw threads too.',
      art: exampleArt,
      caption: 'Screws hold things together tight.',
    },
  ],
  quiz: [
    {
      question: 'A screw is an inclined plane wrapped around what?',
      options: ['A post', 'A wheel', 'A rope'],
      answer: 0,
      explain: 'The thread of a screw is a ramp wrapped around a post.',
    },
    {
      question: 'What do you do to make a screw go into wood?',
      options: ['Push it straight in', 'Turn it', 'Pull it up'],
      answer: 1,
      explain: 'Turning the screw makes the threads grip and pull it into the wood.',
    },
    {
      question: 'A screw has finer threads. What does it need to turn?',
      options: ['More force than a nail', 'No turning at all', 'Less force, but more turns'],
      answer: 2,
      explain: 'Finer threads give more turns for the same push, so you need less force.',
    },
  ],
};
