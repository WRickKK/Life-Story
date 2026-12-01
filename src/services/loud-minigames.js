/**
 * Minigames de Rumo à LOUD.
 *
 * Módulo puro (sem DOM) para gerar especificações determinísticas, pontuar
 * execuções e transformar o resultado em qualidade de execução. A UI importa
 * daqui apenas os dados; a interação fica em `ui/components/loud-minigame.js`.
 */

export const LOUD_MINIGAME_TYPES = ['aim', 'reflex', 'leitura', 'habilidade'];

export const LOUD_MINIGAME_LABELS = {
  aim: 'Mira',
  reflex: 'Reflexo',
  leitura: 'Leitura de jogo',
  habilidade: 'Habilidade',
};

export const LOUD_MINIGAME_DESCRIPTIONS = {
  aim: 'Acerte os alvos na ordem que conseguir. Mouse, toque ou as teclas 1–9.',
  reflex: 'Espere o sinal e reaja o mais rápido possível. Tecla espaço, Enter ou toque.',
  leitura: 'Leia a situação e escolha a melhor rota. Teclas 1–3 ou toque.',
  habilidade: 'Escolha a utilidade certa para o momento. Teclas 1–3 ou toque.',
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function toNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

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

function stat(stats, id, fallback = 45) {
  return clamp(toNumber(stats?.[id], fallback), 1, 100);
}

/** Quanto maior a habilidade, menor a dificuldade efetiva (0 = fácil, 1 = difícil). */
function effectiveDifficulty(stats, difficulty, weights) {
  const base = clamp(toNumber(difficulty, 0.5), 0, 1);
  const skill = weights.reduce(
    (total, [id, weight]) => total + stat(stats, id) * weight,
    0,
  );
  return clamp(base + (55 - skill) / 150, 0, 1);
}

function shuffled(bank, seed, count) {
  const random = mulberry32(seed);
  const items = [...bank];
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [items[index], items[swap]] = [items[swap], items[index]];
  }
  return items.slice(0, Math.min(count, items.length));
}

const READING_BANK = [
  {
    prompt:
      'O adversário soltou duas fumaças no corredor e recuou. O bomb está no site A. Qual é a leitura mais útil?',
    options: [
      'Atravessar a fumaça sozinho para pegar o primeiro contato.',
      'Rodar pelo flanco e plantar no site B enquanto eles vigiam o corredor.',
      'Esperar parado no spawn até a fumaça acabar.',
    ],
    correct: 1,
    tip: 'Fumaça sem presença costuma ser convite para mudar de rota, não para atravessar.',
  },
  {
    prompt:
      'O time perdeu o primeiro contato e o dinheiro está curto. Qual é a leitura mais segura para o próximo round?',
    options: [
      'Comprar tudo sozinho e tentar decidir o round pela mira.',
      'Economizar com o time e preparar uma compra coletiva.',
      'Comprar apenas para um jogador e abandonar os outros.',
    ],
    correct: 1,
    tip: 'Economia combinada vale mais que uma compra individual fora de tempo.',
  },
  {
    prompt:
      'Dois adversários apareceram no site B e um foi visto no meio. Onde a rotação deve acontecer?',
    options: [
      'Site B, mantendo alguém cobrindo o meio.',
      'Site A, ignorando completamente a informação do meio.',
      'No spawn, esperando o adversário aparecer de novo.',
    ],
    correct: 0,
    tip: 'Rotação sem cobertura de meio entrega o mapa de graça para o adversário.',
  },
  {
    prompt:
      'O bomb está plantado e restam 20 segundos. O time está espalhado pelo mapa. O que aumenta a chance de retake?',
    options: [
      'Entrar um por um pelo meio para confundir o adversário.',
      'Reunir o time no mesmo flanco e entrar junto.',
      'Desistir do bomb e guardar as armas para o próximo round.',
    ],
    correct: 1,
    tip: 'Retake com tempo curto precisa de entrada conjunta, não de heróis separados.',
  },
  {
    prompt:
      'Você percebe o adversário rotacionando depois de uma troca. Qual é a melhor resposta?',
    options: [
      'Avisar o time e atrasar a entrada para pegar a rotação no meio.',
      'Entrar sozinho antes de avisar para não perder o timing.',
      'Ficar em silêncio e esperar que o time perceba sozinho.',
    ],
    correct: 0,
    tip: 'Informação só vale quando vira decisão coletiva. A call chega antes do tiro.',
  },
  {
    prompt:
      'O time tem vantagem numérica, mas o adversário segura um ângulo forte. O que a leitura pede?',
    options: [
      'Trocar tiro imediatamente para acabar logo com o round.',
      'Forçar o adversário a se mover com tempo e utilidade.',
      'Recuar para o spawn e deixar o bomb sem pressão.',
    ],
    correct: 1,
    tip: 'Com vantagem, o tempo joga a seu favor. Faça o adversário escolher primeiro.',
  },
];

const ABILITY_BANK = [
  {
    prompt:
      'Entrada no site A com dois ângulos abertos. Qual uso de utilidade abre o caminho para o time?',
    options: [
      'Fumaça no corredor e flash no ângulo alto.',
      'Flash no próprio time para surpreender o adversário.',
      'Guardar toda a utilidade para o retake.',
    ],
    correct: 0,
    tip: 'Utilidade de entrada corta visão e cria espaço. O time precisa entrar junto.',
  },
  {
    prompt:
      'O time está em desvantagem numérica no retake. O que fazer com as habilidades?',
    options: [
      'Gastar tudo sozinho antes do time chegar.',
      'Usar fumaça para cortar a visão e entrar junto com o time.',
      'Esperar sem utilidade até o tempo acabar.',
    ],
    correct: 1,
    tip: 'Retake em desvantagem só funciona com utilidade coordenada e entrada conjunta.',
  },
  {
    prompt:
      'Você é o último vivo e o bomb está no chão. Qual uso de habilidade compra mais tempo?',
    options: [
      'Jogar um flash no chão sem informação.',
      'Correr direto para o bomb sem usar nada.',
      'Fumaça no ângulo de onde vem o som e reposicionar.',
    ],
    correct: 2,
    tip: 'Utilidade defensiva serve para negar informação e ganhar tempo, não para correr.',
  },
  {
    prompt:
      'Na defesa, o adversário costuma entrar pelo meio. Como usar a utilidade?',
    options: [
      'Atrasar o meio com fumaça e manter informação no flanco.',
      'Gastar toda a utilidade no spawn antes do contato.',
      'Guardar tudo para o próximo round sem avisar o time.',
    ],
    correct: 0,
    tip: 'Defesa boa atrasa a entrada principal sem abandonar a informação do flanco.',
  },
  {
    prompt:
      'O time combinou uma entrada ensaiada. Quando a utilidade deve sair?',
    options: [
      'Antes de todos estarem prontos, para pegar o adversário de surpresa.',
      'No tempo combinado, junto com a entrada do time.',
      'Depois que o primeiro jogador morrer, para tentar salvar o round.',
    ],
    correct: 1,
    tip: 'Utilidade fora do tempo quebra a entrada. Execução é ritmo coletivo.',
  },
  {
    prompt:
      'O adversário está economizando e joga recuado. Qual utilidade gera informação sem desperdício?',
    options: [
      'Uma utilidade de informação no corredor e pressão no outro lado.',
      'Todas as habilidades no mesmo canto, sem cobertura.',
      'Nenhuma utilidade, apenas esperar o tempo passar.',
    ],
    correct: 0,
    tip: 'Contra economia, informação barata e pressão em dois lados força o erro.',
  },
];

function buildQuestions(bank, seed, count) {
  return shuffled(bank, seed, count).map((item, index) => {
    const random = mulberry32(seed + index * 97 + 13);
    const options = item.options.map((text, optionIndex) => ({
      id: `o${optionIndex + 1}`,
      text,
    }));
    for (let cursor = options.length - 1; cursor > 0; cursor -= 1) {
      const swap = Math.floor(random() * (cursor + 1));
      [options[cursor], options[swap]] = [options[swap], options[cursor]];
    }
    const correctText = item.options[item.correct];
    const correctId = options.find((option) => option.text === correctText)?.id ?? 'o1';
    return {
      id: `q${index + 1}`,
      prompt: item.prompt,
      options,
      correctId,
      tip: item.tip,
    };
  });
}

function aimTargets(seed, count) {
  const random = mulberry32(seed);
  const targets = [];
  const minDistance = 18;
  let guard = 0;
  while (targets.length < count && guard < 120) {
    guard += 1;
    const x = 8 + random() * 84;
    const y = 12 + random() * 72;
    const tooClose = targets.some(
      (target) => Math.hypot(target.x - x, target.y - y) < minDistance,
    );
    if (tooClose) continue;
    targets.push({
      id: `t${targets.length + 1}`,
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      label: `Alvo ${targets.length + 1}`,
    });
  }
  return targets;
}

/**
 * Gera uma especificação determinística para um minigame.
 * `stats` são os atributos de Davi; `difficulty` é a dificuldade narrativa.
 */
export function minigameSpec(type, { stats = {}, difficulty = 0.5, seed = 1 } = {}) {
  const safeType = LOUD_MINIGAME_TYPES.includes(type) ? type : 'aim';
  const safeSeed = Math.abs(Math.trunc(toNumber(seed, 1))) || 1;
  const baseDifficulty = clamp(toNumber(difficulty, 0.5), 0, 1);

  if (safeType === 'aim') {
    const skill = effectiveDifficulty(stats, baseDifficulty, [
      ['mira', 0.65],
      ['movimentacao', 0.2],
      ['posicionamento', 0.15],
    ]);
    const targetCount = 3 + Math.round(skill * 2);
    const timeLimitMs = Math.round(11000 - skill * 3200);
    return {
      type: safeType,
      seed: safeSeed,
      difficulty: skill,
      targetCount,
      timeLimitMs,
      targetSize: Math.round((8 - skill * 2.4) * 10) / 10,
      targets: aimTargets(safeSeed, targetCount),
    };
  }

  if (safeType === 'reflex') {
    const skill = effectiveDifficulty(stats, baseDifficulty, [
      ['movimentacao', 0.5],
      ['leitura', 0.3],
      ['comunicacao', 0.2],
    ]);
    const thresholdMs = Math.round(600 - skill * 260);
    const random = mulberry32(safeSeed);
    const delays = Array.from({ length: 3 }, () => Math.round(850 + random() * 1200));
    const totalTimeMs =
      delays.reduce((total, delay) => total + delay, 0) +
      3 * Math.max(900, thresholdMs * 2) +
      1600;
    return {
      type: safeType,
      seed: safeSeed,
      difficulty: skill,
      attempts: 3,
      thresholdMs,
      delays,
      totalTimeMs,
    };
  }

  if (safeType === 'leitura') {
    const skill = effectiveDifficulty(stats, baseDifficulty, [
      ['leitura', 0.55],
      ['conhecimento', 0.25],
      ['comunicacao', 0.2],
    ]);
    return {
      type: safeType,
      seed: safeSeed,
      difficulty: skill,
      totalTimeMs: Math.round(26000 - skill * 8000),
      rounds: buildQuestions(READING_BANK, safeSeed, 2),
    };
  }

  const skill = effectiveDifficulty(stats, baseDifficulty, [
    ['conhecimento', 0.4],
    ['posicionamento', 0.3],
    ['trabalhoEquipe', 0.3],
  ]);
  return {
    type: 'habilidade',
    seed: safeSeed,
    difficulty: skill,
    totalTimeMs: Math.round(28000 - skill * 8000),
    rounds: buildQuestions(ABILITY_BANK, safeSeed + 41, 2),
  };
}

function resultBase(type, spec, score, success, extra = {}) {
  const safeScore = clamp(toNumber(score, 0), 0, 1);
  return {
    type,
    specSeed: spec?.seed ?? 0,
    score: Math.round(safeScore * 100) / 100,
    grade: Math.round(safeScore * 100),
    success: success === true,
    ...extra,
  };
}

/** Pontua a execução de um minigame a partir do que a UI registrou. */
export function scoreMinigame(type, spec, input = {}) {
  const safeType = LOUD_MINIGAME_TYPES.includes(type) ? type : 'aim';

  if (safeType === 'aim') {
    const total = Math.max(1, Math.trunc(toNumber(spec?.targetCount, 1)));
    const hits = clamp(Math.trunc(toNumber(input.hits, 0)), 0, total);
    const misses = Math.max(0, Math.trunc(toNumber(input.misses, 0)));
    const elapsed = Math.max(0, toNumber(input.elapsedMs, spec?.timeLimitMs ?? 10000));
    const limit = Math.max(1, toNumber(spec?.timeLimitMs, 10000));
    const accuracy = hits / total;
    const timeFactor = clamp(1 - elapsed / limit, 0, 1);
    const score = accuracy * 0.82 + timeFactor * 0.18;
    return resultBase(safeType, spec, score, hits >= Math.ceil(total * 0.6), {
      hits,
      misses,
      total,
      accuracy: Math.round(accuracy * 100) / 100,
      elapsedMs: Math.round(elapsed),
      grade: Math.round(score * 100),
    });
  }

  if (safeType === 'reflex') {
    const attempts = Math.max(1, Math.trunc(toNumber(spec?.attempts, 3)));
    const threshold = Math.max(120, toNumber(spec?.thresholdMs, 420));
    const times = Array.isArray(input.times) ? input.times.slice(0, attempts) : [];
    const successTimes = times.filter((time) => Number.isFinite(time) && time > 0 && time <= threshold);
    const quality = successTimes.reduce((total, time) => {
      const ratio = clamp(1 - Math.max(0, time - threshold * 0.35) / (threshold * 1.15), 0, 1);
      return total + ratio;
    }, 0);
    const early = Math.max(0, Math.trunc(toNumber(input.early, 0)));
    const score = clamp(successTimes.length / attempts, 0, 1) * 0.72 + (quality / attempts) * 0.28;
    const average = successTimes.length
      ? Math.round(successTimes.reduce((total, time) => total + time, 0) / successTimes.length)
      : null;
    return resultBase(safeType, spec, score, successTimes.length >= Math.ceil(attempts / 2), {
      hits: successTimes.length,
      misses: attempts - successTimes.length,
      total: attempts,
      early,
      averageReactionMs: average,
      thresholdMs: Math.round(threshold),
      accuracy: Math.round((successTimes.length / attempts) * 100) / 100,
      grade: Math.round(score * 100),
    });
  }

  const rounds = Array.isArray(spec?.rounds) ? spec.rounds : [];
  const answers = Array.isArray(input.answers) ? input.answers : [];
  const total = Math.max(1, rounds.length);
  let correct = 0;
  const review = rounds.map((round, index) => {
    const answer = answers[index] ?? null;
    const isCorrect = answer === round.correctId;
    if (isCorrect) correct += 1;
    return {
      id: round.id,
      answer,
      correctId: round.correctId,
      isCorrect,
      tip: round.tip,
    };
  });
  const score = correct / total;
  return resultBase(safeType, spec, score, correct >= Math.ceil(total * 0.6), {
    hits: correct,
    misses: total - correct,
    total,
    correct,
    accuracy: Math.round(score * 100) / 100,
    review,
    grade: Math.round(score * 100),
  });
}

/** Converte o resultado em qualidade de execução de -1 a 1. */
export function minigameExecutionQuality(result) {
  const score = clamp(toNumber(result?.score, 0), 0, 1);
  return Math.round((score * 2 - 1) * 100) / 100;
}

/** Rótulo curto para a UI não depender apenas de cor. */
export function minigameGradeLabel(result) {
  if (!result) return 'Sem execução';
  if (result.grade >= 80) return 'Execução limpa';
  if (result.grade >= 55) return 'Execução razoável';
  if (result.grade >= 30) return 'Execução instável';
  return 'Execução falhou';
}

export function minigameInstructions(spec) {
  return LOUD_MINIGAME_DESCRIPTIONS[spec?.type] ?? LOUD_MINIGAME_DESCRIPTIONS.aim;
}

export default {
  LOUD_MINIGAME_TYPES,
  LOUD_MINIGAME_LABELS,
  LOUD_MINIGAME_DESCRIPTIONS,
  minigameSpec,
  scoreMinigame,
  minigameExecutionQuality,
  minigameGradeLabel,
  minigameInstructions,
};
