export const ALLOWED_BACKGROUNDS = ['stadium', 'tunnel', 'street', 'home', 'gate', 'locker', 'field'];
export const ALLOWED_LINE_TYPES = ['narration', 'dialogue', 'thought'];

function hasEveryFlag(condition, flags) {
  if (!Array.isArray(condition)) return true;
  return condition.every((flag) => flags.has(flag));
}

function hasAnyFlag(condition, flags) {
  if (!Array.isArray(condition)) return false;
  return condition.some((flag) => flags.has(flag));
}

function hasAnyValue(condition, value) {
  if (!Array.isArray(condition)) return false;
  return condition.includes(value);
}

export function matchesCondition(condition, context = {}) {
  if (!condition || typeof condition !== 'object') return true;

  const flags = new Set(context.flags ?? []);
  const originId = context.originId ?? '';
  const traitIds = context.traitIds ?? [];

  if (condition.flags && !hasEveryFlag(condition.flags, flags)) return false;
  if (condition.anyFlags && !hasAnyFlag(condition.anyFlags, flags)) return false;
  if (condition.notFlags && hasAnyFlag(condition.notFlags, flags)) return false;
  if (condition.origins && !hasAnyValue(condition.origins, originId)) return false;
  if (condition.traits && !condition.traits.some((trait) => traitIds.includes(trait))) return false;

  return true;
}

export function interpolate(text, context = {}) {
  const name = String(context.name ?? context.first ?? 'você');
  const first = String(context.first ?? name.split(/\s+/).filter(Boolean)[0] ?? 'você');
  const values = {
    first,
    name,
    age: String(context.age ?? ''),
    origin: String(context.originName ?? ''),
  };

  return String(text ?? '').replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : match;
  });
}

export function visibleLines(scene, context = {}) {
  const lines = Array.isArray(scene?.lines) ? scene.lines : [];
  return lines.filter((line) => matchesCondition(line.when, context));
}

export function visibleChoices(scene, context = {}) {
  const choices = Array.isArray(scene?.choices) ? scene.choices : [];
  return choices.filter((choice) => matchesCondition(choice.when, context));
}

export function visibleEchoes(container, context = {}) {
  const echoes = Array.isArray(container?.echoes) ? container.echoes : [];
  return echoes.filter((echo) => matchesCondition(echo.when, context));
}

function fail(message) {
  throw new Error(`Estrutura narrativa inválida: ${message}`);
}

function validateLine(line, sceneId, characterIds) {
  if (!line || typeof line !== 'object') fail(`cena "${sceneId}" tem uma linha inválida.`);
  if (!ALLOWED_LINE_TYPES.includes(line.type)) {
    fail(`cena "${sceneId}" tem linha com tipo inválido: ${line.type}.`);
  }
  if (typeof line.text !== 'string' || !line.text.trim()) {
    fail(`cena "${sceneId}" tem uma linha sem texto.`);
  }
  if (line.type === 'dialogue' || line.type === 'thought') {
    if (!line.speaker || !characterIds.has(line.speaker)) {
      fail(`cena "${sceneId}" fala de um personagem desconhecido: ${line.speaker ?? 'sem speaker'}.`);
    }
  }
}

function validateTarget(target, sceneIds, sceneId, label) {
  if (typeof target !== 'string' || !sceneIds.has(target)) {
    fail(`${label} da cena "${sceneId}" aponta para uma cena inexistente: ${target}.`);
  }
}

export function validateSceneGraph(container, { characterIds = [], title = 'conteúdo' } = {}) {
  if (!container || typeof container !== 'object') fail(`${title} não é um objeto.`);
  if (typeof container.id !== 'string' || !container.id.trim()) fail(`${title} sem id.`);
  if (typeof container.title !== 'string' || !container.title.trim()) fail(`${title} sem título.`);
  if (!Array.isArray(container.scenes) || container.scenes.length === 0) {
    fail(`${title} não possui cenas.`);
  }

  const knownCharacters = new Set(characterIds);
  const scenes = container.scenes;
  const sceneIds = new Set();
  const sceneMap = new Map();

  for (const scene of scenes) {
    if (!scene || typeof scene !== 'object') fail(`${title} tem uma cena inválida.`);
    if (typeof scene.id !== 'string' || !scene.id.trim()) fail(`${title} tem uma cena sem id.`);
    if (sceneIds.has(scene.id)) fail(`${title} repete a cena "${scene.id}".`);
    sceneIds.add(scene.id);
    sceneMap.set(scene.id, scene);

    if (typeof scene.title !== 'string' || !scene.title.trim()) {
      fail(`cena "${scene.id}" sem título.`);
    }
    if (typeof scene.location !== 'string' || !scene.location.trim()) {
      fail(`cena "${scene.id}" sem localização.`);
    }
    if (typeof scene.time !== 'string' || !scene.time.trim()) {
      fail(`cena "${scene.id}" sem horário.`);
    }

    if (!scene.background || typeof scene.background !== 'object') {
      fail(`cena "${scene.id}" sem cenário.`);
    }
    if (!ALLOWED_BACKGROUNDS.includes(scene.background.kind)) {
      fail(`cena "${scene.id}" usa cenário desconhecido: ${scene.background.kind}.`);
    }

    if (!Array.isArray(scene.lines) || scene.lines.length === 0) {
      fail(`cena "${scene.id}" não possui texto narrativo.`);
    }
    scene.lines.forEach((line) => validateLine(line, scene.id, knownCharacters));
  }

  for (const scene of scenes) {
    if (scene.next !== undefined) {
      validateTarget(scene.next, sceneIds, scene.id, 'O próximo passo');
    }

    if (scene.choices !== undefined) {
      if (!Array.isArray(scene.choices) || scene.choices.length < 2) {
        fail(`cena "${scene.id}" precisa ter pelo menos duas escolhas.`);
      }
      const choiceIds = new Set();
      for (const choice of scene.choices) {
        if (!choice || typeof choice !== 'object') fail(`cena "${scene.id}" tem escolha inválida.`);
        if (typeof choice.id !== 'string' || !choice.id.trim()) {
          fail(`cena "${scene.id}" tem escolha sem id.`);
        }
        if (choiceIds.has(choice.id)) fail(`cena "${scene.id}" repete a escolha "${choice.id}".`);
        choiceIds.add(choice.id);
        if (typeof choice.text !== 'string' || !choice.text.trim()) {
          fail(`cena "${scene.id}" tem escolha sem texto.`);
        }
        validateTarget(choice.next, sceneIds, scene.id, `A escolha "${choice.id}"`);
        if (!Array.isArray(choice.effects) || choice.effects.some((effect) => typeof effect !== 'string')) {
          fail(`cena "${scene.id}" tem escolha "${choice.id}" com efeitos inválidos.`);
        }
      }
    }
  }

  if (typeof container.start !== 'string' || !sceneIds.has(container.start)) {
    fail(`${title} tem cena inicial inexistente: ${container.start}.`);
  }

  const reachable = new Set();
  const queue = [container.start];
  while (queue.length) {
    const currentId = queue.shift();
    if (reachable.has(currentId)) continue;
    reachable.add(currentId);
    const scene = sceneMap.get(currentId);
    if (!scene) continue;
    if (scene.next) queue.push(scene.next);
    if (Array.isArray(scene.choices)) {
      scene.choices.forEach((choice) => queue.push(choice.next));
    }
  }

  const unreachable = [...sceneIds].filter((id) => !reachable.has(id));
  if (unreachable.length) {
    fail(`${title} tem cenas inalcançáveis: ${unreachable.join(', ')}.`);
  }

  const hasTerminal = scenes.some((scene) => !scene.next && !scene.choices);
  if (!hasTerminal) fail(`${title} não possui uma cena de encerramento.`);

  if (!container.ending && !container.final) {
    fail(`${title} não possui um painel de encerramento.`);
  }

  return true;
}

export function validateEndingSet(data, { characterIds = [], flagIds = [] } = {}) {
  if (!data || typeof data !== 'object') fail('O arquivo de finais não é um objeto.');
  if (!Array.isArray(data.endings) || data.endings.length < 5) {
    fail('É necessário registrar pelo menos cinco finais.');
  }

  const knownFlags = new Set(flagIds);
  const ids = new Set();
  const letters = new Set();

  for (const ending of data.endings) {
    if (!ending || typeof ending !== 'object') fail('Há um final inválido.');
    if (typeof ending.id !== 'string' || !ending.id.trim()) fail('Há um final sem id.');
    if (ids.has(ending.id)) fail(`O final "${ending.id}" está repetido.`);
    ids.add(ending.id);

    if (typeof ending.letter !== 'string' || !ending.letter.trim()) {
      fail(`O final "${ending.id}" não possui letra.`);
    }
    if (letters.has(ending.letter)) fail(`A letra de final "${ending.letter}" está repetida.`);
    letters.add(ending.letter);

    validateSceneGraph(ending, { characterIds, title: `final ${ending.letter}` });

    if (!ending.weights || typeof ending.weights !== 'object' || Array.isArray(ending.weights)) {
      fail(`O final "${ending.id}" não possui pesos de trajetória.`);
    }
    for (const [flag, weight] of Object.entries(ending.weights)) {
      if (!Number.isFinite(weight)) fail(`O final "${ending.id}" tem peso inválido para "${flag}".`);
      if (knownFlags.size && !knownFlags.has(flag)) {
        fail(`O final "${ending.id}" usa uma flag não registrada: "${flag}".`);
      }
    }

    if (!ending.final || typeof ending.final !== 'object') {
      fail(`O final "${ending.id}" não possui painel final.`);
    }
  }

  if (data.fallback && !ids.has(data.fallback)) {
    fail(`O final de reserva "${data.fallback}" não existe.`);
  }

  return true;
}

export function resolveEnding(flags, data) {
  const endings = data?.endings;
  if (!Array.isArray(endings) || endings.length === 0) {
    throw new Error('Não há finais disponíveis para resolver esta jornada.');
  }

  const activeFlags = new Set(flags ?? []);
  const fallbackId = data.fallback ?? endings[0].id;

  const scored = endings
    .map((ending, index) => {
      const entries = Object.entries(ending.weights ?? {});
      const score = entries.reduce((total, [flag, weight]) => {
        return total + (activeFlags.has(flag) ? weight : 0);
      }, 0);
      return { ending, score, index, priority: ending.priority ?? index };
    })
    .sort((a, b) => b.score - a.score || a.priority - b.priority || a.index - b.index);

  const best = scored[0];
  const fallback = scored.find((entry) => entry.ending.id === fallbackId) ?? scored[0];

  if (best.score <= 0) {
    return { ending: fallback.ending, score: fallback.score, scores: scored };
  }

  return { ending: best.ending, score: best.score, scores: scored };
}
