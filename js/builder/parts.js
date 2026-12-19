// Contraption Lab parts: definitions, tray icons, stage art and frame animation.
// Pure data + SVG string builders. No state, no audio, no timers.

import { MACHINES } from '../core/machines.js';
import { getConfig, getConfigs } from './physics.js';

export const STAGE_W = 360;
export const STAGE_H = 300;
export const GROUND_Y = 252;
export const CRATE_SIZE = 36;
export const HOME_CRATE = { x: 34, y: GROUND_Y - 18 };

export const GOAL_TARGETS = {
  lift: { x: 312, y: 82 },
  move: { x: 314, y: GROUND_Y - 18 },
  'over-wall': { x: 318, y: GROUND_Y - 18 },
};

export const RAMP_BASE = 110;
export const LEVER_ARM_Y = -40;
export const LEVER_HALF = 60;
export const LEVER_TIP_DEG = 16;
export const LEVER_PIVOT = { middle: 0, 'near-load': -20, 'very-near': -30 };
export const PULLEY_RISE = 40;
export const PULLEY_DROP = { 'pulley-fixed': 40, 'pulley-double': 40, 'pulley-movable': 80 };
export const CART_TRAVEL = 60;
export const WEDGE_REST = -44;
export const WEDGE_SLIDE = 44;
export const WEDGE_LIFT = 36;
export const SCREW_RISE = 54;
export const SCREW_TURNS = { 'wide-thread': 2, 'fine-thread': 4 };

const INK = '#1E2B4F';
const ROPE = '#8A5A2B';

/* ---------- Part list (tray order) ---------- */

export const PART_LIST = [
  {
    id: 'ramp',
    name: 'Ramp',
    shortName: 'Ramp',
    machine: 'inclined-plane',
    configs: ['steep', 'medium', 'gentle'],
    defaultConfig: 'gentle',
    blurb: 'A slope that turns a lift into a slide.',
  },
  {
    id: 'lever',
    name: 'Lever',
    shortName: 'Lever',
    machine: 'lever',
    configs: ['middle', 'near-load', 'very-near'],
    defaultConfig: 'very-near',
    blurb: 'A beam on a pivot. A long effort arm lifts a big load.',
  },
  {
    id: 'pulley-fixed',
    name: 'Fixed pulley',
    shortName: 'Fixed pulley',
    machine: 'pulley',
    configs: ['fixed'],
    defaultConfig: 'fixed',
    blurb: 'Changes the pull direction. Same force, same rope.',
  },
  {
    id: 'pulley-double',
    name: 'Two fixed pulleys',
    shortName: 'Two fixed',
    machine: 'pulley',
    configs: ['fixed'],
    defaultConfig: 'fixed',
    factOverride: 'Two fixed pulleys: makes the pull easier to reach, but the force stays the same.',
    blurb: 'Two wheels in a row. Still direction only.',
  },
  {
    id: 'pulley-movable',
    name: 'Movable pulley',
    shortName: 'Movable pulley',
    machine: 'pulley',
    configs: ['movable'],
    defaultConfig: 'movable',
    blurb: 'Half the pull, but you pull twice as much rope.',
  },
  {
    id: 'wheel-axle',
    name: 'Wheels on an axle',
    shortName: 'Wheels',
    machine: 'wheel-axle',
    configs: ['small', 'big'],
    defaultConfig: 'big',
    blurb: 'A big wheel on a small axle rolls heavy loads.',
  },
  {
    id: 'wedge',
    name: 'Wedge',
    shortName: 'Wedge',
    machine: 'wedge',
    configs: ['wide', 'sharp'],
    defaultConfig: 'sharp',
    blurb: 'A moving slope that lifts and splits.',
  },
  {
    id: 'screw',
    name: 'Screw lift',
    shortName: 'Screw lift',
    machine: 'screw',
    configs: ['wide-thread', 'fine-thread'],
    defaultConfig: 'fine-thread',
    blurb: 'Turns slowly and lifts a lot.',
  },
];

export const PARTS = Object.fromEntries(PART_LIST.map((p) => [p.id, p]));

export function getPart(partId) {
  return PARTS[partId] || null;
}

export function partConfigOptions(partId) {
  const def = PARTS[partId];
  if (!def) return [];
  return getConfigs(def.machine).filter((c) => def.configs.includes(c.id));
}

export function partToMachine(part) {
  const def = PARTS[part.partId];
  if (!def) return null;
  const config = def.configs.includes(part.config) ? part.config : def.defaultConfig;
  return { type: def.machine, config };
}

export function partConfig(part) {
  const def = PARTS[part.partId];
  if (!def) return null;
  return getConfig(def.machine, partToMachine(part).config);
}

export function partFact(part) {
  const def = PARTS[part.partId];
  if (def && def.factOverride) return def.factOverride;
  const cfg = partConfig(part);
  return cfg ? cfg.fact : '';
}

export function partHalfWidth(partId) {
  switch (partId) {
    case 'ramp': return 58;
    case 'lever': return 66;
    case 'pulley-fixed': return 54;
    case 'pulley-double': return 56;
    case 'pulley-movable': return 56;
    case 'wheel-axle': return 50;
    case 'wedge': return 46;
    case 'screw': return 42;
    default: return 56;
  }
}

export function clampPartX(partId, x) {
  const hw = partHalfWidth(partId);
  return Math.max(hw + 4, Math.min(STAGE_W - hw - 4, Number(x) || 0));
}

/** Tall transparent touch box for a placed part. */
export function partHitBox(partId, config) {
  switch (partId) {
    case 'ramp': return { top: -(rampHeight(config) + 16), bottom: 8 };
    case 'lever': return { top: -78, bottom: 8 };
    case 'pulley-fixed':
    case 'pulley-double':
    case 'pulley-movable': return { top: -152, bottom: 8 };
    case 'wheel-axle': return { top: -74, bottom: 8 };
    case 'wedge': return { top: -64, bottom: 8 };
    case 'screw': return { top: -158, bottom: 8 };
    default: return { top: -120, bottom: 8 };
  }
}

/* ---------- Geometry ---------- */

export function rampHeight(configId) {
  const angle = getConfig('inclined-plane', configId)?.angle || 20;
  return RAMP_BASE * Math.tan((angle * Math.PI) / 180);
}

export function leverPivotX(configId) {
  return LEVER_PIVOT[configId] ?? 0;
}

/** Absolute point on the lever beam at local x, after tipping by p (0..1). */
export function leverPoint(part, localX, p) {
  const pivotX = leverPivotX(part.config);
  const rad = (LEVER_TIP_DEG * p * Math.PI) / 180;
  const dx = localX - pivotX;
  return {
    x: part.x + pivotX + dx * Math.cos(rad),
    y: GROUND_Y + LEVER_ARM_Y + dx * Math.sin(rad),
  };
}

export function pulleyCrateX(part) {
  if (part.partId === 'pulley-fixed') return part.x - 20;
  if (part.partId === 'pulley-double') return part.x - 31;
  return part.x;
}

/** Crate centre for a part at animation progress p (0 = rest, 1 = lifted / moved). */
export function partCrateAt(part, p) {
  const x = part.x;
  const y = GROUND_Y;
  const t = Math.max(0, Math.min(1, p));
  switch (part.partId) {
    case 'ramp': {
      const h = rampHeight(part.config);
      return { x: x - RAMP_BASE / 2 + RAMP_BASE * t, y: y - h * (1 - t) - CRATE_SIZE / 2 };
    }
    case 'lever': {
      const end = leverPoint(part, -LEVER_HALF, t);
      return { x: end.x, y: end.y - CRATE_SIZE / 2 };
    }
    case 'pulley-fixed':
    case 'pulley-double':
      return { x: pulleyCrateX(part), y: y - 30 - PULLEY_RISE * t };
    case 'pulley-movable':
      return { x, y: y - 30 - PULLEY_RISE * t };
    case 'wheel-axle':
      return { x: x + CART_TRAVEL * t, y: y - 58 };
    case 'wedge':
      return { x: x + 22, y: y - 18 - WEDGE_LIFT * t };
    case 'screw':
      return { x, y: y - 68 - SCREW_RISE * t };
    default:
      return { x, y: y - 18 };
  }
}

/* ---------- Stage art ---------- */

function rampArt(configId) {
  const c = MACHINES['inclined-plane'].color;
  const soft = MACHINES['inclined-plane'].soft;
  const h = rampHeight(configId);
  const angle = getConfig('inclined-plane', configId)?.angle || 20;
  const x1 = -RAMP_BASE / 2;
  const x2 = RAMP_BASE / 2;
  // Small grip ticks along the slope.
  let ticks = '';
  for (let i = 1; i <= 4; i += 1) {
    const t = i / 5;
    const px = x1 + (x2 - x1) * t;
    const py = -h * (1 - t);
    ticks += `<path d="M${px.toFixed(1)} ${py.toFixed(1)} l0 -9" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
  }
  return `
    <path d="M${x1} ${-h} L${x2} 0 L${x1} 0 Z" fill="${soft}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M${x1} ${-h} L${x2} 0" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
    ${ticks}
    <circle cx="${x1}" cy="${-h}" r="5" fill="#fff" stroke="${c}" stroke-width="3.5"/>
    <rect x="${x2 - 44}" y="-18" width="40" height="15" rx="6" fill="#fff" stroke="${c}" stroke-width="2.5"/>
    <text x="${x2 - 24}" y="-7" text-anchor="middle" font-size="9.5" font-weight="900" fill="${INK}">${angle}°</text>`;
}

function leverArt(configId) {
  const c = MACHINES.lever.color;
  const soft = MACHINES.lever.soft;
  const pivotX = leverPivotX(configId);
  const armY = LEVER_ARM_Y;
  return `
    <ellipse cx="${pivotX}" cy="2" rx="22" ry="5" fill="${INK}" opacity=".12"/>
    <path d="M${pivotX - 17} 0 L${pivotX} -26 L${pivotX + 17} 0 Z" fill="${c}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <g data-anim="lever-beam">
      <rect x="${-LEVER_HALF - 4}" y="${armY - 6}" width="${LEVER_HALF * 2 + 8}" height="12" rx="6" fill="${soft}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="${pivotX}" cy="${armY}" r="4.5" fill="#fff" stroke="${INK}" stroke-width="3"/>
    </g>
    <g data-anim="lever-weight">
      <path d="M58 ${armY + 4} V${armY + 24}" stroke="${ROPE}" stroke-width="3" stroke-linecap="round"/>
      <rect x="46" y="${armY + 22}" width="24" height="22" rx="5" fill="#FF7A59" stroke="${INK}" stroke-width="3.5"/>
      <path d="M52 ${armY + 32} h12 M52 ${armY + 37} h8" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
    </g>`;
}

function pulleyWheel(r, c) {
  return `<g data-anim="pulley-wheel">
      <circle cx="0" cy="0" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="0" cy="0" r="${(r * 0.62).toFixed(1)}" fill="none" stroke="${c}" stroke-width="3"/>
      <path d="M${-r + 3} 0 H${r - 3} M0 ${-r + 3} V${r - 3}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3.4" fill="${c}"/>
    </g>`;
}

function frameArt(armRight) {
  return `
    <path d="M-46 0 V-146 H${armRight}" fill="none" stroke="${ROPE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-46 0 V-146 H${armRight}" fill="none" stroke="#FFD9A8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
    <ellipse cx="-46" cy="2" rx="14" ry="4" fill="${INK}" opacity=".14"/>`;
}

function fixedPulleyArt() {
  const c = MACHINES.pulley.color;
  const endY = -108;
  return `
    ${frameArt(34)}
    <path d="M0 -146 V-130" stroke="${ROPE}" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(0 -112)">${pulleyWheel(18, c)}</g>
    <path d="M-20 -112 V-48" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-20 -112 A18 18 0 0 1 20 -112" fill="none" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <line data-anim="rope-end" x1="20" y1="-112" x2="20" y2="${endY}" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <g data-anim="effort-handle">
      <circle cx="20" cy="${endY}" r="9" fill="#FF7A59" stroke="${INK}" stroke-width="3"/>
      <path d="M20 ${endY - 4} v8 m0 0 -3.5 -3.5 M20 ${endY + 4} l3.5 -3.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
}

function doublePulleyArt() {
  const c = MACHINES.pulley.color;
  const endY = -108;
  return `
    ${frameArt(46)}
    <path d="M-16 -146 V-127 M22 -146 V-127" stroke="${ROPE}" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(-16 -112)">${pulleyWheel(15, c)}</g>
    <g transform="translate(22 -112)">${pulleyWheel(15, c)}</g>
    <path d="M-31 -112 V-48" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-31 -112 A15 15 0 0 1 -1 -112 H7 A15 15 0 0 1 37 -112" fill="none" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <line data-anim="rope-end" x1="37" y1="-112" x2="37" y2="${endY}" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <g data-anim="effort-handle">
      <circle cx="37" cy="${endY}" r="9" fill="#FF7A59" stroke="${INK}" stroke-width="3"/>
      <path d="M37 ${endY - 4} v8 m0 0 -3.5 -3.5 M37 ${endY + 4} l3.5 -3.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
}

function movablePulleyArt() {
  const c = MACHINES.pulley.color;
  const endY = -108;
  return `
    ${frameArt(46)}
    <path d="M30 -146 V-128" stroke="${ROPE}" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(30 -114)">${pulleyWheel(14, c)}</g>
    <g data-anim="movable-wheel" transform="translate(0 -74)">
      ${pulleyWheel(16, c)}
      <path d="M-16 0 A16 16 0 0 0 16 0" fill="none" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M0 16 V28" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="0" cy="28" r="4" fill="${INK}"/>
    </g>
    <line data-anim="rope-anchor" x1="-16" y1="-146" x2="-16" y2="-74" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <line data-anim="rope-link" x1="16" y1="-74" x2="16" y2="-114" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M16 -114 A14 14 0 0 1 44 -114" fill="none" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <line data-anim="rope-end" x1="44" y1="-114" x2="44" y2="${endY}" stroke="${ROPE}" stroke-width="3.5" stroke-linecap="round"/>
    <g data-anim="effort-handle">
      <circle cx="44" cy="${endY}" r="9" fill="#FF7A59" stroke="${INK}" stroke-width="3"/>
      <path d="M44 ${endY - 4} v8 m0 0 -3.5 -3.5 M44 ${endY + 4} l3.5 -3.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
}

function wheelArt(r, c) {
  return `<g data-anim="wheel">
      <circle cx="0" cy="0" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="0" cy="0" r="${(r * 0.5).toFixed(1)}" fill="${c}"/>
      <circle cx="0" cy="0" r="3.2" fill="#fff"/>
      <path d="M0 ${-r + 3} V${r - 3} M${-r + 3} 0 H${r - 3}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>
    </g>`;
}

function wheelAxleArt(configId) {
  const c = MACHINES['wheel-axle'].color;
  const soft = MACHINES['wheel-axle'].soft;
  const r = configId === 'small' ? 12 : 16;
  const wy = -r;
  return `
    <ellipse cx="0" cy="2" rx="46" ry="5" fill="${INK}" opacity=".12"/>
    <g data-anim="cart">
      <path d="M-30 -15 H30" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <rect x="-44" y="-42" width="88" height="17" rx="6" fill="${soft}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M-34 -33 h68" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
      <g transform="translate(-28 ${wy})">${wheelArt(r, c)}</g>
      <g transform="translate(28 ${wy})">${wheelArt(r, c)}</g>
    </g>`;
}

function wedgeArt(configId) {
  const c = MACHINES.wedge.color;
  const soft = MACHINES.wedge.soft;
  const wide = configId === 'wide';
  const base = wide ? 68 : 80;
  const tall = wide ? 50 : 44;
  const half = base / 2;
  return `
    <g data-anim="wedge">
      <path d="M${-half} 0 L${half} 0 L${half} ${-tall} Z" fill="${soft}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M${-half} 0 L${half} ${-tall}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>
      <path d="M${half - 8} ${-tall + 4} v${tall - 10}" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    </g>`;
}

function screwArt(configId) {
  const c = MACHINES.screw.color;
  const soft = MACHINES.screw.soft;
  let threads = '';
  for (let y = -130; y <= -18; y += 14) {
    threads += `<path d="M-8 ${y} H8" stroke="${c}" stroke-width="2.8" stroke-linecap="round"/>`;
  }
  return `
    <ellipse cx="0" cy="2" rx="42" ry="5" fill="${INK}" opacity=".12"/>
    <rect x="-40" y="-10" width="80" height="10" rx="4" fill="${soft}" stroke="${INK}" stroke-width="3.2"/>
    <rect x="-8" y="-140" width="16" height="132" rx="4" fill="#F7F4FF" stroke="${INK}" stroke-width="3.2"/>
    <g data-anim="screw-threads">${threads}</g>
    <g transform="translate(0 -146)">
      <g data-anim="screw-rotor">
        <path d="M-32 0 H32" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="-32" cy="0" r="7" fill="${c}" stroke="${INK}" stroke-width="3"/>
        <circle cx="32" cy="0" r="7" fill="${c}" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="0" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/>
      </g>
    </g>
    <g data-anim="screw-platform">
      <rect x="-32" y="-50" width="64" height="11" rx="5" fill="${soft}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M-22 -39 v7 M22 -39 v7" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".65"/>
    </g>`;
}

/** Local-coordinate SVG art for a part at rest (origin = ground centre of the part). */
export function partArt(partId, configId) {
  switch (partId) {
    case 'ramp': return rampArt(configId);
    case 'lever': return leverArt(configId);
    case 'pulley-fixed': return fixedPulleyArt();
    case 'pulley-double': return doublePulleyArt();
    case 'pulley-movable': return movablePulleyArt();
    case 'wheel-axle': return wheelAxleArt(configId);
    case 'wedge': return wedgeArt(configId);
    case 'screw': return screwArt(configId);
    default: return '';
  }
}

const ICON_SETUP = {
  ramp: { tx: 24, ty: 39, s: 0.3 },
  lever: { tx: 24, ty: 40, s: 0.3 },
  'pulley-fixed': { tx: 22, ty: 43, s: 0.27 },
  'pulley-double': { tx: 22, ty: 43, s: 0.26 },
  'pulley-movable': { tx: 22, ty: 43, s: 0.26 },
  'wheel-axle': { tx: 24, ty: 39, s: 0.42 },
  wedge: { tx: 24, ty: 41, s: 0.42 },
  screw: { tx: 24, ty: 43, s: 0.27 },
};

/** Small tray icon drawn in code. */
export function partIcon(partId, { size = 46 } = {}) {
  const def = PARTS[partId];
  if (!def) return '';
  const meta = MACHINES[def.machine];
  const setup = ICON_SETUP[partId] || { tx: 24, ty: 40, s: 0.3 };
  const configForIcon = partId === 'wedge' ? 'wide' : def.defaultConfig;
  const art = partArt(partId, configForIcon);
  return `<svg class="lab-part-icon" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <rect x="1.5" y="1.5" width="45" height="45" rx="14" fill="${meta.soft}"/>
    <g transform="translate(${setup.tx} ${setup.ty}) scale(${setup.s})">${art}</g>
  </svg>`;
}

/* ---------- Frame animation ---------- */

const round = (n) => Math.round(n * 100) / 100;

/**
 * Show a placed part at animation progress p (0 = rest, 1 = end of its move).
 * `group` is the <g data-uid="..."> element in the stage SVG.
 */
export function applyPartFrame(group, part, p) {
  if (!group) return;
  const k = Math.max(0, Math.min(1, Number(p) || 0));
  const all = (name) => Array.from(group.querySelectorAll(`[data-anim="${name}"]`));
  switch (part.partId) {
    case 'lever': {
      const pivotX = leverPivotX(part.config);
      const angle = LEVER_TIP_DEG * k;
      all('lever-beam').forEach((el) => el.setAttribute('transform', `rotate(${round(angle)} ${pivotX} ${LEVER_ARM_Y})`));
      const rad = (angle * Math.PI) / 180;
      const dx = LEVER_HALF - pivotX;
      const lx = pivotX + dx * Math.cos(rad);
      const ly = LEVER_ARM_Y + dx * Math.sin(rad);
      all('lever-weight').forEach((el) => el.setAttribute('transform', `translate(${round(lx - LEVER_HALF)} ${round(ly - LEVER_ARM_Y)})`));
      break;
    }
    case 'pulley-fixed':
    case 'pulley-double': {
      const drop = PULLEY_DROP[part.partId] || 40;
      all('pulley-wheel').forEach((el) => el.setAttribute('transform', `rotate(${round(k * 200)})`));
      all('rope-end').forEach((el) => el.setAttribute('y2', String(round(-108 + drop * k))));
      all('effort-handle').forEach((el) => el.setAttribute('transform', `translate(0 ${round(drop * k)})`));
      break;
    }
    case 'pulley-movable': {
      const drop = PULLEY_DROP['pulley-movable'];
      const wy = -74 - PULLEY_RISE * k;
      all('pulley-wheel').forEach((el) => el.setAttribute('transform', `rotate(${round(k * 200)})`));
      all('movable-wheel').forEach((el) => el.setAttribute('transform', `translate(0 ${round(-PULLEY_RISE * k)})`));
      all('rope-anchor').forEach((el) => el.setAttribute('y2', String(round(wy))));
      all('rope-link').forEach((el) => el.setAttribute('y1', String(round(wy))));
      all('rope-end').forEach((el) => el.setAttribute('y2', String(round(-108 + drop * k))));
      all('effort-handle').forEach((el) => el.setAttribute('transform', `translate(0 ${round(drop * k)})`));
      break;
    }
    case 'wheel-axle': {
      all('cart').forEach((el) => el.setAttribute('transform', `translate(${round(CART_TRAVEL * k)} 0)`));
      const deg = (CART_TRAVEL * k * 180) / (16 * Math.PI);
      all('wheel').forEach((el) => el.setAttribute('transform', `rotate(${round(deg)})`));
      break;
    }
    case 'wedge': {
      all('wedge').forEach((el) => el.setAttribute('transform', `translate(${round(WEDGE_REST + WEDGE_SLIDE * k)} 0)`));
      break;
    }
    case 'screw': {
      const turns = SCREW_TURNS[part.config] || 2;
      all('screw-rotor').forEach((el) => el.setAttribute('transform', `rotate(${round(k * turns * 360)})`));
      all('screw-platform').forEach((el) => el.setAttribute('transform', `translate(0 ${round(-SCREW_RISE * k)})`));
      all('screw-threads').forEach((el) => el.setAttribute('transform', `translate(0 ${round(-((k * turns * 14) % 14))})`));
      break;
    }
    default:
      break;
  }
}
