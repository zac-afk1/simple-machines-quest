// Lesson: Wheel and gears. Owns the lesson text, quiz, and SVG art for the second wheel lesson.

const meetArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A big wheel turns a small axle, and two gears with teeth mesh together.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <circle cx="90" cy="100" r="52" fill="none" stroke="#12B394" stroke-width="10"/>
  <circle cx="90" cy="100" r="14" fill="#12B394" stroke="#1E2B4F" stroke-width="4"/>
  <circle cx="210" cy="100" r="28" fill="none" stroke="#12B394" stroke-width="8"/>
  <circle cx="210" cy="100" r="10" fill="#12B394" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M142 100H182" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
  <text class="art-label" x="90" y="170" text-anchor="middle">big wheel</text>
  <text class="art-label" x="210" y="146" text-anchor="middle">small axle</text>
  <text class="art-label" x="260" y="100" text-anchor="middle" style="font-size:9px">gear</text>
</svg>`;

const bigArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A big wheel turns slowly with more force. A small wheel turns fast with less force.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <circle cx="80" cy="100" r="58" fill="none" stroke="#12B394" stroke-width="10"/>
  <circle cx="80" cy="100" r="14" fill="#12B394" stroke="#1E2B4F" stroke-width="4"/>
  <circle cx="240" cy="100" r="30" fill="none" stroke="#12B394" stroke-width="8"/>
  <circle cx="240" cy="100" r="10" fill="#12B394" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M80 42a58 58 0 0 1 40 18M240 70a30 30 0 0 1 20 12" stroke="#FF7A59" stroke-width="5" fill="none" stroke-linecap="round"/>
  <text class="art-label" x="80" y="178" text-anchor="middle" style="font-size:9px">slow, strong</text>
  <text class="art-label" x="240" y="146" text-anchor="middle" style="font-size:9px">fast, light</text>
</svg>`;

const gearArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="Two gears mesh. The big gear turns the small gear faster.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <circle cx="95" cy="100" r="50" fill="none" stroke="#12B394" stroke-width="8"/>
  <circle cx="95" cy="100" r="12" fill="#12B394" stroke="#1E2B4F" stroke-width="4"/>
  <circle cx="225" cy="100" r="30" fill="none" stroke="#12B394" stroke-width="8"/>
  <circle cx="225" cy="100" r="10" fill="#12B394" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M145 100H195" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
  <path d="M60 60 70 70M130 60 120 70M60 140 70 130M130 140 120 130" stroke="#0A7A64" stroke-width="4" stroke-linecap="round"/>
  <text class="art-label" x="95" y="172" text-anchor="middle" style="font-size:9px">big gear</text>
  <text class="art-label" x="225" y="142" text-anchor="middle" style="font-size:9px">small gear</text>
</svg>`;

const exampleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A bicycle uses a big gear and a small gear to turn the back wheel.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <circle cx="80" cy="130" r="34" fill="none" stroke="#1E2B4F" stroke-width="6"/>
  <circle cx="220" cy="130" r="34" fill="none" stroke="#1E2B4F" stroke-width="6"/>
  <path d="M80 130 150 130 130 90 80 130" stroke="#FF7A59" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="130" cy="90" r="16" fill="none" stroke="#12B394" stroke-width="5"/>
  <circle cx="130" cy="90" r="5" fill="#12B394"/>
  <circle cx="150" cy="130" r="8" fill="none" stroke="#12B394" stroke-width="4"/>
  <path d="M130 90 150 130" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round"/>
  <text class="art-label" x="160" y="190" text-anchor="middle">bicycle gears</text>
</svg>`;

const tipArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A can opener uses a small gear to turn a big gear.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <rect x="60" y="90" width="200" height="50" rx="12" fill="#B8C3D8" stroke="#1E2B4F" stroke-width="4"/>
  <circle cx="110" cy="115" r="22" fill="#FFFFFF" stroke="#12B394" stroke-width="7"/>
  <circle cx="110" cy="115" r="7" fill="#12B394"/>
  <circle cx="210" cy="115" r="34" fill="#FFFFFF" stroke="#12B394" stroke-width="7"/>
  <circle cx="210" cy="115" r="10" fill="#12B394"/>
  <path d="M132 115H176" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
  <text class="art-label" x="160" y="190" text-anchor="middle">bigger wheel = more force, slower</text>
</svg>`;

export default {
  id: 'wheel-gears',
  machineId: 'wheel-axle',
  order: 9,
  name: 'Wheel and Gears',
  nickname: 'The Gear Turn',
  color: '#12B394',
  soft: '#D3F6EE',
  heroLine: 'A big wheel turns slowly with more force. Gears are wheels with teeth that change speed.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'Wheels and gears',
      text: 'A wheel and axle can be big or small. A gear is a wheel with teeth. Gears let one wheel turn another.',
      art: meetArt,
      caption: 'Big wheel, small axle, and gears.',
    },
    {
      id: 'big',
      badge: 'How it works',
      title: 'Big wheel, more force',
      text: 'A big wheel turning a small axle gives more force. The big wheel turns slower, but it pushes harder.',
      art: bigArt,
      caption: 'Slow and strong, or fast and light.',
    },
    {
      id: 'gears',
      badge: 'Gears',
      title: 'Gears change speed',
      text: 'When a big gear turns a small gear, the small gear spins faster. When a small gear turns a big gear, the big gear pushes harder.',
      art: gearArt,
      caption: 'Big gear to small gear: faster.',
    },
    {
      id: 'example',
      badge: 'Real life',
      title: 'Bicycle gears',
      text: 'A bicycle uses a big gear and a small gear. The chain links them. You can change gears to climb a hill or go fast.',
      art: exampleArt,
      caption: 'Bicycle gears help you ride.',
    },
    {
      id: 'tip',
      badge: 'Tip',
      title: 'Size changes speed and force',
      text: 'Bigger wheel or gear means more force and less speed. Smaller means more speed and less force.',
      art: tipArt,
      caption: 'Size changes speed and force.',
    },
  ],
  quiz: [
    {
      question: 'What is a gear?',
      options: ['A wheel with teeth', 'A rope on a wheel', 'A flat board'],
      answer: 0,
      explain: 'A gear is a wheel with teeth that mesh with another gear.',
    },
    {
      question: 'A big wheel turns a small axle. What happens?',
      options: ['More force, slower turn', 'Less force, faster turn', 'No change at all'],
      answer: 0,
      explain: 'A big wheel gives more force but turns slower.',
    },
    {
      question: 'A big gear turns a small gear. What happens to the small gear?',
      options: ['It turns slower', 'It turns faster', 'It stops'],
      answer: 1,
      explain: 'The small gear spins faster.',
    },
    {
      question: 'Which is easier to push up a hill: a big gear or a small gear?',
      options: ['Big gear', 'Small gear', 'Neither'],
      answer: 0,
      explain: 'A big gear gives more force, so climbing is easier.',
    },
    {
      question: 'What does a smaller wheel give you?',
      options: ['More force', 'More speed', 'More weight'],
      answer: 1,
      explain: 'A smaller wheel turns faster but with less force.',
    },
  ],
};
