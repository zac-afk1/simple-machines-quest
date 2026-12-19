// All icons are drawn in code as inline SVG. No image files, no icon fonts.

import { MACHINES } from './machines.js';

const LINE_ICONS = {
  home: '<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.5 9.7V20h13V9.7"/><path d="M9.8 20v-5.5h4.4V20"/>',
  book: '<path d="M12 6.5C10 4.8 7 4.5 3.5 5v13c3.5-.5 6.5-.2 8.5 1.5 2-1.7 5-2 8.5-1.5V5C17 4.5 14 4.8 12 6.5z"/><path d="M12 6.5v13"/>',
  puzzle: '<path d="M9.5 4.5a1.8 1.8 0 1 1 3.6 0V6h3.3a1.6 1.6 0 0 1 1.6 1.6v3.2h1.5a1.8 1.8 0 1 1 0 3.6H18v3.3a1.6 1.6 0 0 1-1.6 1.6h-3.2v-1.4a1.8 1.8 0 1 0-3.6 0v1.4H6.1A1.6 1.6 0 0 1 4.5 18v-3.2H6a1.8 1.8 0 1 0 0-3.6H4.5V7.6A1.6 1.6 0 0 1 6.1 6h3.4z"/>',
  wrench: '<path d="M20.2 6.2a5.2 5.2 0 0 1-7.3 6.5L5 20.6a2.1 2.1 0 0 1-3-3l7.9-7.9a5.2 5.2 0 0 1 6.5-7.3l-3.1 3.1.5 2.7 2.7.5z"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11"/><path d="M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/><path d="M12 14v3.5"/><path d="M8.5 20.5h7"/><path d="M9.5 17.5h5v3h-5z"/>',
  volume: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="m16 9.5 5 5"/><path d="m21 9.5-5 5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  back: '<path d="M15 5 8 12l7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  play: '<path d="M7.5 5.2v13.6L19 12z" fill="currentColor" stroke="none"/>',
  sparkle: '<path d="M10.5 3.5 12 8.7l5.2 1.5L12 11.7l-1.5 5.2L9 11.7 3.8 10.2 9 8.7z" fill="currentColor" stroke="none"/><path d="m18.4 14.2.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z" fill="currentColor" stroke="none"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17.2" cy="9.2" r="2.4"/><path d="M16.3 14.7a4.8 4.8 0 0 1 4.7 4.3"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.4 3 8 7.5 9.5 4.5-1.5 7.5-5.1 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.3-4.3"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.5 0 2.2-.8 2.2-1.8 0-1.7-1.7-1.8-1.7-3.1 0-1 .8-1.6 2.1-1.6h1.9a4 4 0 0 0 4-4c0-3.6-3.7-6.5-8.5-6.5z"/><circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="11" cy="7.3" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="8.3" r="1.2" fill="currentColor" stroke="none"/><circle cx="7.5" cy="14.3" r="1.2" fill="currentColor" stroke="none"/>',
  bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.5 15.5a6 6 0 1 1 7 0c-.8.6-1.1 1.2-1.1 2.5h-4.8c0-1.3-.3-1.9-1.1-2.5z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  trash: '<path d="M4 7h16"/><path d="M9 7V4.5h6V7"/><path d="M6.5 7 7.5 20h9L17.5 7"/><path d="M10 11v5M14 11v5"/>',
  rotate: '<path d="M20 11a8 8 0 0 0-14-4.5L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14 4.5L20 15"/><path d="M20 20v-5h-5"/>',
  flag: '<path d="M6 21V4"/><path d="M6 5h11l-2 3 2 3H6z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  chart: '<path d="M4 20V4"/><path d="M4 20h16"/><rect x="7.5" y="12" width="3" height="5" rx="1" fill="currentColor" stroke="none"/><rect x="12" y="8" width="3" height="9" rx="1" fill="currentColor" stroke="none"/><rect x="16.5" y="10" width="3" height="7" rx="1" fill="currentColor" stroke="none"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  heart: '<path d="M12 20.2S4 15.5 4 9.7A4.2 4.2 0 0 1 12 7.5a4.2 4.2 0 0 1 8 2.2c0 5.8-8 10.5-8 10.5z"/>',
  'arrow-down': '<path d="M12 4v16m0 0-6-6m6 6 6-6"/>',
  weight: '<path d="M7.5 9.5h9l3 10.5h-15z"/><circle cx="12" cy="5.8" r="2.8"/>',
};

const SOLID_ICONS = {
  star: '<path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" fill="currentColor" stroke="none"/>',
  coin: '<circle cx="12" cy="12" r="9.2" fill="#FFD447" stroke="#D99400" stroke-width="1.8"/><circle cx="12" cy="12" r="6" fill="none" stroke="#F0B323" stroke-width="1.5"/><path d="M12 8.1l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" fill="#B87400" stroke="none"/>',
};

/** Small line icon. Uses currentColor unless it is a fixed-color icon like coin. */
export function icon(name, { size = 24, className = '', strokeWidth = 2.2 } = {}) {
  const inner = SOLID_ICONS[name] || LINE_ICONS[name] || LINE_ICONS.sparkle;
  return `<svg class="ui-icon ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
}

const MACHINE_ART = {
  lever: (c) => `
    <path d="M13 41 23.5 27h.5L30.5 41z" fill="${c}"/>
    <path d="M8 28.5 38.5 21" stroke="#26365F" stroke-width="5" stroke-linecap="round"/>
    <rect x="7.5" y="20" width="11" height="11" rx="2.6" fill="#fff" stroke="${c}" stroke-width="3"/>
    <path d="M34 8v7m0 0-3.2-3.4M34 15l3.2-3.4" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  pulley: (c) => `
    <path d="M9 8.5h30" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
    <path d="M24 10v5" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="24" cy="21" r="7.5" fill="#fff" stroke="${c}" stroke-width="4"/>
    <circle cx="24" cy="21" r="2.3" fill="${c}"/>
    <path d="M16.5 22v11" stroke="#26365F" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M31.5 22v10" stroke="#26365F" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M11.5 32h10l-1.8 9h-6.4z" fill="${c}"/>
    <path d="M28.5 36h6" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
  `,
  'wheel-axle': (c) => `
    <circle cx="24" cy="25" r="14" fill="#fff" stroke="${c}" stroke-width="5"/>
    <path d="M24 13v24M12 25h24M15.5 16.5l17 17M32.5 16.5l-17 17" stroke="${c}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
    <circle cx="24" cy="25" r="5.2" fill="${c}"/>
    <circle cx="24" cy="25" r="1.8" fill="#fff"/>
  `,
  'inclined-plane': (c) => `
    <path d="M8 38 35 13v25z" fill="${c}" fill-opacity=".26" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="14.5" y="15" width="10.5" height="10.5" rx="2.4" fill="#fff" stroke="${c}" stroke-width="3" transform="rotate(-40 19.7 20.2)"/>
    <path d="M12 16.5 16.5 12M16.5 12l-4 .8M16.5 12l-.8 4" stroke="${c}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  wedge: (c) => `
    <path d="M13 11 35 37H13z" fill="${c}" fill-opacity=".28" stroke="${c}" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M9 15h5M8 21h4" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".65"/>
    <path d="M20 30.5h9.5" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
  `,
  screw: (c) => `
    <rect x="14" y="7" width="20" height="7.5" rx="3.2" fill="${c}"/>
    <path d="M19.5 14.5h9l-2.2 26h-4.6z" fill="#fff" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M19.8 20h8.6M19.4 25h9.4M19 30h10M18.6 35h8.8" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
  `,
};

/** Colorful badge-like icon for a simple machine. */
export function machineIcon(type, { size = 44, className = '' } = {}) {
  const meta = MACHINES[type] || MACHINES.lever;
  const art = (MACHINE_ART[type] || MACHINE_ART.lever)(meta.color);
  return `<svg class="machine-icon ${className}" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect x="1.5" y="1.5" width="45" height="45" rx="14" fill="${meta.soft}"/>${art}</svg>`;
}
