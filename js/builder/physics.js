// Builder physics. Pure functions only: no DOM, no state, no audio.
// The kid's load moves 1 metre. Every machine either multiplies the force
// (mechanical advantage) or leaves it the same, and the effort travels
// proportionally farther. Real simple-machine ratios are used:
//   lever      MA = effort arm / load arm (1x, 2x, 3x)
//   pulley     fixed pulley MA = 1 (direction only), movable pulley MA = 2
//   wheel/axle MA = wheel radius / axle radius (2x, 3x)
//   ramp       MA = ramp length / height = 1 / sin(angle) (45, 30, 20 degrees)
//   wedge      MA = wedge length / wedge width (2x, 4x)
//   screw      MA = effort travel per turn / pitch (3x, 6x)

export const MAX_MACHINES = 3;
export const LOAD_OPTIONS = [10, 20, 30, 40];
export const MIN_EFFORT = 1;
export const MAX_EFFORT = 20;

export const EFFORT_TYPES = [
  {
    id: 'push',
    label: 'Push',
    icon: 'next',
    action: 'Push!',
    verb: 'push',
    noun: 'push',
    blurb: 'Give the contraption a steady push.',
  },
  {
    id: 'pull',
    label: 'Pull',
    icon: 'back',
    action: 'Pull!',
    verb: 'pull',
    noun: 'pull',
    blurb: 'Give the contraption a steady pull.',
  },
  {
    id: 'weight',
    label: 'Weight',
    icon: 'weight',
    action: 'Drop the weight!',
    verb: 'weight',
    noun: 'weight',
    blurb: 'Let a hanging weight do the pulling.',
  },
];

export const EFFORT_MAP = Object.fromEntries(EFFORT_TYPES.map((e) => [e.id, e]));

export function rampMA(angleDeg) {
  return 1 / Math.sin((angleDeg * Math.PI) / 180);
}

export const MACHINE_CONFIGS = {
  lever: [
    { id: 'middle', label: 'Middle', ma: 1, fact: 'Fulcrum in the middle: balanced, with a 1× boost.' },
    { id: 'near-load', label: 'Near load', ma: 2, fact: 'Fulcrum near the load: 2× boost. Push half as hard, move twice as far.' },
    { id: 'very-near', label: 'Very near', ma: 3, fact: 'Fulcrum very near the load: 3× boost. Push one third as hard, move three times as far.' },
  ],
  pulley: [
    { id: 'fixed', label: 'Fixed', ma: 1, fact: 'Fixed pulley: changes direction only. Same push, same rope length.' },
    { id: 'movable', label: 'Movable', ma: 2, fact: 'Movable pulley: half the push, but you pull the rope twice as far.' },
  ],
  'wheel-axle': [
    { id: 'small', label: 'Small wheel', ma: 2, fact: 'Small wheel turning the axle: 2× boost.' },
    { id: 'big', label: 'Big wheel', ma: 3, fact: 'Big wheel turning a small axle: 3× boost.' },
  ],
  'inclined-plane': [
    { id: 'steep', label: 'Steep', angle: 45, ma: rampMA(45), fact: 'Steep 45° ramp: a short path, but you push harder.' },
    { id: 'medium', label: 'Medium', angle: 30, ma: rampMA(30), fact: 'Medium 30° ramp: half the push of straight lifting, over 2 m.' },
    { id: 'gentle', label: 'Gentle', angle: 20, ma: rampMA(20), fact: 'Gentle 20° ramp: about one third of the push, over 2.9 m.' },
  ],
  wedge: [
    { id: 'wide', label: 'Wide', ma: 2, fact: 'Short, wide wedge: 2× splitting force.' },
    { id: 'sharp', label: 'Sharp', ma: 4, fact: 'Long, sharp wedge: 4× splitting force.' },
  ],
  screw: [
    { id: 'wide-thread', label: 'Wide thread', ma: 3, fact: 'Wide thread: 3× turning boost, with fewer turns.' },
    { id: 'fine-thread', label: 'Fine thread', ma: 6, fact: 'Fine thread: 6× turning boost, but more turns.' },
  ],
};

export function getConfigs(type) {
  return MACHINE_CONFIGS[type] || [];
}

export function defaultConfigId(type) {
  const list = getConfigs(type);
  return list.length ? list[list.length - 1].id : null;
}

export function getConfig(type, configId) {
  const list = getConfigs(type);
  if (!list.length) return null;
  return list.find((c) => c.id === configId) || list[list.length - 1];
}

/** Fill in missing configs and drop unknown machines. Keeps the first MAX_MACHINES. */
export function normalizeMachines(machines = []) {
  return (Array.isArray(machines) ? machines : [])
    .filter((m) => m && MACHINE_CONFIGS[m.type])
    .slice(0, MAX_MACHINES)
    .map((m) => ({ type: m.type, config: getConfig(m.type, m.config).id }));
}

/** Make one machine part with its default setup. */
export function makeMachine(type) {
  return { type, config: defaultConfigId(type) };
}

export function machineMA(type, configId) {
  const config = getConfig(type, configId);
  return config ? config.ma : 1;
}

/**
 * Work out whether the effort can move the load through the machine chain.
 * Machines are applied in order from the effort side to the load side.
 * For each machine: force is multiplied by MA going toward the load.
 */
export function computeContraption({ machines = [], loadN = 20, effortN = 10, effortType = 'push' } = {}) {
  const clean = normalizeMachines(machines);
  const load = Math.max(0.1, Number(loadN) || 20);
  let effort = Math.max(0, Number(effortN) || 0);
  let needed = load;
  const reversed = [];

  for (let i = clean.length - 1; i >= 0; i -= 1) {
    const machine = clean[i];
    const config = getConfig(machine.type, machine.config);
    const ma = config.ma;
    const input = needed / ma;
    reversed.unshift({
      index: i,
      type: machine.type,
      config: config.id,
      configLabel: config.label,
      fact: config.fact,
      ma,
      effortInN: input,
      effortOutN: needed,
    });
    needed = input;
  }

  const steps = reversed.map((step, index) => ({ ...step, index }));
  const totalMA = load / needed;
  const success = effort + 1e-9 >= needed;
  const effortDistanceM = totalMA; // metres of effort travel for 1 metre of crate travel
  return {
    machines: clean,
    loadN: load,
    effortN: effort,
    effortType: EFFORT_MAP[effortType] ? effortType : 'push',
    steps,
    totalMA,
    effortNeededN: needed,
    success,
    effortDistanceM,
    loadDistanceM: 1,
  };
}

/** Add one machine to the end of the chain if there is room. Returns a new array. */
export function addMachine(machines, type) {
  const clean = normalizeMachines(machines);
  if (clean.length >= MAX_MACHINES || !MACHINE_CONFIGS[type]) return clean;
  return [...clean, makeMachine(type)];
}

export function removeMachineAt(machines, index) {
  return normalizeMachines(machines).filter((_, i) => i !== index);
}

export function setMachineConfig(machines, index, configId) {
  return normalizeMachines(machines).map((m, i) =>
    i === index ? { type: m.type, config: getConfig(m.type, configId).id } : m,
  );
}

/* ---------- Friendly number formatting ---------- */

function trimZero(text) {
  return text.replace(/\.0$/, '');
}

/**
 * Friendly force text, rounded UP so "needs X N" never claims a force that
 * fails. 20 -> "20 N", 6.666 -> "6.7 N", 13.333 -> "13.4 N", 0.285 -> "0.29 N".
 */
export function formatNewtons(value) {
  const n = Math.max(0, Number(value) || 0);
  if (Math.abs(n - Math.round(n)) < 1e-6) return `${Math.round(n)} N`;
  const ceilTo = (factor) => Math.ceil(n * factor - 1e-9) / factor;
  if (n >= 1) return `${trimZero(ceilTo(10).toFixed(1))} N`;
  return `${trimZero(ceilTo(100).toFixed(2))} N`;
}

/** 3 -> "3×", 2.9238 -> "2.9×", 1.414 -> "1.4×". */
export function formatBoost(value) {
  const n = Number(value) || 1;
  if (Math.abs(n - Math.round(n)) < 0.05) return `${Math.round(n)}×`;
  return `${trimZero(n.toFixed(1))}×`;
}

/** 1 -> "1 m", 2.9238 -> "2.9 m". */
export function formatDistance(value) {
  const n = Number(value) || 1;
  if (Math.abs(n - Math.round(n)) < 0.05) return `${Math.round(n)} m`;
  return `${trimZero(n.toFixed(1))} m`;
}

export function effortTypeMeta(effortType) {
  return EFFORT_MAP[effortType] || EFFORT_TYPES[0];
}
