// Contraption Lab challenges: 8 goals with a star rating.
// Pure functions only. The force math comes from physics.js.

import { computeContraption, effortTypeMeta, formatNewtons } from './physics.js';
import { partToMachine } from './parts.js';

function starWords(stars) {
  if (stars >= 3) return 'Three stars!';
  if (stars === 2) return 'Two stars!';
  return 'One star!';
}

const MACHINE_NOUN = {
  lever: 'lever',
  pulley: 'pulley',
  'wheel-axle': 'wheels on an axle',
  'inclined-plane': 'ramp',
  wedge: 'wedge',
  screw: 'screw lift',
};

export const CHALLENGES = [
  {
    id: 'ramp-rescue',
    title: 'Ramp Rescue',
    goalType: 'move',
    goal: 'Slide the 20 N crate to the flag with a push of 10 N or less. Use a ramp.',
    hint: 'A gentle ramp needs less push than a steep one. Lower your push to 7 N for 3 stars.',
    loadN: 20,
    effortType: 'push',
    effortN: 10,
    requireTypes: ['inclined-plane'],
    needText: 'This challenge needs a ramp. Drag a ramp onto the stage.',
    threeStar: 7,
    twoStar: 10,
    passText: (stars) => `The ramp turned your small push into a big slide. ${starWords(stars)}`,
  },
  {
    id: 'shelf-lift',
    title: 'Shelf Lift',
    goalType: 'lift',
    goal: 'Lift the 30 N crate to the shelf with a pull of 10 N. Use 6 N or less for 3 stars.',
    hint: 'A fine-thread screw lift gives a 6× boost. A lever with the fulcrum very near the load gives 3×.',
    loadN: 30,
    effortType: 'pull',
    effortN: 10,
    requireTypes: [],
    needText: 'Drag a lifting machine onto the stage first.',
    threeStar: 6,
    twoStar: 10,
    passText: (stars) => `The crate is on the shelf! Less pull, more height. ${starWords(stars)}`,
  },
  {
    id: 'five-metre-roll',
    title: 'Five-Metre Roll',
    goalType: 'move',
    goal: 'Move the 40 N cart 5 metres with a push of 10 N. Use 7 N or less for 3 stars. Use wheels on an axle.',
    hint: 'Big wheels give 3×. Add a movable pulley for 2× more, then lower your push to 7 N.',
    loadN: 40,
    effortType: 'push',
    effortN: 10,
    requireTypes: ['wheel-axle'],
    needText: 'This challenge needs wheels on an axle. Drag the wheels onto the stage.',
    threeStar: 7,
    twoStar: 10,
    passText: (stars) => `The wheels rolled the heavy cart 5 metres. ${starWords(stars)}`,
  },
  {
    id: 'over-the-wall',
    title: 'Over the Wall',
    goalType: 'over-wall',
    goal: 'Get the 40 N crate over the wall with a push of 10 N. Use 8 N or less for 3 stars. Use a wedge.',
    hint: 'A sharp wedge gives 4×. Add a movable pulley for 2× more, then lower your push to 8 N.',
    loadN: 40,
    effortType: 'push',
    effortN: 10,
    requireTypes: ['wedge'],
    needText: 'This challenge needs a wedge. Drag the wedge onto the stage.',
    threeStar: 8,
    twoStar: 10,
    passText: (stars) => `The wedge lifted the crate up and over the wall. ${starWords(stars)}`,
  },
  {
    id: 'heavy-lever',
    title: 'Heavy Lever',
    goalType: 'lift',
    goal: 'Tip the lever to lift the 40 N crate with a weight. Use 10 N or less. Use 7 N or less for 3 stars. Use a lever.',
    hint: 'The lever with the fulcrum very near the load gives 3×. Add a movable pulley for 6× in total.',
    loadN: 40,
    effortType: 'weight',
    effortN: 10,
    requireTypes: ['lever'],
    needText: 'This challenge needs a lever. Drag the lever onto the stage.',
    threeStar: 7,
    twoStar: 10,
    passText: (stars) => `The heavy weight tipped the lever and lifted the crate. ${starWords(stars)}`,
  },
  {
    id: 'screw-lift',
    title: 'Screw Lift',
    goalType: 'lift',
    goal: 'Lift the 40 N crate with a screw lift using 8 N or less. Use 7 N or less for 3 stars.',
    hint: 'A fine thread gives 6×. A wide thread only gives 3×, which is not enough for 40 N.',
    loadN: 40,
    effortType: 'pull',
    effortN: 8,
    requireTypes: ['screw'],
    needText: 'This challenge needs a screw lift. Drag the screw lift onto the stage.',
    threeStar: 7,
    twoStar: 8,
    passText: (stars) => `The screw turned slowly and lifted the crate a lot. ${starWords(stars)}`,
  },
  {
    id: 'pulley-power',
    title: 'Pulley Power',
    goalType: 'lift',
    goal: 'Lift the 40 N crate with a pulley and a pull of 20 N or less. Use 10 N or less for 3 stars.',
    hint: 'One movable pulley gives 2×. Two movable pulleys give 4×, so 10 N is enough.',
    loadN: 40,
    effortType: 'pull',
    effortN: 20,
    requireTypes: ['pulley'],
    needText: 'This challenge needs a pulley. Drag a pulley onto the stage.',
    threeStar: 10,
    twoStar: 20,
    passText: (stars) => `The pulley lifted the crate. More rope, less pull! ${starWords(stars)}`,
  },
  {
    id: 'chain-reaction',
    title: 'Chain Reaction',
    goalType: 'lift',
    goal: 'Lift the 40 N crate with just 1 N! Chain three machines together. A 60× boost earns 3 stars.',
    hint: 'Try a fine-thread screw lift (6×), a sharp wedge (4×) and a gentle ramp (2.9×). That is 70×!',
    loadN: 40,
    effortType: 'pull',
    effortN: 1,
    requireTypes: [],
    needText: 'Drag three machines onto the stage.',
    starFn: (result) => (result.totalMA >= 60 ? 3 : 2),
    passText: (stars) => `Your chain of machines lifted the crate with only 1 N. ${starWords(stars)}`,
  },
];

export function getChallenge(id) {
  return CHALLENGES.find((c) => c.id === id) || null;
}

export function challengeIndex(id) {
  return CHALLENGES.findIndex((c) => c.id === id);
}

/**
 * Check a built machine against a challenge.
 * Returns { result, pass, stars, message, missing }.
 */
export function evaluateChallenge(challenge, { parts = [], effortN = 10 } = {}) {
  const machines = parts.map(partToMachine).filter(Boolean);
  const result = computeContraption({
    machines,
    loadN: challenge.loadN,
    effortN,
    effortType: challenge.effortType,
  });
  const meta = effortTypeMeta(challenge.effortType);
  const types = machines.map((m) => m.type);
  const missing = (challenge.requireTypes || []).filter((t) => !types.includes(t));
  const requiredOk = missing.length === 0;
  const pass = !!result.success && requiredOk;

  let stars = 0;
  if (pass) {
    if (typeof challenge.starFn === 'function') stars = challenge.starFn(result, parts);
    else if (effortN <= challenge.threeStar) stars = 3;
    else if (effortN <= challenge.twoStar) stars = 2;
    else stars = 1;
    stars = Math.max(1, Math.min(3, Math.round(stars)));
  }

  let message;
  if (pass) {
    message = challenge.passText(stars, result);
  } else if (!requiredOk) {
    message = challenge.needText || `This challenge needs a ${missing.map((t) => MACHINE_NOUN[t] || t).join(' and a ')}.`;
  } else if (!parts.length) {
    message = 'Drag a part from the tray onto the stage first.';
  } else {
    message = `Your ${formatNewtons(result.effortN)} ${meta.noun} is too weak. The crate needs ${formatNewtons(result.effortNeededN)}. Add a machine, change a setup, or raise your effort.`;
  }

  return { result, pass, stars, message, missing, challenge };
}
