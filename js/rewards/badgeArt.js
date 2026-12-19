// Badge pictures drawn in code. One small SVG picture for each of the 12 badges.
// Locked badges get a grey look with the same picture and a small lock.

const ART = {
  'first-discovery': (main) => `
    <path d="M32 13c-7.5 0-12.5 5.2-12.5 11.4 0 4 2 6.6 4.6 8.8 1 .8 1.6 1.8 1.6 3v1.2h12.6v-1.2c0-1.2.6-2.2 1.6-3 2.6-2.2 4.6-4.8 4.6-8.8C44.5 18.2 39.5 13 32 13z" fill="${main}" fill-opacity=".22" stroke="${main}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M27.5 41.5h9M29 45.5h6" fill="none" stroke="${main}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M32 9v-3M21 14l-2.4-2.2M43 14l2.4-2.2M16 25h-3M48 25h3" fill="none" stroke="${main}" stroke-width="2.4" stroke-linecap="round"/>
  `,
  'quiz-whiz': (main) => `
    <path d="M21 29.5 28.5 37 43 20" fill="none" stroke="${main}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M45 14.5l1.6 3.4 3.7.5-2.7 2.6.7 3.7L45 23l-3.3 1.7.7-3.7-2.7-2.6 3.7-.5z" fill="${main}"/>
    <circle cx="19.5" cy="18.5" r="2.2" fill="${main}" opacity=".65"/>
  `,
  'puzzle-pioneer': (main, bg) => `
    <path d="M24 44V14" fill="none" stroke="${main}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M25 15.5h16l-3.8 5.8 3.8 5.8H25z" fill="${main}" fill-opacity=".28" stroke="${main}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M18.5 44h11" fill="none" stroke="${main}" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="24" cy="13" r="2.6" fill="${bg}" stroke="${main}" stroke-width="2.2"/>
  `,
  'three-star-hero': (main) => `
    <path d="M32 12.5l4.4 8.9 9.8 1.4-7.1 6.9 1.7 9.8L32 35l-8.8 4.5 1.7-9.8-7.1-6.9 9.8-1.4z" fill="${main}" stroke="${main}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M18.5 16l1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5z" fill="${main}" opacity=".8"/>
    <path d="M45.5 16l1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5z" fill="${main}" opacity=".8"/>
    <circle cx="21" cy="43.5" r="2.4" fill="${main}" opacity=".55"/>
    <circle cx="43" cy="43.5" r="2.4" fill="${main}" opacity=".55"/>
  `,
  'machine-master': (main, bg) => `
    <circle cx="32" cy="28" r="8.2" fill="${bg}" stroke="${main}" stroke-width="3"/>
    <path d="M32 14.5v5M32 36.5v5M18.5 28h5M40.5 28h5M22.4 18.4l3.5 3.5M38.1 34.1l3.5 3.5M41.6 18.4l-3.5 3.5M25.9 34.1l-3.5 3.5" fill="none" stroke="${main}" stroke-width="4.6" stroke-linecap="round"/>
    <circle cx="32" cy="28" r="2.6" fill="${main}"/>
  `,
  'contraption-captain': (main) => `
    <path d="M35 11 23 31h8.4l-2.4 13L43 22.5h-8.6z" fill="${main}" stroke="${main}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M18.5 20.5h4M41.5 38.5h4M45 15l2.6-2.6" fill="none" stroke="${main}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
  `,
  'puzzle-pro': (main) => `
    <path d="M22.5 19.5h6.2a3.3 3.3 0 1 1 6.6 0h6.2v6.2a3.3 3.3 0 1 1 0 6.6v6.2h-6.2a3.3 3.3 0 1 0-6.6 0h-6.2v-6.2a3.3 3.3 0 1 0 0-6.6z" fill="${main}" fill-opacity=".24" stroke="${main}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M43 16.5l1.4 2.8 3 .4-2.2 2.1.5 3-2.7-1.5-2.7 1.5.5-3-2.2-2.1 3-.4z" fill="${main}"/>
  `,
  'style-star': (main, bg) => `
    <path d="M32 13.5a14.5 14.5 0 1 0 0 29c2.6 0 3.8-1.4 3.8-3 0-2.9-2.9-3.1-2.9-5.3 0-1.7 1.4-2.7 3.6-2.7h3.2a7 7 0 0 0 6.8-6.8c0-6.2-6.4-11.2-14.5-11.2z" fill="${main}" fill-opacity=".22" stroke="${main}" stroke-width="2.6"/>
    <circle cx="24" cy="25" r="2.4" fill="${main}"/>
    <circle cx="29.5" cy="19.5" r="2.4" fill="${main}"/>
    <circle cx="37" cy="20.5" r="2.4" fill="${main}"/>
    <circle cx="23.5" cy="33" r="2.4" fill="${main}"/>
    <circle cx="44" cy="40" r="2.6" fill="${bg}" stroke="${main}" stroke-width="2.2"/>
  `,
  'master-builder': (main, bg) => `
    <rect x="16.5" y="35.5" width="12.4" height="9.4" rx="2.4" fill="${main}" fill-opacity=".28" stroke="${main}" stroke-width="2.4"/>
    <rect x="34.5" y="35.5" width="12.4" height="9.4" rx="2.4" fill="${main}" fill-opacity=".28" stroke="${main}" stroke-width="2.4"/>
    <rect x="25.5" y="23" width="12.4" height="9.4" rx="2.4" fill="${main}" fill-opacity=".28" stroke="${main}" stroke-width="2.4"/>
    <path d="M31.7 15.2l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5z" fill="${main}"/>
    <path d="M20 48.5h23" fill="none" stroke="${main}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
  `,
  'seven-day-streak': (main, bg) => `
    <path d="M32 11.5c4.2 5.4 9.6 8.6 9.6 15.2a9.6 9.6 0 0 1-19.2 0c0-3.4 1.8-5.6 4.2-7.8.2 2.3 1.2 3.7 2.8 4.4-.2-4.2 1-8.2 2.6-11.8z" fill="${main}" stroke="${main}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M27.4 28.5h10l-5.6 10.6" fill="none" stroke="${bg}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17 18.5l-2.4-2M47 18.5l2.4-2" fill="none" stroke="${main}" stroke-width="2.4" stroke-linecap="round" opacity=".65"/>
  `,
  'stellar-solver': (main) => `
    <path d="M32 12l4.6 9.3 10.3 1.5-7.5 7.2 1.8 10.3L32 35.4 22.8 40.3l1.8-10.3-7.5-7.2 10.3-1.5z" fill="${main}" stroke="${main}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M15 40.5 22 36M49 40.5 42 36M32 47.5v-5" fill="none" stroke="${main}" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>
    <circle cx="17" cy="24" r="2" fill="${main}" opacity=".6"/>
    <circle cx="47" cy="24" r="2" fill="${main}" opacity=".6"/>
  `,
  'quest-champion': (main) => `
    <path d="M23 16h18v9.5a9 9 0 0 1-18 0z" fill="${main}" fill-opacity=".24" stroke="${main}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M23 19.5h-4.5v2.2a5.2 5.2 0 0 0 5 5.2M41 19.5h4.5v2.2a5.2 5.2 0 0 1-5 5.2" fill="none" stroke="${main}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M32 34.5v5.5M25.5 43h13" fill="none" stroke="${main}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M32 19l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5z" fill="${main}"/>
  `,
};

/**
 * Draw a badge picture. badge = { id, icon, color, bg }. size is the square pixel size.
 * locked draws the same art in grey with a small lock.
 */
export function badgeArt(badge, { size = 60, locked = false, className = '' } = {}) {
  const art = ART[badge?.id] || ART['first-discovery'];
  const bg = locked ? '#eef1f6' : badge.bg || '#FFF0C2';
  const main = locked ? '#9aa5ba' : badge.color || '#8A5A00';
  const ribbon = locked ? '#c9d1e0' : badge.color || '#8A5A00';
  const lock = locked
    ? `<g class="badge-art-lock">
        <circle cx="47" cy="46" r="9.5" fill="#ffffff" stroke="${ribbon}" stroke-width="1.8"/>
        <rect x="42.6" y="45" width="8.8" height="6.6" rx="1.8" fill="${main}"/>
        <path d="M44.4 45v-2a2.6 2.6 0 0 1 5.2 0v2" fill="none" stroke="${main}" stroke-width="2" stroke-linecap="round"/>
      </g>`
    : '';
  return `<svg class="badge-art-svg ${className}" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path d="M21 38 14.5 59l9-5.2 5.5 5.7L34 38z" fill="${ribbon}" opacity="${locked ? 0.55 : 0.85}"/>
    <path d="M43 38 49.5 59l-9-5.2-5.5 5.7L30 38z" fill="${ribbon}" opacity="${locked ? 0.55 : 0.85}"/>
    <circle cx="32" cy="27" r="21.5" fill="${bg}" stroke="${main}" stroke-width="3"/>
    <circle cx="32" cy="27" r="18" fill="#ffffff" opacity="${locked ? 0.35 : 0.45}"/>
    ${art(main, bg)}
    ${lock}
  </svg>`;
}
