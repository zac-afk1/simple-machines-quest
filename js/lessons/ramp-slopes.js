// Lesson: Ramp slopes. Owns the lesson text, quiz, and SVG art for the second inclined plane lesson.

const meetArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A steep ramp and a gentle ramp reach the same height.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M40 168 140 88V168Z" fill="#FF7A59" fill-opacity=".25" stroke="#FF7A59" stroke-width="5" stroke-linejoin="round"/>
  <path d="M180 168 300 88V168Z" fill="#2ECFA8" fill-opacity=".25" stroke="#2ECFA8" stroke-width="5" stroke-linejoin="round"/>
  <rect x="132" y="72" width="16" height="96" rx="5" fill="#E9D1B4" stroke="#1E2B4F" stroke-width="3.5"/>
  <rect x="292" y="72" width="16" height="96" rx="5" fill="#E9D1B4" stroke="#1E2B4F" stroke-width="3.5"/>
  <text class="art-label" x="90" y="180" text-anchor="middle" style="font-size:9px">steep</text>
  <text class="art-label" x="240" y="180" text-anchor="middle" style="font-size:9px">gentle</text>
</svg>`;

const steepArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A steep ramp is short and needs more force.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M60 168 140 88V168Z" fill="#FF7A59" fill-opacity=".25" stroke="#FF7A59" stroke-width="5" stroke-linejoin="round"/>
  <rect x="132" y="72" width="16" height="96" rx="5" fill="#E9D1B4" stroke="#1E2B4F" stroke-width="3.5"/>
  <rect x="90" y="100" width="28" height="24" rx="5" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="3.5" transform="rotate(-46 104 112)"/>
  <path d="M170 100 150 90m0 0 9 0m-9 0 4 8" stroke="#EF5B5B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="100" y="180" text-anchor="middle" style="font-size:9px">steep: more force</text>
  <text class="art-label" x="230" y="120" text-anchor="middle" style="font-size:9px">short path</text>
</svg>`;

const gentleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A gentle ramp is long and needs less force.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M40 168 200 88V168Z" fill="#2ECFA8" fill-opacity=".25" stroke="#2ECFA8" stroke-width="5" stroke-linejoin="round"/>
  <rect x="192" y="72" width="16" height="96" rx="5" fill="#E9D1B4" stroke="#1E2B4F" stroke-width="3.5"/>
  <rect x="90" y="110" width="28" height="24" rx="5" fill="#FFE2BC" stroke="#1E2B4F" stroke-width="3.5" transform="rotate(-26 104 122)"/>
  <path d="M60 120 90 105m0 0-9 0m9 0-3 8" stroke="#2ECFA8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="120" y="180" text-anchor="middle" style="font-size:9px">gentle: less force</text>
  <text class="art-label" x="230" y="120" text-anchor="middle" style="font-size:9px">long path</text>
</svg>`;

const stairsArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="Stairs are many small ramps.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M60 168V148H100V128H140V108H180V88H220V68" stroke="#E89B12" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M60 168V148H100V128H140V108H180V88H220V68" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".3"/>
  <circle cx="250" cy="100" r="18" fill="#FFB27A" stroke="#1E2B4F" stroke-width="3.5"/>
  <text class="art-label" x="140" y="188" text-anchor="middle">stairs = many small ramps</text>
</svg>`;

const roadsArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A mountain road winds up a hill instead of going straight up.">
  <circle cx="274" cy="34" r="18" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="52" cy="34" rx="26" ry="10"/><ellipse cx="78" cy="30" rx="18" ry="8"/></g>
  <path d="M0 168H320V200H0Z" fill="#C7ECA9"/>
  <path d="M40 168 120 90 200 120 280 50" stroke="#E89B12" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M40 168 120 90 200 120 280 50" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".3"/>
  <path d="M290 40 270 50 290 60" stroke="#FF7A59" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="160" y="188" text-anchor="middle">a long road up a hill</text>
</svg>`;

export default {
  id: 'ramp-slopes',
  machineId: 'inclined-plane',
  order: 10,
  name: 'Ramp Slopes',
  nickname: 'The Gentle Hill',
  color: '#E89B12',
  soft: '#FFF0CC',
  heroLine: 'A gentle ramp is longer and needs less force. A steep ramp is shorter and needs more force.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'Steep or gentle',
      text: 'A ramp can be steep or gentle. Both reach the same height. The slope changes how hard you push.',
      art: meetArt,
      caption: 'Steep or gentle, same height.',
    },
    {
      id: 'steep',
      badge: 'Steep ramp',
      title: 'Steep means more force',
      text: 'A steep ramp is short. You push hard, but you do not go far. It is like lifting straight up.',
      art: steepArt,
      caption: 'Steep: more force, short path.',
    },
    {
      id: 'gentle',
      badge: 'Gentle ramp',
      title: 'Gentle means less force',
      text: 'A gentle ramp is long. You push less hard, but you go farther. The job feels easier.',
      art: gentleArt,
      caption: 'Gentle: less force, long path.',
    },
    {
      id: 'stairs',
      badge: 'Real life',
      title: 'Stairs are small ramps',
      text: 'Stairs break a big lift into small steps. Each step is a tiny ramp. Slides use gentle ramps too.',
      art: stairsArt,
      caption: 'Stairs and slides use ramps.',
    },
    {
      id: 'roads',
      badge: 'Real life',
      title: 'Roads up a hill',
      text: 'Mountain roads wind up the hill instead of going straight up. The long road is a gentle ramp for cars.',
      art: roadsArt,
      caption: 'Long roads are gentle ramps.',
    },
  ],
  quiz: [
    {
      question: 'Which ramp needs less force?',
      options: ['Steep ramp', 'Gentle ramp', 'Both the same'],
      answer: 1,
      explain: 'A gentle ramp needs less force.',
    },
    {
      question: 'Which ramp has a shorter path?',
      options: ['Steep ramp', 'Gentle ramp', 'Both the same'],
      answer: 0,
      explain: 'A steep ramp is shorter.',
    },
    {
      question: 'A gentle ramp is easier because you push how far?',
      options: ['A short distance', 'A long distance', 'No distance'],
      answer: 1,
      explain: 'You push along a longer path.',
    },
    {
      question: 'What are stairs like?',
      options: ['One big ramp', 'Many small ramps', 'A pulley'],
      answer: 1,
      explain: 'Stairs are many small ramps.',
    },
    {
      question: 'Why do mountain roads wind up a hill?',
      options: ['To make the road shorter', 'To make the climb easier', 'To look pretty'],
      answer: 1,
      explain: 'A winding road is a gentle ramp.',
    },
  ],
};
