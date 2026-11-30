import { readStorage, writeStorage, removeStorage } from '../utils/storage.js';
import { LOUD_STORY_ID } from '../services/loud-engine.js';

const KEY = 'loud-journey';

function isValid(value) {
  return Boolean(
    value &&
      typeof value === 'object' &&
      value.version === 1 &&
      value.storyId === LOUD_STORY_ID &&
      value.character &&
      typeof value.character.name === 'string' &&
      value.character.name,
  );
}

export function getLoudJourney() {
  const value = readStorage(KEY, null);
  return isValid(value) ? value : null;
}

export function hasLoudJourney() {
  return Boolean(getLoudJourney());
}

export function saveLoudJourney(journey) {
  const payload = {
    ...journey,
    version: 1,
    storyId: LOUD_STORY_ID,
    updatedAt: new Date().toISOString(),
  };
  return {
    persisted: writeStorage(KEY, payload),
    journey: payload,
  };
}

export function clearLoudJourney() {
  return removeStorage(KEY);
}
