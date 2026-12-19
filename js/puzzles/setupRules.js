// Pure rules for puzzle setup choices. Used by the puzzle player and by the unit tests.
// A base puzzle has one `slot` and is solved by picking its machine.
// An extra level has a `slots` list: the right machine AND the right spot must be picked.

/** All tappable spots of a puzzle. Base puzzles have one, extra levels can have more. */
export function setupSpots(puzzle) {
  if (Array.isArray(puzzle?.slots) && puzzle.slots.length) return puzzle.slots;
  return puzzle?.slot ? [puzzle.slot] : [];
}

/** True when the puzzle asks the child to choose a setup, not only a machine. */
export function hasSetupChoice(puzzle) {
  return Array.isArray(puzzle?.slots) && puzzle.slots.length > 1;
}

/**
 * Check one try: a machine from the tray and a spot index in the scene.
 * Returns { ok: true, reason: 'solve' } for the right setup, or
 * { ok: false, reason: 'machine' } for the wrong machine, or
 * { ok: false, reason: 'setup', message } for the right machine on a wrong spot.
 */
export function checkSetup(puzzle, machineId, spotIndex = 0) {
  if (!puzzle) return { ok: false, reason: 'machine' };
  const spots = setupSpots(puzzle);
  const index = Number.isInteger(spotIndex) && spotIndex >= 0 && spotIndex < spots.length ? spotIndex : 0;
  const spot = spots[index];
  if (!spot) return { ok: false, reason: 'machine' };
  if (machineId !== puzzle.machineId) return { ok: false, reason: 'machine' };
  if (Array.isArray(puzzle.slots) && puzzle.slots.length) {
    if (!spot.correct) {
      return { ok: false, reason: 'setup', message: spot.fail || puzzle.wrongSetup || puzzle.hint };
    }
    return { ok: true, reason: 'solve' };
  }
  return { ok: true, reason: 'solve' };
}
