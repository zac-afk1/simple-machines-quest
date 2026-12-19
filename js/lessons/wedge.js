// Lesson: Wedge. Owns the lesson text, quiz, and SVG art for the wedge.

const heroArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A wedge pushes down into a log. Arrows show the log splitting apart to the sides.">
  <circle cx="276" cy="32" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="32" rx="26" ry="10"/><ellipse cx="78" cy="28" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <!-- log -->
  <rect x="42" y="124" width="236" height="46" rx="23" fill="#C98A54" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M64 130 C82 128 82 164 64 164M64 139 C72 138 72 155 64 155" stroke="#8E5A2B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M92 168h116" stroke="#8E5A2B" stroke-width="4" stroke-linecap="round" opacity=".5"/>
  <!-- split crack -->
  <path d="M160 150 154 157 162 163 156 170" stroke="#5B3718" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M104 142 80 142m0 0 9-7m-9 7 9 7" stroke="#E7528E" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M216 142h24m0 0-9-7m9 7-9 7" stroke="#E7528E" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- wedge -->
  <path d="M134 58H186L162 142 158 142Z" fill="#C8D3E6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M146 66 144 94" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  <circle cx="180" cy="22" r="20" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M180 8v26m0 0-7-8m7 8 7-8" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="160" y="94" text-anchor="middle">wedge</text>
  <text class="art-label" x="40" y="118" text-anchor="middle">push down</text>
  <text class="art-label" x="160" y="192" text-anchor="middle">the log splits apart!</text>
</svg>`;

const howArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A large wedge diagram. The top is thick and the bottom is pointed. Pushing down makes the sides push apart.">
  <rect x="10" y="10" width="300" height="180" rx="22" fill="#FFFFFF" opacity=".78"/>
  <path d="M98 54H222L165 144H155Z" fill="#FFD3E4" stroke="#E7528E" stroke-width="6" stroke-linejoin="round"/>
  <path d="M160 56V142" stroke="#1E2B4F" stroke-width="3.5" stroke-dasharray="3 7" stroke-linecap="round" opacity=".4"/>
  <path d="M160 62v56" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".75"/>
  <!-- push down -->
  <path d="M160 22v24m0 0-8-9m8 9 8-9" stroke="#FF7A59" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="196" y="32" text-anchor="start">push down</text>
  <!-- sides -->
  <path d="M92 104H56m0 0 9-7m-9 7 9 7" stroke="#2F8BEF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M228 104h36m0 0-9-7m9 7-9 7" stroke="#2F8BEF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M252 58 224 62" stroke="#1E2B4F" stroke-width="2" opacity=".4"/>
  <text class="art-label" x="234" y="52" text-anchor="start">thick end</text>
  <path d="M80 144 150 140" stroke="#1E2B4F" stroke-width="2" opacity=".4"/>
  <text class="art-label" x="58" y="152" text-anchor="start">pointed tip</text>
  <text class="art-label" x="160" y="177" text-anchor="middle">two slopes push things apart</text>
</svg>`;

const exampleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="At a camp, an axe splits a log on a chopping block.">
  <circle cx="272" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="28" ry="10"/><ellipse cx="80" cy="30" rx="19" ry="8"/></g>
  <path d="M0 166 Q80 154 160 166 T320 162 V200 H0Z" fill="#9FD98A"/>
  <path d="M0 180H320V200H0Z" fill="#7BC56B"/>
  <!-- tent -->
  <path d="M14 142 50 86 88 142Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <path d="M38 142 50 110 62 142Z" fill="#C98700"/>
  <path d="M50 86V68" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round"/>
  <path d="M50 68l16 5-16 5z" fill="#FF7A59"/>
  <!-- chopping block -->
  <rect x="134" y="142" width="92" height="26" rx="10" fill="#A66A34" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M154 168v10M206 168v10" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
  <!-- log -->
  <rect x="130" y="106" width="100" height="38" rx="17" fill="#C98A54" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M150 112 C164 110 164 140 150 140M150 120 C156 119 156 131 150 131" stroke="#8E5A2B" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  <path d="M180 108 176 124 182 134 178 144" stroke="#5B3718" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- axe -->
  <path d="M182 104 246 28" stroke="#8A5A2B" stroke-width="11" stroke-linecap="round"/>
  <path d="M184 104 242 34" stroke="#C9935E" stroke-width="4" stroke-linecap="round"/>
  <path d="M160 84 194 88 188 112 176 110Z" fill="#C8D3E6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M168 91 178 93" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <!-- split piece -->
  <g transform="rotate(-18 254 142)">
    <rect x="238" y="130" width="42" height="22" rx="9" fill="#C98A54" stroke="#1E2B4F" stroke-width="4"/>
  </g>
  <path d="M256 108l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFD447"/>
  <text class="art-label" x="180" y="192" text-anchor="middle">axe = wedge</text>
</svg>`;

export default {
  id: 'wedge',
  order: 5,
  name: 'Wedge',
  nickname: 'The Splitting Star',
  color: '#E7528E',
  soft: '#FFE0ED',
  heroLine: 'A wedge is a strong piece that is thick at one end and pointed at the other. It pushes things apart.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'A wedge is thick at one end and pointed at the other',
      text: 'A wedge is really two inclined planes joined back to back. When you push the thick end, the pointed end pushes into things and splits them apart.',
      art: heroArt,
      caption: 'Push a wedge down, and it pushes things apart.',
    },
    {
      id: 'how',
      badge: 'How it works',
      title: 'A pushing pair of slopes',
      text: 'A wedge turns one downward push into two pushes out to the sides. A long, thin wedge splits things more easily than a short, fat one.',
      art: howArt,
      caption: 'Downward push becomes a sideways split.',
    },
    {
      id: 'example',
      badge: 'Real-life example',
      title: 'Axe at the campfire',
      text: 'An axe is a wedge. When you swing it down onto a log, the blade pushes the wood apart. A doorstop, a zipper, and even your front teeth are wedges too.',
      art: exampleArt,
      caption: 'Axe, doorstop, zipper: wedges at work.',
    },
  ],
  quiz: [
    {
      question: 'What shape is a wedge?',
      options: ['Round like a wheel', 'Thick at one end and pointed at the other', 'Flat all the way across'],
      answer: 1,
      explain: 'A wedge is thick at one end and narrows to a point at the other.',
    },
    {
      question: 'When you push down on a wedge, which way does the force push?',
      options: ['Only straight down', 'Up into the sky', 'Out to the sides'],
      answer: 2,
      explain: 'A wedge splits things by pushing out to the sides.',
    },
    {
      question: 'Which one of these is a wedge?',
      options: ['A doorstop', 'A flagpole pulley', 'A seesaw'],
      answer: 0,
      explain: 'A doorstop is shaped like a wedge. It slides under a door and holds it still.',
    },
  ],
};
