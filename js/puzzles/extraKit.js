// Small shared SVG pieces for the extra puzzle levels (levels 2 and 3 of each machine).
// Pure functions only: no DOM, no state.

/** Sun and two soft clouds, like the base puzzle scenes. */
export function sky(sunX = 308, sunY = 34) {
  return `
  <circle cx="${sunX}" cy="${sunY}" r="20" fill="#FFE27A"/>
  <g fill="#FFFFFF" opacity=".92"><ellipse cx="54" cy="${sunY}" rx="28" ry="10"/><ellipse cx="82" cy="${sunY - 4}" rx="19" ry="8"/></g>`;
}

/** One or two four-point sparkles that pop in on a solve. */
export function sparkle(x = 268, y = 66, second = true) {
  const extra = second
    ? `<path d="M${x + 34} ${y + 24}l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFD447"/>`
    : '';
  return `
  <g class="anim-sparkle">
    <path d="M${x} ${y}l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFD447"/>
    ${extra}
  </g>`;
}

/** A soft green hill line and grass base for outdoor scenes. */
export function grassBase(light = '#B6E5A2', dark = '#8FD47C', y = 172) {
  return `
  <path d="M0 ${y + 10} Q70 ${y - 10} 140 ${y + 4} T280 ${y - 2} T360 ${y + 6}V240H0Z" fill="${light}"/>
  <path d="M0 ${y + 32} Q90 ${y + 16} 190 ${y + 30} T360 ${y + 24}V240H0Z" fill="${dark}"/>`;
}
