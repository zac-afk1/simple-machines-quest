// Lesson: Wheel and Axle. Owns the lesson text, quiz, and SVG art for the wheel and axle.

const heroArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A cart with two big wheels and an axle carries a heavy crate. Motion lines show it rolling.">
  <circle cx="272" cy="34" r="19" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="54" cy="34" rx="28" ry="10"/><ellipse cx="82" cy="30" rx="19" ry="8"/></g>
  <path d="M0 170H320V200H0Z" fill="#BFE8A8"/>
  <path d="M0 170H320" stroke="#1E2B4F" stroke-width="4" opacity=".25"/>
  <path d="M32 88h26M22 104h30M34 120h18" stroke="#1E2B4F" stroke-width="5" stroke-linecap="round" opacity=".35"/>
  <rect x="78" y="94" width="176" height="26" rx="9" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4.5"/>
  <rect x="112" y="52" width="96" height="42" rx="9" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4.5"/>
  <path d="M112 66h96M112 80h96M144 52v42M176 52v42" stroke="#B9854B" stroke-width="3" opacity=".65"/>
  <path d="M196 56h20M196 63h14" stroke="#1E2B4F" stroke-width="3" stroke-linecap="round" opacity=".45"/>
  <path d="M108 134H214" stroke="#1E2B4F" stroke-width="8" stroke-linecap="round"/>
  <circle cx="108" cy="140" r="31" fill="#FFFFFF" stroke="#12B394" stroke-width="10"/>
  <circle cx="108" cy="140" r="13" fill="#12B394" stroke="#1E2B4F" stroke-width="3.5"/>
  <path d="M108 112v14M108 154v14M80 140h14M122 140h14" stroke="#0A7A64" stroke-width="4" stroke-linecap="round"/>
  <circle cx="214" cy="140" r="31" fill="#FFFFFF" stroke="#12B394" stroke-width="10"/>
  <circle cx="214" cy="140" r="13" fill="#12B394" stroke="#1E2B4F" stroke-width="3.5"/>
  <path d="M214 112v14M214 154v14M186 140h14M228 140h14" stroke="#0A7A64" stroke-width="4" stroke-linecap="round"/>
  <circle cx="108" cy="140" r="5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
  <circle cx="214" cy="140" r="5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
  <text class="art-label" x="160" y="126" text-anchor="middle">axle</text>
  <text class="art-label" x="248" y="188" text-anchor="middle">wheel</text>
  <text class="art-label" x="148" y="38" text-anchor="middle">roll, don't drag!</text>
</svg>`;

const howArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A sliding crate is hard to push. The same crate on wheels is easy to roll.">
  <rect x="8" y="10" width="148" height="180" rx="20" fill="#FFFFFF" opacity=".82"/>
  <rect x="164" y="10" width="148" height="180" rx="20" fill="#FFFFFF" opacity=".82"/>
  <!-- sliding -->
  <path d="M24 132H140" stroke="#1E2B4F" stroke-width="4" opacity=".3" stroke-linecap="round"/>
  <rect x="52" y="80" width="66" height="52" rx="9" fill="#D9C3A5" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M52 95h66M52 110h66" stroke="#8A765C" stroke-width="3" opacity=".55"/>
  <path d="M66 98l7 5M80 98l-7 5M88 98l6 5M99 98l-6 5" stroke="#1E2B4F" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M88 111Q95 106 102 111" stroke="#1E2B4F" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <path d="M36 112h-12m0 0 6-6m-6 6 6 6" stroke="#EF5B5B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M124 70q8 8 0 16" stroke="#2F8BEF" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <text class="art-label" x="82" y="150" text-anchor="middle">Sliding</text>
  <text class="art-label" x="82" y="169" text-anchor="middle" style="font-size:10px;fill:#C53636;letter-spacing:0">lots of friction</text>
  <text class="art-label" x="82" y="183" text-anchor="middle" style="font-size:10px;fill:#55617F;letter-spacing:0">hard push!</text>
  <!-- rolling -->
  <path d="M180 134H300" stroke="#1E2B4F" stroke-width="4" opacity=".3" stroke-linecap="round"/>
  <rect x="206" y="74" width="62" height="40" rx="8" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M206 87h62M220 74v40" stroke="#B9854B" stroke-width="3" opacity=".6"/>
  <path d="M198 114H276" stroke="#1E2B4F" stroke-width="6" stroke-linecap="round"/>
  <circle cx="214" cy="126" r="15" fill="#FFFFFF" stroke="#12B394" stroke-width="7"/>
  <circle cx="260" cy="126" r="15" fill="#FFFFFF" stroke="#12B394" stroke-width="7"/>
  <circle cx="214" cy="126" r="3.5" fill="#1E2B4F"/><circle cx="260" cy="126" r="3.5" fill="#1E2B4F"/>
  <path d="M188 104h-10m0 0 5-5m-5 5 5 5" stroke="#12B394" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M282 76l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFD447"/>
  <text class="art-label" x="238" y="150" text-anchor="middle">Rolling</text>
  <text class="art-label" x="238" y="169" text-anchor="middle" style="font-size:10px;fill:#0A7A64;letter-spacing:0">wheels cut friction</text>
  <text class="art-label" x="238" y="183" text-anchor="middle" style="font-size:10px;fill:#55617F;letter-spacing:0">easy push!</text>
</svg>`;

const exampleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A bicycle. Its two wheels turn together on axles.">
  <circle cx="274" cy="34" r="19" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".92"><ellipse cx="54" cy="34" rx="28" ry="10"/><ellipse cx="82" cy="30" rx="19" ry="8"/></g>
  <path d="M0 170 Q90 158 170 170 T320 166 V200 H0Z" fill="#BFE8A8"/>
  <path d="M0 185 Q100 176 200 185 T320 181 V200 H0Z" fill="#8FD47C"/>
  <!-- wheels -->
  <circle cx="82" cy="128" r="36" fill="none" stroke="#1E2B4F" stroke-width="8"/>
  <circle cx="82" cy="128" r="27" fill="none" stroke="#B8C3D8" stroke-width="3"/>
  <path d="M82 101v54M55 128h54M63 109l38 38M101 109l-38 38" stroke="#B8C3D8" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="82" cy="128" r="6" fill="#FFD447" stroke="#1E2B4F" stroke-width="3"/>
  <circle cx="238" cy="128" r="36" fill="none" stroke="#1E2B4F" stroke-width="8"/>
  <circle cx="238" cy="128" r="27" fill="none" stroke="#B8C3D8" stroke-width="3"/>
  <path d="M238 101v54M211 128h54M219 109l38 38M257 109l-38 38" stroke="#B8C3D8" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="238" cy="128" r="6" fill="#FFD447" stroke="#1E2B4F" stroke-width="3"/>
  <!-- frame -->
  <path d="M82 128 150 128 132 82 82 128M132 82 214 82 150 128M214 82 238 128M214 82 206 58" stroke="#FF7A59" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M124 76h28" stroke="#1E2B4F" stroke-width="10" stroke-linecap="round"/>
  <path d="M196 56h24" stroke="#1E2B4F" stroke-width="8" stroke-linecap="round"/>
  <circle cx="150" cy="128" r="13" fill="#FFFFFF" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M150 128 170 144M150 128 134 116" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round"/>
  <circle cx="170" cy="144" r="4.5" fill="#FFD447" stroke="#1E2B4F" stroke-width="2.5"/>
  <path d="M238 100a28 28 0 0 1 4 20" stroke="#2ECFA8" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="132" cy="82" r="5" fill="#FF7A59"/>
  <text class="art-label" x="160" y="192" text-anchor="middle">wheels + axles turn together</text>
</svg>`;

export default {
  id: 'wheel-axle',
  order: 3,
  name: 'Wheel and Axle',
  nickname: 'The Rolling Power',
  color: '#12B394',
  soft: '#D3F6EE',
  heroLine: 'A wheel and axle is a round wheel that turns on a bar, so heavy things can roll.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'A wheel turns on an axle',
      text: 'A wheel is a round part that turns. The bar through its center is called an axle. The wheel and axle turn together as one piece.',
      art: heroArt,
      caption: 'The axle is the bar in the middle of the wheel.',
    },
    {
      id: 'how',
      badge: 'How it works',
      title: 'Rolling beats sliding',
      text: 'Wheels roll, so there is much less friction than sliding a heavy box. A big wheel also turns a small axle like a lever, which gives you a bigger boost.',
      art: howArt,
      caption: 'Wheels cut friction. A big wheel adds a boost.',
    },
    {
      id: 'example',
      badge: 'Real-life example',
      title: 'Bicycle on the trail',
      text: 'A bicycle has two wheels and two axles. You push the pedals, the chain turns the axle, and the wheels roll you down the trail.',
      art: exampleArt,
      caption: 'Bicycle: wheels and axles in action.',
    },
  ],
  quiz: [
    {
      question: 'What is the bar through the center of a wheel called?',
      options: ['The axle', 'The fulcrum', 'The pulley'],
      answer: 0,
      explain: 'The axle is the bar that the wheel turns around.',
    },
    {
      question: 'Why is a wagon easier to move than a box without wheels?',
      options: ['It is always lighter', 'Wheels roll instead of slide', 'Gravity stops working'],
      answer: 1,
      explain: 'Rolling has much less friction than sliding, so you need less push.',
    },
    {
      question: 'A big wheel turns a small axle. What does that give you?',
      options: ['More friction', 'Less turning', 'A bigger boost'],
      answer: 2,
      explain: 'A big wheel turning a small axle works like a lever and gives a bigger boost.',
    },
  ],
};
