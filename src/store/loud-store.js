import { readStorage, writeStorage, removeStorage } from '../utils/storage.js';
import {
  LOUD_STORY_ID,
  createLoudState,
  sanitizeLoudState,
} from '../services/loud-engine.js';

const KEY = 'loud-run';

export function getLoudRun() {
  return sanitizeLoudState(readStorage(KEY, null));
}

export function hasLoudRun() {
  return Boolean(getLoudRun());
}

export function saveLoudRun(state) {
  const payload = sanitizeLoudState({
    ...state,
    version: 1,
    storyId: LOUD_STORY_ID,
    updatedAt: new Date().toISOString(),
  });
  if (!payload) return null;
  const persisted = writeStorage(KEY, payload);
  return { state: payload, persisted };
}

export function startLoudRun(character = {}) {
  const state = createLoudState(character, Date.now());
  const saved = saveLoudRun(state);
  return saved?.state ?? state;
}

export function updateLoudRun(patch) {
  const current = getLoudRun();
  if (!current) return null;
  const merged = typeof patch === 'function' ? patch(current) : { ...current, ...patch };
  return saveLoudRun(merged)?.state ?? null;
}

export function clearLoudRun() {
  return removeStorage(KEY);
}
