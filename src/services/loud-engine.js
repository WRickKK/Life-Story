/**
 * Núcleo da História 2 — Rumo à LOUD.
 *
 * Este módulo é puro (sem DOM) para poder ser testado com `node --test`.
 * Ele governa: relógio de 24h, atributos, dinheiro, relações, flags,
 * condições narrativas, consequências e a simulação das partidas.
 */

import {
  LOUD_MINIGAME_TYPES,
  minigameExecutionQuality,
} from './loud-minigames.js';

export const LOUD_STORY_ID = 'rumo-a-loud';
export const LOUD_VERSION = 1;
export const LOUD_MAX_DAY = 5;

export const LOUD_STAT_IDS = [
  'mira',
  'movimentacao',
  'posicionamento',
  'leitura',
  'comunicacao',
  'trabalhoEquipe',
  'conhecimento',
];

export const LOUD_STAT_LABELS = {
  mira: 'Mira',
  movimentacao: 'Movimentação',
  posicionamento: 'Posicionamento',
  leitura: 'Leitura de jogo',
  comunicacao: 'Comunicação',
  trabalhoEquipe: 'Trabalho em equipe',
  conhecimento: 'Conhecimento',
};

export const LOUD_RELATIONSHIP_IDS = [
  'caio',
  'lucas',
  'mae',
  'rafael',
  'joao',
  'pedro',
  'bia',
  'helena',
];

export const LOUD_RELATIONSHIP_LABELS = {
  caio: 'Caio',
  lucas: 'Lucas',
  mae: 'Mãe',
  rafael: 'Rafael',
  joao: 'João',
  pedro: 'Pedro',
  bia: 'Bia',
  helena: 'Helena',
};

export const LOUD_ROLE_LABELS = {
  duelista: 'Duelista',
  iniciador: 'Iniciador',
  controlador: 'Controlador',
  sentinela: 'Sentinela',
};

const DEFAULT_STATS = {
  mira: 52,
  movimentacao: 44,
  posicionamento: 38,
  leitura: 36,
  comunicacao: 34,
  trabalhoEquipe: 32,
  conhecimento: 28,
};

const DEFAULT_RELATIONSHIPS = {
  caio: 42,
  lucas: 64,
  mae: 70,
  rafael: 34,
  joao: 30,
  pedro: 30,
  bia: 48,
  helena: 40,
};

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function toInt(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.round(number) : fallback;
}

function toTenth(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.round(number * 10) / 10 : fallback;
}

function uniqueStrings(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item) => typeof item === 'string' && item.trim()))];
}

function sanitizeStats(value) {
  const stats = {};
  for (const id of LOUD_STAT_IDS) {
    stats[id] = clamp(toTenth(value?.[id], DEFAULT_STATS[id]), 1, 99);
  }
  return stats;
}

function sanitizeRelationships(value) {
  const relationships = {};
  for (const id of LOUD_RELATIONSHIP_IDS) {
    relationships[id] = clamp(toInt(value?.[id], DEFAULT_RELATIONSHIPS[id]), 0, 100);
  }
  return relationships;
}

function sanitizeCharacter(value) {
  const character = value && typeof value === 'object' ? value : {};
  return {
    name: typeof character.name === 'string' && character.name.trim() ? character.name.trim() : 'Davi',
    age: clamp(toInt(character.age, 17), 12, 99),
    accentId: typeof character.accentId === 'string' ? character.accentId : 'azul',
    accentName: typeof character.accentName === 'string' ? character.accentName : 'Azul-noite',
    accentValue: typeof character.accentValue === 'string' ? character.accentValue : '#19c2b8',
    accentDeep: typeof character.accentDeep === 'string' ? character.accentDeep : '#0b4f4a',
    emblemId: typeof character.emblemId === 'string' ? character.emblemId : 'chama',
    emblemName: typeof character.emblemName === 'string' ? character.emblemName : 'Chama',
    emblemIcon: typeof character.emblemIcon === 'string' ? character.emblemIcon : 'flame',
    originId: typeof character.originId === 'string' ? character.originId : '',
    originName: typeof character.originName === 'string' ? character.originName : '',
    traitIds: uniqueStrings(character.traitIds),
    traitNames: uniqueStrings(character.traitNames),
    clothingId: typeof character.clothingId === 'string' ? character.clothingId : 'moletom',
    clothingName: typeof character.clothingName === 'string' ? character.clothingName : 'Moletom escuro',
  };
}

function sanitizePendingMinigame(value) {
  if (!value || typeof value !== 'object') return null;
  if (!LOUD_MINIGAME_TYPES.includes(value.type)) return null;
  return {
    source: value.source === 'match' ? 'match' : 'training',
    type: value.type,
    sceneId: typeof value.sceneId === 'string' ? value.sceneId : '',
    choiceId: typeof value.choiceId === 'string' ? value.choiceId : '',
    roundIndex: clamp(toInt(value.roundIndex, 0), 0, 99),
    specSeed: Math.abs(toInt(value.specSeed, 1)) || 1,
    difficulty: clamp(Number(value.difficulty) || 0.5, 0, 1),
  };
}

function sanitizeMinigameResults(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((entry) => entry && typeof entry === 'object')
    .slice(-40)
    .map((entry) => ({
      id: typeof entry.id === 'string' ? entry.id : '',
      type: LOUD_MINIGAME_TYPES.includes(entry.type) ? entry.type : 'aim',
      source: entry.source === 'match' ? 'match' : 'training',
      sceneId: typeof entry.sceneId === 'string' ? entry.sceneId : '',
      roundIndex: clamp(toInt(entry.roundIndex, 0), 0, 99),
      grade: clamp(toInt(entry.grade, 0), 0, 100),
      score: clamp(toTenth(entry.score, 0), 0, 1),
      success: entry.success === true,
      at: clamp(toInt(entry.at, 0), 0, 1439),
    }));
}

function sanitizeMatchProgress(value) {
  if (!value || typeof value !== 'object') return null;
  if (typeof value.id !== 'string' || !value.id) return null;
  return {
    id: value.id,
    roundIndex: clamp(toInt(value.roundIndex, 0), 0, 99),
    us: clamp(toInt(value.us, 0), 0, 99),
    them: clamp(toInt(value.them, 0), 0, 99),
    status: value.status === 'complete' ? 'complete' : 'playing',
    result: value.result === 'win' || value.result === 'loss' ? value.result : null,
    log: Array.isArray(value.log)
      ? value.log
          .filter((entry) => entry && typeof entry === 'object')
          .slice(-24)
          .map((entry) => ({
            round: clamp(toInt(entry.round, 0), 0, 99),
            kind: entry.kind === 'key' ? 'key' : 'filler',
            us: clamp(toInt(entry.us, 0), 0, 99),
            them: clamp(toInt(entry.them, 0), 0, 99),
            won: entry.won === true,
            text: typeof entry.text === 'string' ? entry.text : '',
          }))
      : [],
    picks: uniqueStrings(value.picks),
    pending: sanitizePendingMinigame(value.pending),
    executions: Array.isArray(value.executions)
      ? value.executions
          .filter((entry) => entry && typeof entry === 'object')
          .slice(-12)
          .map((entry) => ({
            roundIndex: clamp(toInt(entry.roundIndex, 0), 0, 99),
            type: LOUD_MINIGAME_TYPES.includes(entry.type) ? entry.type : 'aim',
            choiceId: typeof entry.choiceId === 'string' ? entry.choiceId : '',
            grade: clamp(toInt(entry.grade, 0), 0, 100),
            score: clamp(toTenth(entry.score, 0), 0, 1),
            success: entry.success === true,
          }))
      : [],
  };
}

export function createLoudState(character = {}, seedInput = Date.now()) {
  const now = new Date().toISOString();
  const seed = Number.isFinite(Number(seedInput)) ? Math.abs(Math.trunc(Number(seedInput))) : Date.now();
  return {
    version: LOUD_VERSION,
    storyId: LOUD_STORY_ID,
    seed,
    day: 1,
    dayId: 'day-01',
    sceneId: null,
    lineIndex: 0,
    clock: 6 * 60 + 40,
    location: 'Quarto de Davi',
    flags: [],
    choices: [],
    visited: [],
    stats: { ...DEFAULT_STATS },
    energy: 76,
    money: 22,
    relationships: { ...DEFAULT_RELATIONSHIPS },
    reputation: 10,
    role: null,
    history: [],
    match: null,
    minigames: [],
    pendingMinigame: null,
    daysComplete: [],
    finished: false,
    character: sanitizeCharacter(character),
    startedAt: now,
    updatedAt: now,
  };
}

export function sanitizeLoudState(value) {
  if (!value || typeof value !== 'object') return null;
  if (value.version !== LOUD_VERSION) return null;
  if (value.storyId !== LOUD_STORY_ID) return null;

  const day = clamp(toInt(value.day, 1), 1, LOUD_MAX_DAY);
  const dayId = `day-${String(day).padStart(2, '0')}`;
  const now = new Date().toISOString();

  return {
    version: LOUD_VERSION,
    storyId: LOUD_STORY_ID,
    seed: Math.abs(toInt(value.seed, 1)) || 1,
    day,
    dayId,
    sceneId: typeof value.sceneId === 'string' && value.sceneId ? value.sceneId : null,
    lineIndex: clamp(toInt(value.lineIndex, 0), 0, 9999),
    clock: clamp(toInt(value.clock, 6 * 60 + 40), 0, 23 * 60 + 59),
    location: typeof value.location === 'string' ? value.location : '',
    flags: uniqueStrings(value.flags),
    choices: uniqueStrings(value.choices),
    visited: uniqueStrings(value.visited),
    stats: sanitizeStats(value.stats),
    energy: clamp(toInt(value.energy, 76), 0, 100),
    money: clamp(toInt(value.money, 22), 0, 99999),
    relationships: sanitizeRelationships(value.relationships),
    reputation: clamp(toInt(value.reputation, 10), 0, 100),
    role: typeof value.role === 'string' && LOUD_ROLE_LABELS[value.role] ? value.role : null,
    history: Array.isArray(value.history)
      ? value.history
          .filter((entry) => entry && typeof entry === 'object')
          .slice(-80)
          .map((entry) => ({
            day: clamp(toInt(entry.day, 1), 1, LOUD_MAX_DAY),
            sceneId: typeof entry.sceneId === 'string' ? entry.sceneId : '',
            choiceId: typeof entry.choiceId === 'string' ? entry.choiceId : '',
            at: clamp(toInt(entry.at, 0), 0, 1439),
            text: typeof entry.text === 'string' ? entry.text : '',
          }))
      : [],
    match: sanitizeMatchProgress(value.match),
    minigames: sanitizeMinigameResults(value.minigames),
    pendingMinigame: sanitizePendingMinigame(value.pendingMinigame),
    daysComplete: uniqueStrings(value.daysComplete).filter((id) => /^day-0[1-5]$/.test(id)),
    finished: value.finished === true,
    character: sanitizeCharacter(value.character),
    startedAt: typeof value.startedAt === 'string' ? value.startedAt : now,
    updatedAt: typeof value.updatedAt === 'string' ? value.updatedAt : now,
  };
}

export function parseClock(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return clamp(Math.round(value), 0, 1439);
  const match = String(value ?? '').match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  return clamp(Number(match[1]) * 60 + Number(match[2]), 0, 1439);
}

export function formatClock(minutes) {
  const safe = clamp(toInt(minutes, 0), 0, 1439);
  const hours = Math.floor(safe / 60);
  const mins = safe % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function periodOf(minutes) {
  const hour = Math.floor(clamp(toInt(minutes, 0), 0, 1439) / 60);
  if (hour < 6) return 'Madrugada';
  if (hour < 12) return 'Manhã';
  if (hour < 18) return 'Tarde';
  return 'Noite';
}

function hasEvery(condition, flags) {
  if (!Array.isArray(condition)) return true;
  return condition.every((flag) => flags.has(flag));
}

function hasAny(condition, flags) {
  if (!Array.isArray(condition)) return false;
  return condition.some((flag) => flags.has(flag));
}

export function matchesLoudCondition(condition, state) {
  if (!condition || typeof condition !== 'object') return true;

  const flags = new Set(state.flags ?? []);

  if (condition.flags && !hasEvery(condition.flags, flags)) return false;
  if (condition.anyFlags && !hasAny(condition.anyFlags, flags)) return false;
  if (condition.notFlags && hasAny(condition.notFlags, flags)) return false;
  if (condition.role && state.role !== condition.role) return false;
  if (condition.notRole && state.role === condition.notRole) return false;
  if (condition.day && toInt(state.day, 1) !== toInt(condition.day, 1)) return false;

  if (condition.minMoney !== undefined && state.money < condition.minMoney) return false;
  if (condition.maxMoney !== undefined && state.money > condition.maxMoney) return false;
  if (condition.minEnergy !== undefined && state.energy < condition.minEnergy) return false;
  if (condition.maxEnergy !== undefined && state.energy > condition.maxEnergy) return false;

  if (condition.minStats) {
    for (const [id, minimum] of Object.entries(condition.minStats)) {
      if ((state.stats?.[id] ?? 0) < minimum) return false;
    }
  }
  if (condition.maxStats) {
    for (const [id, maximum] of Object.entries(condition.maxStats)) {
      if ((state.stats?.[id] ?? 0) > maximum) return false;
    }
  }
  if (condition.minRelationships) {
    for (const [id, minimum] of Object.entries(condition.minRelationships)) {
      if ((state.relationships?.[id] ?? 0) < minimum) return false;
    }
  }

  return true;
}

export function visibleLoudLines(scene, state) {
  const lines = Array.isArray(scene?.lines) ? scene.lines : [];
  return lines.filter((line) => matchesLoudCondition(line.when, state));
}

export function visibleLoudChoices(scene, state) {
  const choices = Array.isArray(scene?.choices) ? scene.choices : [];
  return choices.filter((choice) => matchesLoudCondition(choice.requires ?? choice.when, state));
}

function applyDelta(state, changes = {}) {
  const next = {
    ...state,
    stats: { ...state.stats },
    relationships: { ...state.relationships },
  };

  if (changes.stats && typeof changes.stats === 'object') {
    for (const [id, delta] of Object.entries(changes.stats)) {
      if (LOUD_STAT_IDS.includes(id)) {
        next.stats[id] = clamp(next.stats[id] + toTenth(delta, 0), 1, 99);
      }
    }
  }

  if (changes.relationships && typeof changes.relationships === 'object') {
    for (const [id, delta] of Object.entries(changes.relationships)) {
      if (LOUD_RELATIONSHIP_IDS.includes(id)) {
        next.relationships[id] = clamp(next.relationships[id] + toInt(delta, 0), 0, 100);
      }
    }
  }

  if (changes.energy !== undefined) next.energy = clamp(next.energy + toInt(changes.energy, 0), 0, 100);
  if (changes.money !== undefined) next.money = clamp(next.money + toInt(changes.money, 0), 0, 99999);
  if (changes.reputation !== undefined) {
    next.reputation = clamp(next.reputation + toInt(changes.reputation, 0), 0, 100);
  }
  if (changes.role && LOUD_ROLE_LABELS[changes.role]) next.role = changes.role;

  return next;
}

/** Aplica uma escolha e devolve o novo estado (imutável) + feedback narrativo. */
export function applyLoudChoice(state, choice, sceneId = state.sceneId) {
  const feedback = typeof choice?.feedback === 'string' ? choice.feedback : '';
  if (!choice) return { state, feedback: '' };
  if (choice.id && Array.isArray(state.choices) && state.choices.includes(choice.id)) {
    return { state, feedback };
  }

  let next = {
    ...state,
    flags: uniqueStrings([...state.flags, ...(Array.isArray(choice.effects) ? choice.effects : [])]),
    choices: uniqueStrings([...state.choices, choice.id].filter(Boolean)),
  };

  next = applyDelta(next, choice.changes);
  next.clock = clamp(next.clock + toInt(choice.advance, 0), 0, 1439);

  next.history = [
    ...next.history,
    {
      day: next.day,
      sceneId: sceneId ?? '',
      choiceId: typeof choice.id === 'string' ? choice.id : '',
      at: next.clock,
      text: typeof choice.text === 'string' ? choice.text : '',
    },
  ].slice(-80);

  return { state: next, feedback };
}

/** Atributo que uma escolha mais reforça — usado para dar peso à execução. */
export function choiceFocusStat(choice) {
  const stats = choice?.changes?.stats ?? {};
  let best = null;
  let bestValue = 0;
  for (const [id, delta] of Object.entries(stats)) {
    if (!LOUD_STAT_IDS.includes(id)) continue;
    const value = Number(delta);
    if (Number.isFinite(value) && value > bestValue) {
      best = id;
      bestValue = value;
    }
  }
  return best;
}

export function recordLoudMinigame(state, entry) {
  if (!entry || !LOUD_MINIGAME_TYPES.includes(entry.type)) return state;
  const record = {
    id: typeof entry.id === 'string' ? entry.id : '',
    type: entry.type,
    source: entry.source === 'match' ? 'match' : 'training',
    sceneId: typeof entry.sceneId === 'string' ? entry.sceneId : '',
    roundIndex: clamp(toInt(entry.roundIndex, 0), 0, 99),
    grade: clamp(toInt(entry.grade, 0), 0, 100),
    score: clamp(toTenth(entry.score, 0), 0, 1),
    success: entry.success === true,
    at: clamp(toInt(entry.at, state.clock), 0, 1439),
  };
  const existing = record.id
    ? (state.minigames ?? []).filter((item) => item.id !== record.id)
    : (state.minigames ?? []);
  return {
    ...state,
    minigames: [...existing, record].slice(-40),
  };
}

export function findLoudMinigame(state, id) {
  if (!id) return null;
  return (state.minigames ?? []).find((entry) => entry.id === id) ?? null;
}

/**
 * Aplica uma escolha de treino somando o peso da execução do minigame.
 * A escolha e a execução são idempotentes: chamar de novo com o mesmo id não
 * duplica atributos, relações nem registros salvos.
 */
export function applyTrainingExecution(state, choice, execution = null, sceneId = state.sceneId) {
  let next = state;
  let feedback = typeof choice?.feedback === 'string' ? choice.feedback : '';

  if (choice && !(state.choices ?? []).includes(choice.id)) {
    const result = applyLoudChoice(state, choice, sceneId);
    next = result.state;
    feedback = result.feedback || feedback;
  }

  if (!execution) return { state: next, feedback };

  const recordId = `training:${sceneId}:${choice?.id ?? 'choice'}`;
  if (findLoudMinigame(next, recordId)) return { state: next, feedback };

  const focus = choiceFocusStat(choice);
  const quality = clamp(
    Number(execution.quality ?? minigameExecutionQuality(execution)),
    -1,
    1,
  );
  const bonus = quality >= 0.55 ? 0.7 : quality >= 0.1 ? 0.4 : quality <= -0.35 ? -0.2 : 0;

  if (focus && bonus) next = applyDelta(next, { stats: { [focus]: bonus } });
  if (quality >= 0.55) next = applyDelta(next, { relationships: { caio: 1 } });

  next = recordLoudMinigame(next, {
    id: recordId,
    type: execution.type ?? 'aim',
    source: 'training',
    sceneId,
    roundIndex: 0,
    grade: execution.grade,
    score: execution.score,
    success: execution.success,
    at: next.clock,
  });

  return { state: next, feedback };
}

export function enterLoudScene(state, scene) {
  if (!scene) return state;
  const at = parseClock(scene.at ?? scene.time);
  return {
    ...state,
    sceneId: scene.id,
    lineIndex: 0,
    location: typeof scene.location === 'string' ? scene.location : state.location,
    clock: at === null ? state.clock : Math.max(state.clock, at),
    visited: uniqueStrings([...state.visited, scene.id]),
  };
}

export function completeLoudDay(state, day) {
  const next = {
    ...state,
    daysComplete: uniqueStrings([...state.daysComplete, day?.id ?? state.dayId]),
    finished: toInt(day?.number, state.day) >= LOUD_MAX_DAY,
  };
  return next;
}

export function nextDayId(day) {
  if (!day || toInt(day.number, 0) >= LOUD_MAX_DAY) return null;
  return typeof day.ending?.next === 'string' ? day.ending.next : null;
}

export function startLoudDay(state, day) {
  const clock = parseClock(day.startTime);
  return {
    ...state,
    day: toInt(day.number, state.day),
    dayId: day.id,
    sceneId: null,
    lineIndex: 0,
    clock: clock === null ? state.clock : clock,
    match: null,
    pendingMinigame: null,
  };
}

/* ------------------------------------------------------------------ */
/* Partidas                                                            */
/* ------------------------------------------------------------------ */

function mulberry32(seed) {
  let a = seed >>> 0;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashText(value) {
  let hash = 2166136261;
  for (const character of String(value ?? '')) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function meanStats(state, ids) {
  if (!ids.length) return 0;
  return ids.reduce((total, id) => total + (state.stats?.[id] ?? 0), 0) / ids.length;
}

export function createMatchProgress(match) {
  return {
    id: typeof match?.id === 'string' ? match.id : 'match',
    roundIndex: 0,
    us: 0,
    them: 0,
    status: 'playing',
    result: null,
    log: [],
    picks: [],
    pending: null,
    executions: [],
  };
}

export function teamRoundChance(state, match) {
  const base = meanStats(state, ['mira', 'posicionamento', 'leitura', 'trabalhoEquipe']);
  const difficulty = Number(match?.difficulty ?? 0.5);
  return clamp(0.5 + (base - 45) / 260 - (difficulty - 0.5) * 0.22, 0.28, 0.76);
}

export function roundWinChance(state, match, round, choice) {
  const focus = typeof choice?.stat === 'string' ? choice.stat : 'mira';
  const stat = state.stats?.[focus] ?? 50;
  const quality = clamp(toInt(choice?.quality, 0), -2, 2);
  const teamwork = state.stats?.trabalhoEquipe ?? 40;
  const difficulty = Number(match?.difficulty ?? 0.5);

  let chance =
    0.55 +
    (stat - 50) * 0.006 +
    (teamwork - 45) * 0.002 +
    quality * 0.13 -
    (difficulty - 0.5) * 0.12;

  if (choice?.role && state.role && choice.role !== state.role) chance -= 0.04;
  if (choice?.risk === 'alto') chance -= 0.02;
  if (state.energy < 30) chance -= 0.05;

  return clamp(chance, 0.16, 0.84);
}

function addRound(progress, match, kind, won, text) {
  const us = progress.us + (won ? 1 : 0);
  const them = progress.them + (won ? 0 : 1);
  return {
    ...progress,
    us,
    them,
    log: [...progress.log, { round: us + them, kind, us, them, won, text }].slice(-24),
  };
}

function isMatchOver(progress, target) {
  return progress.us >= target || progress.them >= target;
}

function finishMatch(progress, target) {
  return {
    ...progress,
    status: 'complete',
    result: progress.us >= target && progress.us > progress.them ? 'win' : 'loss',
  };
}

function randomFor(seed) {
  return mulberry32(seed);
}

function runFillerRounds(state, match, progress, count, seedBase) {
  const target = toInt(match?.target, 7);
  let current = progress;
  for (let index = 0; index < count; index += 1) {
    if (isMatchOver(current, target)) break;
    const random = randomFor(seedBase + index * 7 + current.us * 13 + current.them * 17);
    const chance = teamRoundChance(state, match);
    const won = random() < chance;
    const text = won
      ? (match?.fillerLines?.win?.[index % (match.fillerLines.win.length || 1)] ?? 'A equipe venceu o round.')
      : (match?.fillerLines?.loss?.[index % (match.fillerLines.loss.length || 1)] ?? 'A equipe perdeu o round.');
    current = addRound(current, match, 'filler', won, text);
  }
  return current;
}

function applyMatchDelta(state, choice, won, executionQuality = 0) {
  const changes = {
    stats: { ...(choice?.gain?.stats ?? {}) },
    relationships: { ...(choice?.gain?.relationships ?? {}) },
    energy: -2,
  };
  const focus = typeof choice?.stat === 'string' ? choice.stat : null;

  if (focus && LOUD_STAT_IDS.includes(focus)) {
    const executionBonus = executionQuality > 0.25 ? 0.3 : 0;
    changes.stats[focus] =
      (changes.stats[focus] ?? 0) + (won ? 1 : 0.4) + executionBonus;
  }
  if (focus === 'comunicacao' || focus === 'trabalhoEquipe') {
    changes.stats.comunicacao = (changes.stats.comunicacao ?? 0) + (won ? 0.4 : 0.2);
  }
  return applyDelta(state, changes);
}

/**
 * Resolve uma decisão de round. `execution` é opcional e representa o resultado
 * de um minigame executado depois da decisão. Decisão e execução são avaliadas
 * separadamente, mas ambas pesam no round.
 */
export function resolveMatchDecision(state, match, progress, choice, execution = null) {
  const target = toInt(match?.target, 7);
  if (!progress || progress.status === 'complete') {
    return { state, progress, outcome: null, matchOver: true };
  }
  if (isMatchOver(progress, target)) {
    const finished = finishMatch(progress, target);
    return { state, progress: finished, outcome: null, matchOver: true };
  }

  const round = match.rounds?.[progress.roundIndex];
  if (!round) {
    return { state, progress, outcome: null, matchOver: false };
  }

  const executionQuality = execution
    ? clamp(Number(execution.quality ?? minigameExecutionQuality(execution)), -1, 1)
    : 0;
  const seedBase =
    (state.seed ?? 1) +
    hashText(match?.id) +
    progress.roundIndex * 101 +
    progress.us * 11 +
    progress.them * 23;
  let nextProgress = runFillerRounds(state, match, progress, toInt(round.filler, 1), seedBase);
  let nextState = state;

  if (!isMatchOver(nextProgress, target)) {
    const chance = clamp(
      roundWinChance(state, match, round, choice) + executionQuality * 0.16,
      0.12,
      0.9,
    );
    const random = randomFor(seedBase + 999);
    const won = random() < chance;
    const text = won ? choice?.success ?? round.success : choice?.failure ?? round.failure;
    nextProgress = addRound(
      nextProgress,
      match,
      'key',
      won,
      text ?? (won ? 'A jogada deu certo.' : 'A jogada não deu certo.'),
    );
    nextProgress = { ...nextProgress, roundIndex: nextProgress.roundIndex + 1 };
    nextState = applyMatchDelta(state, choice, won, executionQuality);
    nextProgress = {
      ...nextProgress,
      picks: uniqueStrings([...nextProgress.picks, choice?.id].filter(Boolean)),
    };

    if (execution) {
      nextProgress = {
        ...nextProgress,
        executions: [
          ...(nextProgress.executions ?? []),
          {
            roundIndex: progress.roundIndex,
            type: execution.type ?? 'aim',
            choiceId: choice?.id ?? '',
            grade: clamp(toInt(execution.grade, 0), 0, 100),
            score: clamp(toTenth(execution.score, 0), 0, 1),
            success: execution.success === true,
          },
        ].slice(-12),
      };
      nextState = recordLoudMinigame(nextState, {
        id: `match:${match?.id ?? 'match'}:${round.id ?? progress.roundIndex}`,
        type: execution.type ?? 'aim',
        source: 'match',
        sceneId: match?.id ?? '',
        roundIndex: progress.roundIndex,
        grade: execution.grade,
        score: execution.score,
        success: execution.success,
        at: nextState.clock,
      });
    }
  }

  nextProgress = { ...nextProgress, pending: null };

  if (nextProgress.roundIndex >= (match.rounds?.length ?? 0) && !isMatchOver(nextProgress, target)) {
    nextProgress = runFillerRounds(nextState, match, nextProgress, 14, seedBase + 500);
  }

  if (isMatchOver(nextProgress, target)) {
    nextProgress = finishMatch(nextProgress, target);
    nextState = applyDelta(nextState, {
      reputation: nextProgress.result === 'win' ? 1 : 0,
      relationships: { caio: nextProgress.result === 'win' ? 1 : 0 },
      energy: -1,
    });
  }

  return {
    state: nextState,
    progress: nextProgress,
    outcome: nextProgress.log[nextProgress.log.length - 1] ?? null,
    matchOver: nextProgress.status === 'complete',
  };
}

/** Utilitário para testes e para simular partidas inteiras com um roteiro de escolhas. */
export function simulateMatch(state, match, picks = []) {
  let currentState = state;
  let progress = createMatchProgress(match);
  let index = 0;
  let guard = 0;

  while (progress.status !== 'complete' && guard < 40) {
    guard += 1;
    const round = match.rounds?.[progress.roundIndex] ?? match.rounds?.[match.rounds.length - 1];
    const choices = round?.choices ?? [];
    const choice = choices.find((item) => item.id === picks[index]) ?? choices[0];
    const result = resolveMatchDecision(currentState, match, progress, choice);
    currentState = result.state;
    progress = result.progress;
    index += 1;
  }

  return { state: currentState, progress };
}

/* ------------------------------------------------------------------ */
/* Validação de conteúdo                                               */
/* ------------------------------------------------------------------ */

function fail(message) {
  throw new Error(`Rumo à LOUD: ${message}`);
}

export function validateLoudStory(days, { characterIds = [] } = {}) {
  if (!Array.isArray(days) || days.length !== LOUD_MAX_DAY) {
    fail(`é necessário exatamente ${LOUD_MAX_DAY} dias.`);
  }

  const knownCharacters = new Set(['player', ...characterIds]);
  const sceneIds = new Set();
  const daysById = new Map();

  days.forEach((day, index) => {
    if (!day || typeof day !== 'object') fail(`o dia ${index + 1} é inválido.`);
    if (day.number !== index + 1) fail(`o dia ${index + 1} tem numeração incorreta.`);
    if (day.id !== `day-${String(index + 1).padStart(2, '0')}`) fail(`o dia ${index + 1} tem id incorreto.`);
    if (daysById.has(day.id)) fail(`o dia "${day.id}" está repetido.`);
    daysById.set(day.id, day);
    if (!Array.isArray(day.scenes) || !day.scenes.length) fail(`${day.id} não possui cenas.`);

    const localIds = new Set();
    for (const scene of day.scenes) {
      if (!scene || typeof scene.id !== 'string' || !scene.id) fail(`${day.id} tem cena sem id.`);
      if (sceneIds.has(scene.id)) fail(`a cena "${scene.id}" está repetida.`);
      sceneIds.add(scene.id);
      localIds.add(scene.id);

      if (!Array.isArray(scene.lines) || !scene.lines.length) fail(`a cena "${scene.id}" não tem texto.`);
      for (const line of scene.lines) {
        if (!['narration', 'dialogue', 'thought', 'message'].includes(line.type)) {
          fail(`a cena "${scene.id}" tem linha de tipo inválido.`);
        }
        if (typeof line.text !== 'string' || !line.text.trim()) fail(`a cena "${scene.id}" tem linha vazia.`);
        if ((line.type === 'dialogue' || line.type === 'thought') && !knownCharacters.has(line.speaker)) {
          fail(`a cena "${scene.id}" fala de personagem desconhecido: ${line.speaker}.`);
        }
      }

      if (scene.next && !localIds.has(scene.next) && !day.scenes.some((item) => item.id === scene.next)) {
        fail(`a cena "${scene.id}" aponta para uma cena inexistente: ${scene.next}.`);
      }

      if (scene.choices !== undefined) {
        if (!Array.isArray(scene.choices) || scene.choices.length < 2) {
          fail(`a cena "${scene.id}" precisa de pelo menos duas escolhas.`);
        }
        for (const choice of scene.choices) {
          if (!choice?.id || typeof choice.id !== 'string') fail(`a cena "${scene.id}" tem escolha sem id.`);
          if (!choice.text) fail(`a cena "${scene.id}" tem escolha sem texto.`);
          if (choice.minigame && !LOUD_MINIGAME_TYPES.includes(choice.minigame)) {
            fail(`a escolha "${choice.id}" tem minigame desconhecido: ${choice.minigame}.`);
          }
          if (!day.scenes.some((item) => item.id === choice.next)) {
            fail(`a escolha "${choice.id}" aponta para cena inexistente: ${choice.next}.`);
          }
        }
      }

      if (scene.match) {
        const match = scene.match;
        if (!match.id || !Array.isArray(match.rounds) || match.rounds.length < 2) {
          fail(`a partida da cena "${scene.id}" precisa de id e pelo menos dois rounds decisivos.`);
        }
        for (const round of match.rounds) {
          if (!Array.isArray(round.choices) || round.choices.length < 2) {
            fail(`o round "${round.id ?? '?'}" da partida "${match.id}" precisa de decisões.`);
          }
          if (round.minigame && !LOUD_MINIGAME_TYPES.includes(round.minigame)) {
            fail(`o round "${round.id ?? '?'}" tem minigame desconhecido: ${round.minigame}.`);
          }
        }
        if (!match.next || !day.scenes.some((item) => item.id === match.next)) {
          fail(`a partida "${match.id}" não aponta para uma cena de continuação válida.`);
        }
      }

      if (scene.redirect) {
        if (!Array.isArray(scene.redirect)) fail(`a cena "${scene.id}" tem redirecionamento inválido.`);
        for (const rule of scene.redirect) {
          if (!rule?.next || !day.scenes.some((item) => item.id === rule.next)) {
            fail(`a cena "${scene.id}" tem redirecionamento inválido.`);
          }
        }
      }
    }

    if (!day.scenes.some((scene) => scene.id === day.start)) {
      fail(`${day.id} tem cena inicial inexistente.`);
    }

    if (day.number < LOUD_MAX_DAY) {
      if (!day.ending?.next || !daysById.has(day.ending.next)) {
        // O próximo dia ainda não foi registrado neste ponto do laço; validamos ao final.
        if (!/^day-0[2-5]$/.test(String(day.ending?.next))) {
          fail(`${day.id} não aponta para o dia seguinte.`);
        }
      }
    } else {
      if (!day.ending?.final) fail(`${day.id} precisa encerrar a versão.`);
      if (day.ending.next) fail(`o último dia não pode apontar para um dia seguinte.`);
    }

    // Alcançabilidade dentro do dia.
    const reachable = new Set();
    const queue = [day.start];
    while (queue.length) {
      const id = queue.shift();
      if (reachable.has(id)) continue;
      reachable.add(id);
      const scene = day.scenes.find((item) => item.id === id);
      if (!scene) continue;
      if (scene.next) queue.push(scene.next);
      for (const choice of scene.choices ?? []) queue.push(choice.next);
      if (scene.match?.next) queue.push(scene.match.next);
      for (const rule of scene.redirect ?? []) queue.push(rule.next);
    }
    const unreachable = day.scenes.filter((scene) => !reachable.has(scene.id)).map((scene) => scene.id);
    if (unreachable.length) fail(`${day.id} tem cenas inalcançáveis: ${unreachable.join(', ')}.`);
    if (!day.scenes.some((scene) => !scene.next && !scene.choices && !scene.match)) {
      fail(`${day.id} não tem uma cena final.`);
    }
  });

  for (const day of days) {
    if (day.number < LOUD_MAX_DAY && !daysById.has(day.ending?.next)) {
      fail(`${day.id} aponta para um dia inexistente: ${day.ending?.next}.`);
    }
  }

  return true;
}
