import { readStorage, writeStorage, removeStorage } from '../utils/storage.js';

const KEY = 'run';
const VERSION = 1;

function uniqueStrings(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item) => typeof item === 'string' && item))];
}

function sanitize(value) {
  if (!value || typeof value !== 'object' || value.version !== VERSION) return null;
  if (typeof value.storyId !== 'string' || !value.storyId) return null;

  return {
    version: VERSION,
    storyId: value.storyId,
    chapterId: typeof value.chapterId === 'string' && value.chapterId ? value.chapterId : 'chapter-01',
    sceneId: typeof value.sceneId === 'string' && value.sceneId ? value.sceneId : null,
    lineIndex: Number.isInteger(value.lineIndex) && value.lineIndex >= 0 ? value.lineIndex : 0,
    flags: uniqueStrings(value.flags),
    choices: uniqueStrings(value.choices),
    visitedScenes: uniqueStrings(value.visitedScenes),
    completedChapters: uniqueStrings(value.completedChapters),
    nextChapterId: typeof value.nextChapterId === 'string' && value.nextChapterId ? value.nextChapterId : null,
    chapterComplete: value.chapterComplete === true,
    endingId: typeof value.endingId === 'string' && value.endingId ? value.endingId : null,
    endingComplete: value.endingComplete === true,
    startedAt: typeof value.startedAt === 'string' ? value.startedAt : new Date().toISOString(),
    updatedAt: typeof value.updatedAt === 'string' ? value.updatedAt : new Date().toISOString(),
  };
}

export function getRun(storyId = null) {
  const run = sanitize(readStorage(KEY, null));
  if (!run) return null;
  if (storyId && run.storyId !== storyId) return null;
  return run;
}

export function hasRun(storyId = null) {
  return Boolean(getRun(storyId));
}

export function saveRun(run) {
  const payload = sanitize({ ...run, version: VERSION, updatedAt: new Date().toISOString() });
  if (!payload) return null;
  writeStorage(KEY, payload);
  return payload;
}

export function startRun(storyId, chapterId = 'chapter-01') {
  const now = new Date().toISOString();
  return saveRun({
    version: VERSION,
    storyId,
    chapterId,
    sceneId: null,
    lineIndex: 0,
    flags: [],
    choices: [],
    visitedScenes: [],
    completedChapters: [],
    nextChapterId: null,
    chapterComplete: false,
    endingId: null,
    endingComplete: false,
    startedAt: now,
    updatedAt: now,
  });
}

export function updateRun(patch) {
  const current = getRun();
  if (!current) return null;
  return saveRun({ ...current, ...patch });
}

export function recordScene(sceneId, lineIndex, extraFlags = []) {
  const current = getRun();
  if (!current) return null;
  return saveRun({
    ...current,
    sceneId,
    lineIndex,
    flags: uniqueStrings([...current.flags, ...extraFlags]),
    visitedScenes: uniqueStrings([...current.visitedScenes, sceneId]),
  });
}

export function recordChoice(choiceId, flags = []) {
  const current = getRun();
  if (!current) return null;
  return saveRun({
    ...current,
    choices: uniqueStrings([...current.choices, choiceId]),
    flags: uniqueStrings([...current.flags, ...flags]),
  });
}

export function completeChapter(chapterId, nextChapterId = null) {
  const current = getRun();
  if (!current) return null;
  return saveRun({
    ...current,
    chapterComplete: true,
    completedChapters: uniqueStrings([...current.completedChapters, chapterId]),
    nextChapterId,
    sceneId: null,
    lineIndex: 0,
  });
}

export function advanceChapter(chapterId) {
  const current = getRun();
  if (!current) return null;
  return saveRun({
    ...current,
    chapterId,
    sceneId: null,
    lineIndex: 0,
    nextChapterId: null,
    chapterComplete: false,
  });
}

export function setEnding(endingId, startSceneId) {
  const current = getRun();
  if (!current) return null;
  return saveRun({
    ...current,
    endingId,
    endingComplete: false,
    sceneId: startSceneId,
    lineIndex: 0,
    completedChapters: uniqueStrings([...current.completedChapters, 'chapter-06']),
    nextChapterId: null,
    chapterComplete: false,
  });
}

export function completeEnding() {
  const current = getRun();
  if (!current) return null;
  return saveRun({
    ...current,
    endingComplete: true,
    sceneId: null,
    lineIndex: 0,
  });
}

export function clearRun() {
  return removeStorage(KEY);
}

export function getCurrentChapterId(run = getRun()) {
  if (!run) return null;
  if (run.endingId) return 'chapter-06';
  if (run.chapterComplete && run.nextChapterId) return run.nextChapterId;
  return run.chapterId ?? 'chapter-01';
}
