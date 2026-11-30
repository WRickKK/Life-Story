import { parseClock } from '../../../../services/loud-engine.js';

function markWhen(line, when) {
  return when && typeof when === 'object' ? { ...line, when } : line;
}

export const n = (text, when) => markWhen({ type: 'narration', text }, when);
export const t = (text, when) =>
  markWhen({ type: 'thought', speaker: 'player', text }, when);
export const d = (speaker, text, when) =>
  markWhen({ type: 'dialogue', speaker, text }, when);
export const m = (speaker, text, when) =>
  markWhen({ type: 'message', speaker, text }, when);

export function c(id, text, next, options = {}) {
  return { id, text, next, ...options };
}

export function s({ id, title, location, time, background, lines, choices, next, match, redirect }) {
  return {
    id,
    title,
    location,
    time,
    at: parseClock(time),
    background,
    lines,
    ...(choices ? { choices } : {}),
    ...(next ? { next } : {}),
    ...(match ? { match } : {}),
    ...(redirect ? { redirect } : {}),
  };
}
