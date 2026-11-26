import { validateEndingSet, validateSceneGraph } from './chapter-engine.js';

const chapterModules = import.meta.glob('../data/stories/*/chapters/*.json');
const characterModules = import.meta.glob('../data/stories/*/characters.json');
const endingModules = import.meta.glob('../data/stories/*/endings/endings.json');
const consequenceModules = import.meta.glob('../data/stories/*/consequences.json');

const cache = new Map();

function cached(key, factory) {
  if (!cache.has(key)) {
    const promise = factory().catch((error) => {
      cache.delete(key);
      throw error;
    });
    cache.set(key, promise);
  }
  return cache.get(key);
}

function chapterPath(storyId, chapterId) {
  return `../data/stories/${storyId}/chapters/${chapterId}.json`;
}

function charactersPath(storyId) {
  return `../data/stories/${storyId}/characters.json`;
}

function endingsPath(storyId) {
  return `../data/stories/${storyId}/endings/endings.json`;
}

function consequencesPath(storyId) {
  return `../data/stories/${storyId}/consequences.json`;
}

export async function getCharacters(storyId) {
  return cached(`characters:${storyId}`, async () => {
    const loader = characterModules[charactersPath(storyId)];
    if (!loader) {
      throw new Error(`Os personagens da história "${storyId}" não foram encontrados.`);
    }

    const module = await loader();
    const data = module.default;
    if (!data || !Array.isArray(data.characters) || data.characters.length === 0) {
      throw new Error(`Os personagens da história "${storyId}" estão em formato inválido.`);
    }

    for (const character of data.characters) {
      if (!character?.id || !character?.name) {
        throw new Error(`Há um personagem sem id ou nome na história "${storyId}".`);
      }
    }

    return data.characters;
  });
}

export async function getChapter(storyId, chapterId) {
  return cached(`chapter:${storyId}:${chapterId}`, async () => {
    const loader = chapterModules[chapterPath(storyId, chapterId)];
    if (!loader) return null;

    const module = await loader();
    const chapter = module.default;
    const characters = await getCharacters(storyId);

    validateSceneGraph(chapter, {
      characterIds: characters.map((character) => character.id),
      title: `capítulo ${chapter?.number ?? chapterId}`,
    });

    return chapter;
  });
}

export async function getConsequences(storyId) {
  return cached(`consequences:${storyId}`, async () => {
    const loader = consequenceModules[consequencesPath(storyId)];
    if (!loader) return null;

    const module = await loader();
    return module.default;
  });
}

export async function getEndings(storyId) {
  return cached(`endings:${storyId}`, async () => {
    const loader = endingModules[endingsPath(storyId)];
    if (!loader) {
      throw new Error(`Os finais da história "${storyId}" não foram encontrados.`);
    }

    const module = await loader();
    const data = module.default;
    const characters = await getCharacters(storyId);

    const consequences = await getConsequences(storyId);
    const flagIds = consequences?.flags ? Object.keys(consequences.flags) : [];

    validateEndingSet(data, {
      characterIds: characters.map((character) => character.id),
      flagIds,
    });

    return data;
  });
}

export function clearChapterCache() {
  cache.clear();
}
