import { readStorage, writeStorage, removeStorage } from '../utils/storage.js';

const KEY = 'settings';
const textSpeeds = ['slow', 'normal', 'fast', 'instant'];

const prefersReducedMotion =
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

const defaults = {
  textSpeed: 'normal',
  reducedMotion: prefersReducedMotion,
  atmosphere: true,
};

const listeners = new Set();

function sanitize(value) {
  const source = value && typeof value === 'object' ? value : {};
  return {
    textSpeed: textSpeeds.includes(source.textSpeed) ? source.textSpeed : defaults.textSpeed,
    reducedMotion:
      typeof source.reducedMotion === 'boolean' ? source.reducedMotion : defaults.reducedMotion,
    atmosphere: typeof source.atmosphere === 'boolean' ? source.atmosphere : defaults.atmosphere,
  };
}

let current = sanitize(readStorage(KEY, defaults));

export function getSettings() {
  return { ...current };
}

export function getDefaultSettings() {
  return { ...defaults };
}

export function updateSettings(patch) {
  current = sanitize({ ...current, ...patch });
  writeStorage(KEY, current);
  applySettings();
  listeners.forEach((listener) => listener(getSettings()));
  return getSettings();
}

export function resetSettings() {
  current = { ...defaults };
  removeStorage(KEY);
  applySettings();
  listeners.forEach((listener) => listener(getSettings()));
  return getSettings();
}

export function subscribeSettings(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function applySettings() {
  const root = document.documentElement;
  root.dataset.motion = current.reducedMotion ? 'reduced' : 'full';
  root.dataset.atmosphere = current.atmosphere ? 'on' : 'off';
}

export function textSpeedMs(speed = current.textSpeed) {
  return { slow: 56, normal: 32, fast: 16, instant: 0 }[speed] ?? 32;
}

export function getTextSpeedLabel(speed = current.textSpeed) {
  return { slow: 'Lenta', normal: 'Normal', fast: 'Rápida', instant: 'Instantânea' }[speed] ?? 'Normal';
}
