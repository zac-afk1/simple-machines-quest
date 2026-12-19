// Shared registry for the six simple machines.
// Safe to import from any area: this file has no side effects and no DOM access.

export const MACHINE_ORDER = [
  'lever',
  'pulley',
  'wheel-axle',
  'inclined-plane',
  'wedge',
  'screw',
];

export const MACHINES = {
  lever: {
    id: 'lever',
    name: 'Lever',
    shortName: 'Lever',
    color: '#F2793B',
    soft: '#FFE5D6',
    dark: '#B94E1B',
    tagline: 'Tip, pry, and balance on a pivot.',
  },
  pulley: {
    id: 'pulley',
    name: 'Pulley',
    shortName: 'Pulley',
    color: '#2F8BEF',
    soft: '#DCECFF',
    dark: '#1B5FAB',
    tagline: 'A wheel and rope that change direction.',
  },
  'wheel-axle': {
    id: 'wheel-axle',
    name: 'Wheel and Axle',
    shortName: 'Wheel + axle',
    color: '#12B394',
    soft: '#D3F6EE',
    dark: '#0A7A64',
    tagline: 'Roll heavy things with less push.',
  },
  'inclined-plane': {
    id: 'inclined-plane',
    name: 'Inclined Plane',
    shortName: 'Ramp',
    color: '#E89B12',
    soft: '#FFF0CC',
    dark: '#A66A00',
    tagline: 'A gentle slope makes lifting easier.',
  },
  wedge: {
    id: 'wedge',
    name: 'Wedge',
    shortName: 'Wedge',
    color: '#E7528E',
    soft: '#FFE0ED',
    dark: '#A62D61',
    tagline: 'A pushing pair of slopes that splits things.',
  },
  screw: {
    id: 'screw',
    name: 'Screw',
    shortName: 'Screw',
    color: '#7C5CE6',
    soft: '#EBE4FF',
    dark: '#5236AE',
    tagline: 'A wrapped slope that grips and lifts.',
  },
};

export const MACHINE_LIST = MACHINE_ORDER.map((id) => MACHINES[id]);

export function machineName(id) {
  return MACHINES[id]?.name || id;
}
