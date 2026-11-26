import { readStorage, writeStorage, removeStorage } from '../utils/storage.js';

const KEY = 'journey';

function isValidJourney(value) {
  return Boolean(
    value &&
      typeof value === 'object' &&
      value.version === 1 &&
      typeof value.storyId === 'string' &&
      value.storyId &&
      value.character &&
      typeof value.character.name === 'string' &&
      value.character.name &&
      Number.isInteger(value.character.age),
  );
}

export function getJourney() {
  const value = readStorage(KEY, null);
  return isValidJourney(value) ? value : null;
}

export function hasJourney() {
  return Boolean(getJourney());
}

export function saveJourney(journey) {
  const payload = {
    ...journey,
    version: 1,
    updatedAt: new Date().toISOString(),
  };
  return {
    persisted: writeStorage(KEY, payload),
    journey: payload,
  };
}

export function clearJourney() {
  return removeStorage(KEY);
}
