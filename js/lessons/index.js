// Lesson registry. Each machine owns one lesson file with its text, quiz and SVG art.

import lever from './lever.js';
import pulley from './pulley.js';
import wheelAxle from './wheel-axle.js';
import inclinedPlane from './inclined-plane.js';
import wedge from './wedge.js';
import screw from './screw.js';

export const LESSONS = [lever, pulley, wheelAxle, inclinedPlane, wedge, screw];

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
