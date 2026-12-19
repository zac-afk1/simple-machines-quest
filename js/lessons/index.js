// Lesson registry. Each machine owns one lesson file with its text, quiz and SVG art.

import lever from './lever.js';
import leverClasses from './lever-classes.js';
import pulley from './pulley.js';
import pulleyTypes from './pulley-types.js';
import wheelAxle from './wheel-axle.js';
import wheelGears from './wheel-gears.js';
import inclinedPlane from './inclined-plane.js';
import rampSlopes from './ramp-slopes.js';
import wedge from './wedge.js';
import wedgeHold from './wedge-hold.js';
import screw from './screw.js';
import screwThreads from './screw-threads.js';

export const LESSONS = [
  lever,
  leverClasses,
  pulley,
  pulleyTypes,
  wheelAxle,
  wheelGears,
  inclinedPlane,
  rampSlopes,
  wedge,
  wedgeHold,
  screw,
  screwThreads,
];

// Make sure every lesson knows which machine it belongs to.
for (const lesson of LESSONS) {
  if (!lesson.machineId) lesson.machineId = lesson.id;
}

export const LESSON_MAP = Object.fromEntries(LESSONS.map((lesson) => [lesson.id, lesson]));

export function getLesson(id) {
  return LESSON_MAP[id] || null;
}

export function getNextLessonId(id) {
  const index = LESSONS.findIndex((lesson) => lesson.id === id);
  if (index === -1 || index === LESSONS.length - 1) return null;
  return LESSONS[index + 1].id;
}

/** Pick the first lesson that the kid has not finished yet. */
export function getNextLesson(profile) {
  return LESSONS.find((lesson) => !profile?.lessons?.[lesson.id]?.completed) || null;
}

/** Lessons that belong to one machine, in lesson order. */
export function getMachineLessons(machineId) {
  return LESSONS.filter((lesson) => lesson.machineId === machineId);
}

/** The lesson that must be finished before this one opens. First lessons return null. */
export function getLessonUnlockRequirement(lessonId) {
  const lesson = LESSON_MAP[lessonId];
  if (!lesson) return null;
  const series = LESSONS.filter((item) => item.machineId === lesson.machineId);
  const index = series.findIndex((item) => item.id === lessonId);
  return index > 0 ? series[index - 1] : null;
}

/** First lessons are always open. A new lesson opens after the first lesson of its machine. */
export function isLessonUnlocked(profile, lessonId) {
  const prev = getLessonUnlockRequirement(lessonId);
  return !prev || !!profile?.lessons?.[prev.id]?.completed;
}

/** True when a profile has finished at least one lesson for a machine. */
export function hasCompletedMachineLesson(profile, machineId) {
  return getMachineLessons(machineId).some((lesson) => !!profile?.lessons?.[lesson.id]?.completed);
}
