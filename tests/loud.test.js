import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  loudDays,
  getLoudDay,
  getLoudDayByNumber,
  getLoudScene,
} from '../src/data/stories/rumo-a-loud/days/index.js';
import { loudCharacters } from '../src/data/stories/rumo-a-loud/characters.js';
import {
  LOUD_MAX_DAY,
  applyLoudChoice,
  completeLoudDay,
  createLoudState,
  formatClock,
  matchesLoudCondition,
  nextDayId,
  parseClock,
  periodOf,
  sanitizeLoudState,
  simulateMatch,
  startLoudDay,
  validateLoudStory,
  visibleLoudChoices,
} from '../src/services/loud-engine.js';

const characterIds = loudCharacters.map((character) => character.id);

function playDay(initialState, day) {
  let state = startLoudDay(initialState, day);
  let sceneId = day.start;
  let guard = 0;

  while (sceneId && guard < 60) {
    guard += 1;
    const scene = getLoudScene(day, sceneId);
    assert.ok(scene, `${day.id} deveria ter a cena ${sceneId}`);

    const previousClock = state.clock;
    state = {
      ...state,
      sceneId: scene.id,
      lineIndex: 0,
      location: scene.location ?? state.location,
      clock: Math.max(state.clock, parseClock(scene.at ?? scene.time) ?? state.clock),
    };
    assert.ok(state.clock >= previousClock, `o relógio regrediu em ${day.id}/${scene.id}`);

    if (scene.match) {
      const picks = scene.match.rounds.map((round) => round.choices[0].id);
      const result = simulateMatch(state, scene.match, picks);
      state = result.state;
      assert.equal(result.progress.status, 'complete');
      sceneId = scene.match.next;
      continue;
    }

    const choices = visibleLoudChoices(scene, state);
    if (choices.length) {
      const choice = choices[0];
      const before = state;
      const outcome = applyLoudChoice(state, choice, scene.id);
      state = outcome.state;
      assert.ok(state.clock >= before.clock, `a escolha ${choice.id} atrasou o relógio`);
      sceneId = choice.next;
      continue;
    }

    sceneId = scene.next ?? null;
  }

  assert.ok(guard < 60, `${day.id} entrou em laço`);
  return completeLoudDay(state, day);
}

test('o conteúdo de Rumo à LOUD passa na validação estrutural', () => {
  assert.doesNotThrow(() => validateLoudStory(loudDays, { characterIds }));
  assert.equal(loudDays.length, LOUD_MAX_DAY);
  assert.equal(getLoudDay('day-06'), null);
  assert.equal(getLoudDayByNumber(6), null);

  loudDays.forEach((day, index) => {
    assert.equal(day.number, index + 1);
    assert.equal(day.id, `day-${String(index + 1).padStart(2, '0')}`);
    assert.ok(day.scenes.length > 0);
    assert.ok(getLoudScene(day, day.start), `${day.id} deve ter uma cena inicial válida`);
  });
});

test('cada dia tem horário coerente, escolhas contextuais e partidas jogáveis', () => {
  for (const day of loudDays) {
    let previous = -1;
    for (const scene of day.scenes) {
      const at = parseClock(scene.at ?? scene.time);
      assert.notEqual(at, null, `${day.id}/${scene.id} precisa de um horário válido`);
      assert.ok(at >= previous, `${day.id}/${scene.id} tem horário fora de ordem`);
      previous = at;

      if (scene.choices !== undefined) {
        assert.ok(scene.choices.length >= 2 && scene.choices.length <= 4);
        for (const choice of scene.choices) {
          assert.ok(choice.text);
          assert.ok(choice.next);
          assert.ok(Number.isFinite(choice.advance) && choice.advance > 0);
        }
      }

      if (scene.match) {
        assert.ok(scene.match.target >= 3, `${scene.match.id} precisa de alvo de rounds`);
        assert.ok(scene.match.rounds.length >= 2);
        for (const round of scene.match.rounds) {
          assert.ok(round.choices.length >= 2 && round.choices.length <= 4);
        }
      }
    }
  }
});

test('a jornada completa atravessa os cinco dias sem regredir o relógio', () => {
  let state = createLoudState({ name: 'Davi', age: 17 }, 20260214);

  for (const day of loudDays) {
    state = playDay(state, day);

    if (day.number < LOUD_MAX_DAY) {
      assert.equal(state.finished, false);
      assert.equal(nextDayId(day), day.ending.next);
      assert.ok(getLoudDay(state.daysComplete.at(-1)));
    } else {
      assert.equal(state.finished, true);
      assert.equal(nextDayId(day), null);
    }
  }

  assert.equal(state.finished, true);
  assert.equal(state.day, 5);
  assert.equal(state.daysComplete.length, LOUD_MAX_DAY);
  assert.equal(new Set(state.daysComplete).size, LOUD_MAX_DAY);
});

test('o Dia 05 encerra a versão e não abre o Dia 06', () => {
  const day = getLoudDay('day-05');
  assert.ok(day);
  assert.equal(day.ending.next, undefined);
  assert.equal(day.ending.final.heading, 'MAIS HISTÓRIA A SER ADICIONADA');
  assert.equal(day.ending.final.message, 'Aguarde a atualização.');
  assert.equal(loudDays.some((item) => item.id === 'day-06'), false);

  const finished = completeLoudDay(createLoudState({}, 9), day);
  assert.equal(finished.finished, true);
  assert.equal(nextDayId(day), null);
});

test('sanitizeLoudState rejeita lixo e corrige valores fora de faixa', () => {
  assert.equal(sanitizeLoudState(null), null);
  assert.equal(sanitizeLoudState({ version: 2, storyId: 'rumo-a-loud' }), null);
  assert.equal(sanitizeLoudState({ version: 1, storyId: 'outra-historia' }), null);

  const base = createLoudState({ name: '  Davi  ', age: 17 }, 77);
  const dirty = {
    ...base,
    day: 99,
    clock: 9999,
    energy: -40,
    money: -10,
    reputation: 900,
    role: 'funcao-inexistente',
    stats: { ...base.stats, mira: 500, leitura: -20 },
    relationships: { ...base.relationships, caio: 400, mae: -30 },
    flags: ['a', 'a', '', 3],
    daysComplete: ['day-01', 'day-06', 'day-05', 'day-05'],
    character: { ...base.character, name: '   ', age: 500 },
  };

  const clean = sanitizeLoudState(dirty);
  assert.equal(clean.day, 5);
  assert.equal(clean.dayId, 'day-05');
  assert.equal(clean.clock, 23 * 60 + 59);
  assert.equal(clean.energy, 0);
  assert.equal(clean.money, 0);
  assert.equal(clean.reputation, 100);
  assert.equal(clean.role, null);
  assert.equal(clean.stats.mira, 99);
  assert.equal(clean.stats.leitura, 1);
  assert.equal(clean.relationships.caio, 100);
  assert.equal(clean.relationships.mae, 0);
  assert.deepEqual(clean.flags, ['a']);
  assert.deepEqual(clean.daysComplete, ['day-01', 'day-05']);
  assert.equal(clean.character.name, 'Davi');
  assert.equal(clean.character.age, 99);
});

test('aplicar uma escolha altera relógio, atributos, flags e histórico', () => {
  const scene = getLoudScene(getLoudDay('day-02'), 'd2-05');
  const choice = scene.choices.find((item) => item.id === 'd2-05-a');
  assert.ok(choice);

  const before = createLoudState({}, 31);
  const result = applyLoudChoice(before, choice, scene.id);

  assert.equal(before.clock, 400);
  assert.equal(result.state.clock, before.clock + choice.advance);
  assert.ok(result.state.flags.includes('entrada:equipe'));
  assert.ok(result.state.choices.includes('d2-05-a'));
  assert.ok(result.state.stats.trabalhoEquipe > before.stats.trabalhoEquipe);
  assert.ok(result.state.stats.posicionamento > before.stats.posicionamento);
  assert.ok(result.state.relationships.pedro > before.relationships.pedro);
  assert.equal(result.feedback, choice.feedback);
  assert.equal(result.state.history.at(-1).sceneId, scene.id);
  assert.equal(result.state.history.at(-1).choiceId, 'd2-05-a');
  assert.equal(before.flags.length, 0);
});

test('escolhas condicionais aparecem apenas quando o estado permite', () => {
  const scene = getLoudScene(getLoudDay('day-05'), 'd5-01');
  const base = createLoudState({}, 5);

  const withoutFlag = visibleLoudChoices(scene, base).map((choice) => choice.id);
  assert.deepEqual(withoutFlag, ['d5-01-a', 'd5-01-b', 'd5-01-c']);

  const withFlag = visibleLoudChoices(scene, { ...base, flags: ['torneio:inscrito'] }).map(
    (choice) => choice.id,
  );
  assert.equal(withFlag.includes('d5-01-a'), false);
  assert.equal(withFlag.includes('d5-01-d'), true);

  assert.equal(matchesLoudCondition({ flags: ['x'] }, { ...base, flags: ['x'] }), true);
  assert.equal(matchesLoudCondition({ flags: ['x'] }, base), false);
  assert.equal(matchesLoudCondition({ notFlags: ['x'] }, { ...base, flags: ['x'] }), false);
  assert.equal(
    matchesLoudCondition({ minStats: { mira: 60 } }, { ...base, stats: { ...base.stats, mira: 60 } }),
    true,
  );
  assert.equal(matchesLoudCondition({ minStats: { mira: 99 } }, base), false);
  assert.equal(matchesLoudCondition({ maxEnergy: 10 }, base), false);
});

test('relógio, período e formatação funcionam em 24 horas', () => {
  assert.equal(parseClock('06:40'), 400);
  assert.equal(parseClock('23:59'), 1439);
  assert.equal(parseClock('24:00'), 1439);
  assert.equal(parseClock('7:05'), 425);
  assert.equal(parseClock('invalido'), null);
  assert.equal(parseClock(undefined), null);

  assert.equal(formatClock(400), '06:40');
  assert.equal(formatClock(1439), '23:59');
  assert.equal(formatClock(0), '00:00');
  assert.equal(formatClock(9999), '23:59');

  assert.equal(periodOf(5 * 60), 'Madrugada');
  assert.equal(periodOf(7 * 60), 'Manhã');
  assert.equal(periodOf(13 * 60), 'Tarde');
  assert.equal(periodOf(20 * 60), 'Noite');
});

test('as partidas terminam, respeitam o alvo e podem ser vitória ou derrota', () => {
  const matchScenes = loudDays.flatMap((day) =>
    day.scenes.filter((scene) => scene.match).map((scene) => ({ day, scene })),
  );

  assert.equal(matchScenes.length, 4);
  const ids = new Set();

  for (const { scene } of matchScenes) {
    const match = scene.match;
    assert.equal(match.target, 5);
    assert.ok(match.difficulty >= 0.44 && match.difficulty <= 0.6);
    assert.equal(ids.has(match.id), false);
    ids.add(match.id);

    const outcomes = new Set();
    for (let seed = 1; seed <= 30; seed += 1) {
      const state = createLoudState({}, seed);
      const picks = match.rounds.map((round) => round.choices[0].id);
      const { progress } = simulateMatch(state, match, picks);

      assert.equal(progress.status, 'complete');
      assert.ok(progress.result === 'win' || progress.result === 'loss');
      assert.equal(Math.max(progress.us, progress.them), match.target);
      assert.ok(Math.min(progress.us, progress.them) < match.target);
      assert.equal(progress.result, progress.us > progress.them ? 'win' : 'loss');
      outcomes.add(progress.result);
    }

    assert.deepEqual([...outcomes].sort(), ['loss', 'win']);
  }
});

test('o Dia 02 preserva a canon: Davi é Duelista e a entrada pode esperar o time', () => {
  const day = getLoudDay('day-02');
  const roleScene = getLoudScene(day, 'd2-04');
  const entryScene = getLoudScene(day, 'd2-05');

  assert.ok(roleScene && entryScene);
  assert.equal(roleScene.choices.length, 3);
  for (const choice of roleScene.choices) {
    assert.equal(choice.changes.role, 'duelista');
    assert.ok(choice.effects.includes('role:duelista'));
  }

  const teamEntry = entryScene.choices.find((choice) => choice.effects.includes('entrada:equipe'));
  assert.ok(teamEntry);
  assert.match(teamEntry.text, /Esperar o flash do Pedro/);
  assert.equal(teamEntry.next, 'd2-06');

  const match = getLoudScene(day, 'd2-06').match;
  assert.equal(match.id, 'scrim-costa-01');
  assert.equal(match.map, 'Costa');
  assert.ok(match.agent);
  assert.ok(match.side);
});
