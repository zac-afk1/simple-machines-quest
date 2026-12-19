// Lesson: Lever. Owns the lesson text, quiz, and SVG art for the lever.

const heroArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A lever bar resting on a fulcrum lifts a heavy boulder while a push presses down on the long end.">
  <circle cx="276" cy="34" r="19" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".9"><ellipse cx="50" cy="34" rx="27" ry="10"/><ellipse cx="76" cy="30" rx="19" ry="8"/></g>
  <path d="M0 164 Q70 150 150 165 T320 160 V200 H0Z" fill="#C7ECA9"/>
  <path d="M0 180 Q90 168 190 181 T320 176 V200 H0Z" fill="#93D57D"/>
  <path d="M135 173 160 129 185 173Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="5" stroke-linejoin="round"/>
  <path d="M148 173 160 150 172 173Z" fill="#F2B21C" opacity=".75"/>
  <path d="M36 124 288 124" stroke="#7A4A22" stroke-width="17" stroke-linecap="round"/>
  <path d="M42 119 282 119" stroke="#C9935E" stroke-width="5" stroke-linecap="round"/>
  <path d="M56 126 C44 108 54 86 76 80 C92 63 124 72 130 92 C146 100 143 120 131 126Z" fill="#B8C3D8" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M70 95 Q82 84 96 86" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
  <circle cx="96" cy="104" r="3.6" fill="#1E2B4F"/>
  <circle cx="112" cy="104" r="3.6" fill="#1E2B4F"/>
  <path d="M96 114 Q104 118 112 113" stroke="#1E2B4F" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="262" cy="72" r="25" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M262 54v34m0 0-9-10m9 10 9-10" stroke="#FFFFFF" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="94" y="44" text-anchor="middle">load</text>
  <text class="art-label" x="160" y="191" text-anchor="middle">fulcrum</text>
  <text class="art-label" x="262" y="30" text-anchor="middle">effort</text>
</svg>`;

const howArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="A lever with the fulcrum near the load. The short load arm is on the left and the long effort arm is on the right.">
  <rect x="10" y="10" width="300" height="180" rx="22" fill="#FFFFFF" opacity=".72"/>
  <path d="M0 170 Q80 158 160 170 T320 166 V200 H0Z" fill="#C7ECA9"/>
  <path d="M44 118 286 142" stroke="#7A4A22" stroke-width="15" stroke-linecap="round"/>
  <path d="M48 113 282 137" stroke="#C9935E" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M86 174 99 124 112 174Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <rect x="36" y="82" width="46" height="38" rx="7" fill="#FF9D6E" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M36 94h46M59 82v12" stroke="#1E2B4F" stroke-width="3.5" opacity=".55"/>
  <text class="art-label" x="59" y="72" text-anchor="middle">heavy load</text>
  <circle cx="270" cy="70" r="22" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M270 55v28m0 0-8-9m8 9 8-9" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text class="art-label" x="270" y="36" text-anchor="middle">small push</text>
  <path d="M40 158H92" stroke="#FF7A59" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 10"/>
  <path d="M112 158H276" stroke="#2F8BFF" stroke-width="6" stroke-linecap="round"/>
  <path d="M112 152v12M276 152v12" stroke="#2F8BFF" stroke-width="4" stroke-linecap="round"/>
  <text class="art-label" x="66" y="176" text-anchor="middle" style="font-size:9.5px">short arm</text>
  <text class="art-label" x="194" y="178" text-anchor="middle" style="fill:#1C63C9">long effort arm</text>
  <text class="art-label" x="99" y="191" text-anchor="middle" style="font-size:9.5px">fulcrum</text>
</svg>`;

const exampleArt = () => `
<svg viewBox="0 0 320 200" class="lesson-art-svg" role="img" aria-label="Two friends ride a seesaw at the playground.">
  <circle cx="268" cy="38" r="21" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".95"><ellipse cx="56" cy="38" rx="30" ry="11"/><ellipse cx="86" cy="34" rx="21" ry="9"/></g>
  <path d="M0 162 Q80 150 160 162 T320 156 V200 H0Z" fill="#BFE8A8"/>
  <path d="M0 180 Q100 170 200 180 T320 176 V200 H0Z" fill="#8FD47C"/>
  <path d="M238 160V110" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>
  <circle cx="238" cy="102" r="24" fill="#4CB57A"/>
  <circle cx="226" cy="94" r="14" fill="#63C98F"/>
  <circle cx="252" cy="102" r="15" fill="#63C98F"/>
  <circle cx="238" cy="114" r="13" fill="#57BD83"/>
  <path d="M135 174 160 140 185 174Z" fill="#FFD447" stroke="#1E2B4F" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M38 122 282 152" stroke="#2F8BFF" stroke-width="13" stroke-linecap="round"/>
  <path d="M44 118 276 147" stroke="#8FC8FF" stroke-width="4" stroke-linecap="round" opacity=".8"/>
  <!-- left rider, up in the air -->
  <path d="M52 118 C50 98 62 90 78 92 C96 94 104 108 100 122Z" fill="#FF7A59" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="76" cy="66" r="23" fill="#FFB27A" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M56 56 60 34 74 50ZM96 56 92 34 78 50Z" fill="#FFB27A" stroke="#1E2B4F" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="68" cy="66" r="3.4" fill="#1E2B4F"/><circle cx="85" cy="66" r="3.4" fill="#1E2B4F"/>
  <path d="M70 75 Q77 81 84 75" stroke="#1E2B4F" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M46 96 30 108M104 98 120 112" stroke="#FF7A59" stroke-width="8" stroke-linecap="round"/>
  <!-- right rider, down low -->
  <rect x="228" y="126" width="38" height="32" rx="12" fill="#3B9EFF" stroke="#1E2B4F" stroke-width="4"/>
  <rect x="226" y="96" width="42" height="35" rx="13" fill="#8FD2FF" stroke="#1E2B4F" stroke-width="4"/>
  <path d="M247 96V80" stroke="#1E2B4F" stroke-width="4" stroke-linecap="round"/>
  <circle cx="247" cy="78" r="6" fill="#FFD447" stroke="#1E2B4F" stroke-width="3"/>
  <circle cx="239" cy="112" r="3.6" fill="#1E2B4F"/><circle cx="256" cy="112" r="3.6" fill="#1E2B4F"/>
  <path d="M241 121 Q247 126 254 121" stroke="#1E2B4F" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M272 84a54 54 0 0 1-4 24M46 82a48 48 0 0 0-6-22" stroke="#1E2B4F" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-dasharray="2 8" opacity=".5"/>
  <text class="art-label" x="160" y="190" text-anchor="middle">seesaw = lever</text>
</svg>`;

export default {
  id: 'lever',
  order: 1,
  name: 'Lever',
  nickname: 'The Tipping Trick',
  color: '#F2793B',
  soft: '#FFE5D6',
  heroLine: 'A lever is a bar that tips on a pivot to help you lift or move things.',
  slides: [
    {
      id: 'meet',
      badge: 'Meet the machine',
      title: 'A lever is a tipping bar',
      text: 'A lever is a stiff bar that rests on a point. Push down on one end, and the other end goes up!',
      art: heroArt,
      caption: 'The point in the middle is called the fulcrum.',
    },
    {
      id: 'how',
      badge: 'How it works',
      title: 'A fulcrum makes it easier',
      text: 'The bar rests on a fulcrum. When the fulcrum is close to the load, a small push on the long arm can lift something heavy.',
      art: howArt,
      caption: 'Longer effort arm means more lifting power.',
    },
    {
      id: 'example',
      badge: 'Real-life example',
      title: 'Seesaw at the playground',
      text: 'A seesaw is a lever you can ride! When your friend sits on one end, you push down on the other end to lift them up.',
      art: exampleArt,
      caption: 'Seesaw: a lever you can ride.',
    },
  ],
  quiz: [
    {
      question: 'What do we call the point where a lever tips?',
      options: ['The fulcrum', 'The handle', 'The load'],
      answer: 0,
      explain: 'The fulcrum is the pivot point under the lever.',
    },
    {
      question: 'You want to lift a friend on a seesaw. Where do you push?',
      options: ['Close to the fulcrum', 'Far from the fulcrum', 'Right on the fulcrum'],
      answer: 1,
      explain: 'Pushing far from the fulcrum gives you a longer arm and more lifting power.',
    },
    {
      question: 'Which tool is a lever?',
      options: ['A ramp', 'A screw', 'A claw hammer'],
      answer: 2,
      explain: 'A claw hammer is a bar that pries on a pivot, so it is a lever.',
    },
  ],
};
