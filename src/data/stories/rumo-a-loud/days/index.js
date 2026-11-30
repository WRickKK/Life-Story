import day01 from './day-01.js';
import day02 from './day-02.js';
import day03 from './day-03.js';
import day04 from './day-04.js';
import day05 from './day-05.js';

export const loudDays = [day01, day02, day03, day04, day05];

export function getLoudDay(dayId) {
  return loudDays.find((day) => day.id === dayId) ?? null;
}

export function getLoudDayByNumber(number) {
  return loudDays.find((day) => day.number === Number(number)) ?? null;
}

export function getLoudScene(day, sceneId) {
  if (!day) return null;
  return day.scenes.find((scene) => scene.id === sceneId) ?? null;
}

export default loudDays;
