import { test } from 'node:test';
import assert from 'node:assert/strict';

import { getLoudDay, getLoudScene, loudDays } from '../src/data/stories/rumo-a-loud/days/index.js';
import {
  applyLoudChoice,
  applyTrainingExecution,
  createLoudState,
  createMatchProgress,
  findLoudMinigame,
  recordLoudMinigame,
  resolveMatchDecision,
  sanitizeLoudState,
} from '../src/services/loud-engine.js';
import {
  LOUD_MINIGAME_LABELS,
  LOUD_MINIGAME_TYPES,
  minigameExecutionQuality,
  minigameGradeLabel,
  minigameInstructions,
  minigameSpec,
  scoreMinigame,
} from '../src/services/loud-minigames.js';

const lowStats = {
  mira: 20,
  movimentacao: 20,
  posicionamento: 20,
  leitura: 20,
  conhecimento: 20,
  comunicacao: 20,
  trabalhoEquipe: 20,
};
const highStats = {
  mira: 90,
  movimentacao: 90,
  posicionamento: 90,
  leitura: 90,
  conhecimento: 90,
  comunicacao: 90,
  trabalhoEquipe: 90,
};

test('cada tipo de minigame gera uma especificação determinística e rotulada', () => {
  for (const type of LOUD_MINIGAME_TYPES) {
    const options = { stats: highStats, difficulty: 0.5, seed: 4242 };
    const first = minigameSpec(type, options);
    const second = minigameSpec(type, options);

    assert.deepEqual(first, second, `${type} deveria ser determinístico`);
    assert.equal(first.type, type);
    assert.ok(LOUD_MINIGAME_LABELS[type]);
    assert.match(minigameInstructions(first), /\S/);
  }

  assert.equal(minigameSpec('desconhecido', { seed: 3 }).type, 'aim');
});

test('a mira fica mais difícil com atributos menores e mais fácil com atributos maiores', () => {
  const easy = minigameSpec('aim', { stats: highStats, difficulty: 0.6, seed: 19 });
  const hard = minigameSpec('aim', { stats: lowStats, difficulty: 0.6, seed: 19 });

  assert.ok(easy.difficulty < hard.difficulty);
  assert.ok(easy.targetCount <= hard.targetCount);
  assert.ok(easy.timeLimitMs >= hard.timeLimitMs);
  assert.ok(easy.targetSize >= hard.targetSize);
  assert.ok(hard.targetCount >= 3);

  for (const target of hard.targets) {
    assert.ok(target.x >= 8 && target.x <= 92);
    assert.ok(target.y >= 12 && target.y <= 84);
  }
  assert.equal(new Set(hard.targets.map((target) => target.id)).size, hard.targets.length);
});

test('o reflexo mede janela de reação e reserva tempo total para a UI', () => {
  const easy = minigameSpec('reflex', { stats: highStats, difficulty: 0.55, seed: 77 });
  const hard = minigameSpec('reflex', { stats: lowStats, difficulty: 0.55, seed: 77 });

  assert.ok(easy.thresholdMs > hard.thresholdMs);
  assert.equal(easy.attempts, 3);
  assert.equal(easy.delays.length, 3);
  assert.ok(easy.totalTimeMs > easy.delays.reduce((total, delay) => total + delay, 0));
  assert.ok(hard.delays.every((delay) => delay >= 850 && delay <= 2050));
});

test('leitura e habilidade têm perguntas embaralhadas mas resposta correta identificável', () => {
  for (const type of ['leitura', 'habilidade']) {
    const spec = minigameSpec(type, { stats: lowStats, difficulty: 0.6, seed: 101 });
    assert.equal(spec.rounds.length, 2);

    for (const round of spec.rounds) {
      assert.ok(round.prompt);
      assert.equal(round.options.length, 3);
      assert.ok(round.options.some((option) => option.id === round.correctId));
      assert.ok(round.tip);
      assert.equal(new Set(round.options.map((option) => option.id)).size, 3);
    }

    const correct = scoreMinigame(type, spec, {
      answers: spec.rounds.map((round) => round.correctId),
    });
    assert.equal(correct.grade, 100);
    assert.equal(correct.success, true);
    assert.equal(minigameExecutionQuality(correct), 1);

    const wrong = scoreMinigame(type, spec, { answers: [null, null] });
    assert.equal(wrong.grade, 0);
    assert.equal(wrong.success, false);
    assert.equal(minigameExecutionQuality(wrong), -1);
  }
});

test('a pontuação de mira separa precisão, tempo e falha', () => {
  const spec = minigameSpec('aim', { stats: lowStats, difficulty: 0.5, seed: 8 });
  const perfect = scoreMinigame('aim', spec, {
    hits: spec.targetCount,
    misses: 0,
    elapsedMs: 0,
  });
  assert.equal(perfect.grade, 100);
  assert.equal(perfect.success, true);

  const zero = scoreMinigame('aim', spec, {
    hits: 0,
    misses: 4,
    elapsedMs: spec.timeLimitMs,
  });
  assert.equal(zero.grade, 0);
  assert.equal(zero.success, false);

  const partialHits = Math.ceil(spec.targetCount * 0.6);
  const partial = scoreMinigame('aim', spec, {
    hits: partialHits,
    misses: 1,
    elapsedMs: spec.timeLimitMs / 2,
  });
  assert.equal(partial.success, true);
  assert.ok(partial.grade > 0 && partial.grade < 100);
});

test('a pontuação de reflexo trata reação, antecipação e ausência de resposta', () => {
  const spec = minigameSpec('reflex', { stats: highStats, difficulty: 0.5, seed: 12 });
  const fast = scoreMinigame('reflex', spec, {
    times: [spec.thresholdMs * 0.4, spec.thresholdMs * 0.5, spec.thresholdMs * 0.6],
    early: 0,
  });
  assert.equal(fast.success, true);
  assert.ok(fast.grade > 70);

  const none = scoreMinigame('reflex', spec, { times: [null, null, null], early: 3 });
  assert.equal(none.success, false);
  assert.equal(none.grade, 0);
  assert.equal(none.early, 3);
});

test('qualidade de execução e rótulos acompanham a nota sem depender de cor', () => {
  assert.equal(minigameExecutionQuality({ score: 0 }), -1);
  assert.equal(minigameExecutionQuality({ score: 0.5 }), 0);
  assert.equal(minigameExecutionQuality({ score: 1 }), 1);
  assert.equal(minigameExecutionQuality(null), -1);

  assert.equal(minigameGradeLabel({ grade: 90 }), 'Execução limpa');
  assert.equal(minigameGradeLabel({ grade: 60 }), 'Execução razoável');
  assert.equal(minigameGradeLabel({ grade: 40 }), 'Execução instável');
  assert.equal(minigameGradeLabel({ grade: 10 }), 'Execução falhou');
  assert.equal(minigameGradeLabel(null), 'Sem execução');
});

test('um treino aplica a escolha e a execução uma única vez, mesmo após recarregar', () => {
  const scene = getLoudScene(getLoudDay('day-02'), 'd2-05');
  const choice = scene.choices.find((item) => item.id === 'd2-05-a');
  assert.ok(choice?.minigame);

  const fresh = createLoudState({}, 2026);
  const execution = {
    type: choice.minigame,
    grade: 92,
    score: 0.92,
    success: true,
    quality: minigameExecutionQuality({ score: 0.92 }),
  };

  const first = applyTrainingExecution(fresh, choice, execution, scene.id);
  const recordId = `training:${scene.id}:${choice.id}`;
  assert.ok(first.state.choices.includes(choice.id));
  assert.equal(findLoudMinigame(first.state, recordId)?.grade, 92);
  assert.equal(first.state.minigames.filter((entry) => entry.id === recordId).length, 1);

  const second = applyTrainingExecution(first.state, choice, execution, scene.id);
  assert.deepEqual(second.state.stats, first.state.stats);
  assert.deepEqual(second.state.relationships, first.state.relationships);
  assert.equal(second.state.clock, first.state.clock);
  assert.equal(second.state.minigames.filter((entry) => entry.id === recordId).length, 1);
});

test('recarregar no meio do treino preserva a pendência e não duplica a recompensa', () => {
  const scene = getLoudScene(getLoudDay('day-02'), 'd2-05');
  const choice = scene.choices.find((item) => item.id === 'd2-05-b');
  const { state } = applyLoudChoice(createLoudState({}, 55), choice, scene.id);

  const pending = {
    source: 'training',
    type: choice.minigame,
    sceneId: scene.id,
    choiceId: choice.id,
    roundIndex: 0,
    specSeed: 9090,
    difficulty: 0.5,
  };

  const saved = sanitizeLoudState({
    ...state,
    sceneId: scene.id,
    pendingMinigame: pending,
  });
  assert.deepEqual(saved.pendingMinigame, pending);

  const execution = { type: choice.minigame, grade: 40, score: 0.4, success: false };
  const resumed = applyTrainingExecution(saved, choice, execution, scene.id);
  assert.equal(findLoudMinigame(resumed.state, `training:${scene.id}:${choice.id}`)?.grade, 40);
  assert.equal(resumed.state.choices.filter((id) => id === choice.id).length, 1);
});

test('uma falha de execução não encerra a partida e fica registrada separada da decisão', () => {
  const match = getLoudScene(getLoudDay('day-02'), 'd2-06').match;
  const minigameRoundIndex = match.rounds.findIndex((round) => round.minigame);
  assert.ok(minigameRoundIndex >= 0);

  let state = createLoudState({}, 314);
  let progress = createMatchProgress(match);
  let guard = 0;

  while (progress.roundIndex < minigameRoundIndex && guard < 20) {
    guard += 1;
    const round = match.rounds[progress.roundIndex];
    const choice = round.choices[0];
    const before = progress;
    const result = resolveMatchDecision(state, match, progress, choice);
    state = result.state;
    progress = result.progress;
    assert.equal(result.matchOver, false);
    assert.ok(progress.roundIndex > before.roundIndex);
  }

  const round = match.rounds[minigameRoundIndex];
  const choice = round.choices[0];
  const pending = {
    source: 'match',
    type: round.minigame,
    sceneId: 'd2-06',
    choiceId: choice.id,
    roundIndex: minigameRoundIndex,
    specSeed: 222,
    difficulty: match.difficulty,
  };
  const failed = {
    type: round.minigame,
    grade: 0,
    score: 0,
    success: false,
    quality: minigameExecutionQuality({ score: 0 }),
  };

  const result = resolveMatchDecision(
    state,
    match,
    { ...progress, pending },
    choice,
    failed,
  );

  assert.equal(result.progress.pending, null);
  assert.equal(result.progress.executions.length, 1);
  assert.equal(result.progress.executions[0].roundIndex, minigameRoundIndex);
  assert.equal(result.progress.executions[0].type, round.minigame);
  assert.equal(result.progress.executions[0].success, false);
  assert.equal(
    findLoudMinigame(result.state, `match:${match.id}:${round.id}`)?.success,
    false,
  );

  if (!result.matchOver) {
    assert.equal(result.progress.status, 'playing');
    assert.ok(result.progress.roundIndex > minigameRoundIndex);
    const nextRound = match.rounds[result.progress.roundIndex];
    if (nextRound) {
      const nextResult = resolveMatchDecision(
        result.state,
        match,
        result.progress,
        nextRound.choices[0],
      );
      assert.equal(nextResult.progress.status === 'complete' || nextResult.progress.roundIndex > result.progress.roundIndex, true);
    }
  }
});

test('execução alta e baixa mudam o round de forma determinística para algum seed', () => {
  const match = getLoudScene(getLoudDay('day-02'), 'd2-06').match;
  const minigameRoundIndex = match.rounds.findIndex((round) => round.minigame);

  function play(seed, quality) {
    let state = createLoudState({}, seed);
    let progress = createMatchProgress(match);
    let guard = 0;
    while (progress.roundIndex < minigameRoundIndex && guard < 20) {
      guard += 1;
      const round = match.rounds[progress.roundIndex];
      const result = resolveMatchDecision(state, match, progress, round.choices[0]);
      state = result.state;
      progress = result.progress;
    }
    const round = match.rounds[minigameRoundIndex];
    const choice = round.choices[0];
    const execution = {
      type: round.minigame,
      grade: quality > 0 ? 100 : 0,
      score: quality > 0 ? 1 : 0,
      success: quality > 0,
      quality,
    };
    return resolveMatchDecision(state, match, progress, choice, execution).progress.log.at(-1);
  }

  let foundDifference = false;
  for (let seed = 1; seed <= 120; seed += 1) {
    const low = play(seed, -1);
    const high = play(seed, 1);
    if (low?.won !== high?.won) {
      foundDifference = true;
      break;
    }
  }
  assert.equal(foundDifference, true, 'algum seed deveria refletir a diferença de execução');
});

test('o save antigo sem campos de minigame continua carregando com padrões seguros', () => {
  const old = createLoudState({ name: 'Davi', age: 17 }, 88);
  delete old.minigames;
  delete old.pendingMinigame;
  if (old.match) {
    delete old.match.pending;
    delete old.match.executions;
  }

  const clean = sanitizeLoudState(old);
  assert.deepEqual(clean.minigames, []);
  assert.equal(clean.pendingMinigame, null);
  if (clean.match) {
    assert.equal(clean.match.pending, null);
    assert.deepEqual(clean.match.executions, []);
  }
});

test('o sanitizador preserva execuções e pendências válidas e descarta inválidas', () => {
  const base = createLoudState({}, 9);
  const pending = {
    source: 'match',
    type: 'aim',
    sceneId: 'd2-06',
    choiceId: 'r2-a',
    roundIndex: 1,
    specSeed: 12,
    difficulty: 0.7,
  };
  const execution = {
    roundIndex: 1,
    type: 'aim',
    choiceId: 'r2-a',
    grade: 88,
    score: 0.88,
    success: true,
  };

  const clean = sanitizeLoudState({
    ...base,
    pendingMinigame: pending,
    minigames: [
      {
        id: 'training:d2-05:d2-05-a',
        type: 'habilidade',
        source: 'training',
        sceneId: 'd2-05',
        roundIndex: 0,
        grade: 77,
        score: 0.77,
        success: true,
        at: 400,
      },
      { id: 'lixo', type: 'inexistente' },
    ],
    match: {
      ...createMatchProgress(
        getLoudScene(getLoudDay('day-02'), 'd2-06').match,
      ),
      pending,
      executions: [execution, { type: 'inexistente' }],
    },
  });

  assert.equal(clean.pendingMinigame.type, 'aim');
  assert.equal(clean.pendingMinigame.roundIndex, 1);
  assert.equal(clean.minigames.length, 2);
  assert.equal(clean.minigames[0].id, 'training:d2-05:d2-05-a');
  assert.equal(clean.minigames[1].type, 'aim');
  assert.equal(clean.match.pending.type, 'aim');
  assert.equal(clean.match.executions.length, 2);
  assert.equal(clean.match.executions[0].grade, 88);
  assert.equal(clean.match.executions[1].type, 'aim');
});

test('registrar o mesmo minigame duas vezes substitui em vez de duplicar', () => {
  const base = createLoudState({}, 4);
  const entry = {
    id: 'match:scrim-costa-01:r2',
    type: 'aim',
    source: 'match',
    sceneId: 'scrim-costa-01',
    roundIndex: 1,
    grade: 20,
    score: 0.2,
    success: false,
    at: 500,
  };
  const once = recordLoudMinigame(base, entry);
  const twice = recordLoudMinigame(once, { ...entry, grade: 90, score: 0.9, success: true });

  assert.equal(twice.minigames.filter((item) => item.id === entry.id).length, 1);
  assert.equal(findLoudMinigame(twice, entry.id).grade, 90);
});

test('os dias usam minigames válidos em treinos e rounds narrativos', () => {
  let trainingCount = 0;
  let matchCount = 0;

  for (const day of loudDays) {
    for (const scene of day.scenes) {
      for (const choice of scene.choices ?? []) {
        if (!choice.minigame) continue;
        trainingCount += 1;
        assert.ok(LOUD_MINIGAME_TYPES.includes(choice.minigame));
        assert.ok(choice.next, 'treino precisa continuar a narrativa');
      }

      for (const round of scene.match?.rounds ?? []) {
        if (!round.minigame) continue;
        matchCount += 1;
        assert.ok(LOUD_MINIGAME_TYPES.includes(round.minigame));
        assert.ok(scene.match.next, 'partida precisa continuar a narrativa');
      }
    }
  }

  assert.ok(trainingCount >= 6);
  assert.ok(matchCount >= 4);
});
