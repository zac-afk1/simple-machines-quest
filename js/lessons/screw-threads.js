// Lesson: Screw threads. Owns the lesson text, quiz, and SVG art for the second screw lesson.

const meetArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A screw with close threads on the left and wide threads on the right.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M60 60H90L84 150H66Z" fill="#FFFFFF" stroke="#7C5CE6" stroke-width="5" stroke-linejoin="round"/>
  <path d="M60 74 90 80M60 90 90 96M60 106 90 112M61 122 89 128M62 138 88 144" stroke="#7C5CE6" stroke-width="4" stroke-linecap="round"/>
  <path d="M170 60H200L194 150H176Z" fill="#FFFFFF" stroke="#7C5CE6" stroke-width="5" stroke-linejoin="round"/>
  <path d="M170 80 200 95M170 110 200 125M171 140 199 155" stroke="#7C5CE6" stroke-width="4" stroke-linecap="round"/>
  <text class="art-label" x="75" y="50" text-anchor="middle" style="font-size:9px">close threads</text>
  <text class="art-label" x="185" y="50" text-anchor="middle" style="font-size:9px">wide threads</text>
</svg>`;

const pitchArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="Close threads need more turns but less force. Wide threads need fewer turns but more force.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <text class="art-label" x="80" y="50" text-anchor="middle" style="font-size:9px">close: more turns</text>
  <text class="art-label" x="80" y="64" text-anchor="middle" style="font-size:9px">less force</text>
  <text class="art-label" x="240" y="50" text-anchor="middle" style="font-size:9px">wide: fewer turns</text>
  <text class="art-label" x="240" y="64" text-anchor="middle" style="font-size:9px">more force</text>
  <path d="M60 80H100L94 150H66Z" fill="#FFFFFF" stroke="#7C5CE6" stroke-width="5" stroke-linejoin="round"/>
  <path d="M60 92 100 98M60 104 100 110M60 116 100 122M61 128 99 134M62 140 98 146" stroke="#7C5CE6" stroke-width="4" stroke-linecap="round"/>
  <path d="M220 80H260L254 150H226Z" fill="#FFFFFF" stroke="#7C5CE6" stroke-width="5" stroke-linejoin="round"/>
  <path d="M220 100 260 115M220 130 260 145" stroke="#7C5CE6" stroke-width="4" stroke-linecap="round"/>
  <path d="M80 160v-8m0 0-6 6m6-6 6 6" stroke="#2ECFA8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M240 160v-8m0 0-6 6m6-6 6 6" stroke="#EF5B5B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const jackArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A screw jack lifts a car with small turns.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <rect x="120" y="120" width="80" height="40" rx="8" fill="#B8C3D8" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M160 120V80" stroke="#7C5CE6" stroke-width="8" stroke-linecap="round"/>
  <path d="M140 80H180" stroke="#7C5CE6" stroke-width="8" stroke-linecap="round"/>
  <path d="M120 60 200 60" stroke="#FF7A59" stroke-width="8" stroke-linecap="round"/>
  <path d="M120 50 120 70M200 50 200 70" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round"/>
  <rect x="80" y="90" width="50" height="30" rx="6" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4"/>
  <text class="art-label" x="160" y="180" text-anchor="middle" style="font-size:9px">screw jack lifts heavy loads</text>
</svg>`;

const holdArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A jar lid and a bolt use screw threads to hold tight.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <circle cx="90" cy="110" r="40" fill="#E9BC85" stroke="#1E2B4F" stroke-width="4.5"/>
  <circle cx="90" cy="110" r="26" fill="#D9A15F" stroke="#1E2B4F" stroke-width="3.5"/>
  <path d="M64 96 116 96M64 106 116 106M64 116 116 116M64 126 116 126" stroke="#7C5CE6" stroke-width="3" stroke-linecap="round"/>
  <rect x="190" y="80" width="80" height="24" rx="8" fill="#B8C3D8" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M210 80V140M250 80V140" stroke="#7C5CE6" stroke-width="6" stroke-linecap="round"/>
  <path d="M205 90 255 90M205 100 255 100M205 110 255 110M205 120 255 120M205 130 255 130" stroke="#7C5CE6" stroke-width="3" stroke-linecap="round"/>
  <text class="art-label" x="90" y="168" text-anchor="middle" style="font-size:9px">jar lid</text>
  <text class="art-label" x="230" y="168" text-anchor="middle" style="font-size:9px">bolt</text>
</svg>`;

const exampleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A screw jack lifts a car.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <rect x="40" y="130" width="240" height="20" rx="6" fill="#B8C3D8" stroke="#1E2B4F" stroke-width="4"/>
  <rect x="120" y="90" width="80" height="40" rx="8" fill="#FFB04A" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M160 90V60" stroke="#7C5CE6" stroke-width="8" stroke-linecap="round"/>
  <path d="M140 60H180" stroke="#7C5CE6" stroke-width="8" stroke-linecap="round"/>
  <path d="M100 40 220 40" stroke="#FF7A59" stroke-width="8" stroke-linecap="round"/>
  <path d="M100 30 100 50M220 30 220 50" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round"/>
  <text class="art-label" x="160" y="188" text-anchor="middle">turn to lift</text>
</svg>`;

export default {
  id: 'screw-threads',
  machineId: 'screw',
  order: 12,
  name: 'Screw Threads',
  nickname: 'The Spinning Gripper Plus',
  color: '#7C5CE6',
  soft: '#EBE4FF',
  heroLine: 'Screw threads can be close or wide. Close threads need more turns but less force.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'Threads and pitch',
      text: 'A screw has ridges called threads. The space between threads is called pitch. Close threads mean small pitch.',
      art: meetArt,
      caption: 'Close threads or wide threads.',
    },
    {
      id: 'pitch',
      badge: 'How it works',
      title: 'Close threads, less force',
      text: 'Close threads need more turns to go in, but less force to turn. Wide threads need fewer turns, but more force.',
      art: pitchArt,
      caption: 'Close: more turns, less force.',
    },
    {
      id: 'jack',
      badge: 'Lift',
      title: 'Screw jack lifts heavy things',
      text: 'A screw jack uses fine threads. You turn it many times, and it lifts a car a little bit each turn.',
      art: jackArt,
      caption: 'Fine threads lift heavy loads.',
    },
    {
      id: 'hold',
      badge: 'Hold',
      title: 'Screws that hold',
      text: 'A jar lid and a bolt use screw threads. Turning them makes them grip tight and hold things together.',
      art: holdArt,
      caption: 'Jar lids and bolts hold tight.',
    },
    {
      id: 'example',
      badge: 'Real life',
      title: 'Turn to lift or hold',
      text: 'A screw jack lifts a car. A bolt holds two boards. Both use threads, just for different jobs.',
      art: exampleArt,
      caption: 'Lift or hold with threads.',
    },
  ],
  quiz: [
    {
      question: 'What is pitch on a screw?',
      options: ['The space between threads', 'The color of the screw', 'The head of the screw'],
      answer: 0,
      explain: 'Pitch is the space between threads.',
    },
    {
      question: 'Close threads need what?',
      options: ['More force and fewer turns', 'More turns and less force', 'No turns at all'],
      answer: 1,
      explain: 'Close threads need more turns but less force.',
    },
    {
      question: 'Which screw lifts a car?',
      options: ['Screw jack', 'Jar lid', 'Bolt'],
      answer: 0,
      explain: 'A screw jack lifts heavy things.',
    },
    {
      question: 'Which uses screw threads to hold tight?',
      options: ['Jar lid', 'Wheel', 'Ramp'],
      answer: 0,
      explain: 'A jar lid uses screw threads.',
    },
    {
      question: 'Wide threads need what?',
      options: ['Fewer turns and more force', 'More turns and less force', 'No force at all'],
      answer: 0,
      explain: 'Wide threads need fewer turns but more force.',
    },
  ],
};
