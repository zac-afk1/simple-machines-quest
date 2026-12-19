// Lesson: Wedge cut and hold. Owns the lesson text, quiz, and SVG art for the second wedge lesson.

const meetArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A wedge that cuts on the left and a wedge that holds on the right.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M60 100 110 160H60Z" fill="#E7528E" fill-opacity=".35" stroke="#E7528E" stroke-width="5" stroke-linejoin="round"/>
  <path d="M210 100 260 160 210 160Z" fill="#2F8BEF" fill-opacity=".35" stroke="#2F8BEF" stroke-width="5" stroke-linejoin="round"/>
  <text class="art-label" x="85" y="80" text-anchor="middle" style="font-size:9px">cut</text>
  <text class="art-label" x="235" y="80" text-anchor="middle" style="font-size:9px">hold</text>
</svg>`;

const cutArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="An axe and a knife cut and split.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M60 100 120 40 120 160 60 100Z" fill="#C8D3E6" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M120 40 120 160" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round" opacity=".4"/>
  <rect x="150" y="80" width="120" height="16" rx="8" fill="#B8C3D8" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M150 88 270 88" stroke="#E7528E" stroke-width="3" stroke-dasharray="6 6"/>
  <text class="art-label" x="90" y="178" text-anchor="middle" style="font-size:9px">axe splits wood</text>
  <text class="art-label" x="210" y="68" text-anchor="middle" style="font-size:9px">knife cuts food</text>
</svg>`;

const holdArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A doorstop and a nail hold things in place.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M60 120 120 160H60Z" fill="#2F8BEF" fill-opacity=".35" stroke="#2F8BEF" stroke-width="5" stroke-linejoin="round"/>
  <rect x="150" y="80" width="120" height="30" rx="8" fill="#E9BC85" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M170 80V110M200 80V110M230 80V110M260 80V110" stroke="#7C5CE6" stroke-width="4" stroke-linecap="round"/>
  <path d="M160 120 270 120" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
  <text class="art-label" x="90" y="178" text-anchor="middle" style="font-size:9px">doorstop holds door</text>
  <text class="art-label" x="210" y="68" text-anchor="middle" style="font-size:9px">nail holds boards</text>
</svg>`;

const zipperArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A zipper uses small wedges to hold two sides together.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M80 60 80 160M240 60 240 160" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
  <path d="M80 70 240 70M80 90 240 90M80 110 240 110M80 130 240 130M80 150 240 150" stroke="#B8C3D8" stroke-width="4" stroke-linecap="round"/>
  <path d="M160 50 140 80 180 80Z" fill="#E7528E" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <path d="M160 50 160 160" stroke="#E7528E" stroke-width="4" stroke-linecap="round"/>
  <text class="art-label" x="160" y="188" text-anchor="middle">zipper wedges hold tight</text>
</svg>`;

const tipArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A sharp wedge cuts, a thick wedge holds.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M60 100 120 160H60Z" fill="#E7528E" fill-opacity=".35" stroke="#E7528E" stroke-width="5" stroke-linejoin="round"/>
  <path d="M200 100 260 160H200Z" fill="#E7528E" fill-opacity=".35" stroke="#E7528E" stroke-width="5" stroke-linejoin="round"/>
  <path d="M200 100 260 160" stroke="#1E2B4F" stroke-width="3" stroke-linecap="round" opacity=".4"/>
  <text class="art-label" x="90" y="80" text-anchor="middle" style="font-size:9px">sharp = cuts</text>
  <text class="art-label" x="230" y="80" text-anchor="middle" style="font-size:9px">thick = holds</text>
  <text class="art-label" x="160" y="188" text-anchor="middle">sharp cuts, thick holds</text>
</svg>`;

export default {
  id: 'wedge-hold',
  machineId: 'wedge',
  order: 11,
  name: 'Wedge Hold',
  nickname: 'The Splitting Star Plus',
  color: '#E7528E',
  soft: '#FFE0ED',
  heroLine: 'Wedges can cut and split, or hold things still. The shape decides the job.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'Wedges cut or hold',
      text: 'A wedge is thick at one end and pointed at the other. Some wedges cut and split. Some wedges hold things still.',
      art: meetArt,
      caption: 'Cutting wedges and holding wedges.',
    },
    {
      id: 'cut',
      badge: 'Cut and split',
      title: 'Wedges that cut',
      text: 'An axe and a knife are wedges. They split wood or food apart. A sharp wedge cuts easily.',
      art: cutArt,
      caption: 'Axe and knife cut and split.',
    },
    {
      id: 'hold',
      badge: 'Hold in place',
      title: 'Wedges that hold',
      text: 'A doorstop and a nail are wedges. They slide under or into things and hold them still.',
      art: holdArt,
      caption: 'Doorstop and nail hold.',
    },
    {
      id: 'zipper',
      badge: 'Real life',
      title: 'Zipper teeth are wedges',
      text: 'A zipper has tiny wedges. They slide together and hold the two sides tight.',
      art: zipperArt,
      caption: 'Zipper teeth hold tight.',
    },
    {
      id: 'tip',
      badge: 'Tip',
      title: 'Sharp cuts, thick holds',
      text: 'A sharp, thin wedge cuts and splits. A thick wedge holds and stays put.',
      art: tipArt,
      caption: 'Sharp cuts, thick holds.',
    },
  ],
  quiz: [
    {
      question: 'What can a wedge do besides cut?',
      options: ['Hold things still', 'Fly in the sky', 'Melt ice'],
      answer: 0,
      explain: 'A wedge can hold things still.',
    },
    {
      question: 'Which tool is a cutting wedge?',
      options: ['An axe', 'A pulley', 'A wheel'],
      answer: 0,
      explain: 'An axe is a cutting wedge.',
    },
    {
      question: 'Which one is a holding wedge?',
      options: ['A doorstop', 'A seesaw', 'A ramp'],
      answer: 0,
      explain: 'A doorstop is a holding wedge.',
    },
    {
      question: 'What are zipper teeth?',
      options: ['Tiny wedges', 'Tiny wheels', 'Tiny ropes'],
      answer: 0,
      explain: 'Zipper teeth are tiny wedges.',
    },
    {
      question: 'A thick wedge is best for what?',
      options: ['Cutting fast', 'Holding still', 'Rolling'],
      answer: 1,
      explain: 'A thick wedge holds and stays put.',
    },
  ],
};
