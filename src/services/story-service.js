const modules = import.meta.glob('../data/stories/*/story.json');

const requiredFields = [
  'id',
  'title',
  'category',
  'description',
  'objective',
  'duration',
  'availability',
  'cover',
  'intro',
  'origins',
  'traits',
  'ageRange',
];

let cache = null;

function validateStory(story) {
  if (!story || typeof story !== 'object') {
    throw new Error('Uma história foi carregada em formato inválido.');
  }

  const missing = requiredFields.filter((field) => {
    const value = story[field];
    if (Array.isArray(value)) return value.length === 0;
    return value === undefined || value === null || value === '';
  });

  if (missing.length) {
    throw new Error(`A história "${story.id ?? 'sem id'}" está incompleta: ${missing.join(', ')}.`);
  }

  if (!['available', 'coming-soon', 'locked'].includes(story.availability)) {
    throw new Error(`A história "${story.id}" tem um status de disponibilidade inválido.`);
  }

  if (!Array.isArray(story.intro) || story.intro.some((paragraph) => typeof paragraph !== 'string')) {
    throw new Error(`A história "${story.id}" precisa ter uma introdução em parágrafos.`);
  }

  const { min, max } = story.ageRange;
  if (!Number.isInteger(min) || !Number.isInteger(max) || min < 1 || min > max) {
    throw new Error(`A história "${story.id}" tem um intervalo de idade inválido.`);
  }

  return story;
}

async function loadAll() {
  const entries = await Promise.all(
    Object.entries(modules).map(async ([path, loader]) => {
      try {
        const module = await loader();
        return validateStory(module.default);
      } catch (error) {
        console.error(`Não foi possível carregar ${path}:`, error);
        return null;
      }
    }),
  );

  return entries
    .filter(Boolean)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export async function listStories() {
  if (!cache) {
    cache = loadAll().catch((error) => {
      cache = null;
      throw error;
    });
  }
  return cache;
}

export async function getStory(id) {
  const stories = await listStories();
  return stories.find((story) => story.id === id) ?? null;
}

export function isStoryPlayable(story) {
  return story?.availability === 'available';
}

export function describeAvailability(story) {
  if (story.availability === 'available') return 'Disponível';
  if (story.availability === 'coming-soon') return 'Em breve';
  return 'Bloqueada';
}
