import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  matchesCondition,
  interpolate,
  resolveEnding,
  validateEndingSet,
  validateSceneGraph,
} from '../src/services/chapter-engine.js';

const root = new URL('../src/data/stories/rumo-a-base/', import.meta.url);

function readJson(path) {
  return JSON.parse(readFileSync(new URL(path, root), 'utf8'));
}

const characters = readJson('characters.json').characters;
const consequences = readJson('consequences.json');
const endings = readJson('endings/endings.json');
const chapters = ['01', '02', '03', '04', '05', '06'].map((number) =>
  readJson(`chapters/chapter-${number}.json`),
);
const characterIds = characters.map((character) => character.id);
const flagIds = Object.keys(consequences.flags);

function collectEffects(chapter) {
  return chapter.scenes.flatMap((scene) =>
    (scene.choices ?? []).flatMap((choice) => choice.effects ?? []),
  );
}

test('os seis capítulos passam pela validação do motor', () => {
  for (const chapter of chapters) {
    assert.equal(
      validateSceneGraph(chapter, {
        characterIds,
        title: `capítulo ${chapter.number}`,
      }),
      true,
    );
    assert.ok(chapter.scenes.length > 0);
  }
});

test('todas as flags usadas estão registradas em consequences.json', () => {
  const used = new Set(chapters.flatMap(collectEffects));
  const missing = [...used].filter((flag) => !flagIds.includes(flag));
  const unused = flagIds.filter((flag) => !used.has(flag));

  assert.deepEqual(missing, []);
  assert.deepEqual(unused, []);
});

test('os cinco finais são válidos e usam apenas flags registradas', () => {
  assert.equal(
    validateEndingSet(endings, {
      characterIds,
      flagIds,
    }),
    true,
  );

  assert.equal(endings.endings.length, 5);
  assert.deepEqual(
    endings.endings.map((ending) => ending.letter),
    ['A', 'B', 'C', 'D', 'E'],
  );
  assert.ok(endings.endings.every((ending) => ending.final?.title));
});

test('a trajetória de Rafael e do time resolve o final A', () => {
  const result = resolveEnding(
    [
      'rafael_trust',
      'rafael_humble',
      'team_first',
      'team_play',
      'final_team',
      'final_pass_gabriel',
      'pass_gabriel',
      'resilience_accept',
      'mariana_honest',
      'mariana_honesty',
      'gabriel_supported',
      'lucas_respect',
      'final_humility',
      'andre_noticed',
      'first_observant',
      'remember_origin',
      'gabriel_bond',
      'family_balance',
      'final_support_gabriel',
      'final_listen_lucas',
    ],
    endings,
  );

  assert.equal(result.ending.id, 'ending-a');
});

test('a trajetória observada e humilde resolve o final B', () => {
  const result = resolveEnding(
    [
      'rafael_observed',
      'final_humility',
      'resilience_accept',
      'rafael_trust',
      'andre_curious',
      'pressure_open',
      'mariana_honest',
      'safe_play',
      'final_safe',
      'self_doubt',
      'goal_focus',
      'first_honest',
      'final_focus',
      'andre_noticed',
      'gabriel_trust',
      'mariana_honesty',
      'team_play',
      'team_first',
      'final_listen_lucas',
      'final_friend_gabriel',
      'resilience_hide',
    ],
    endings,
  );

  assert.equal(result.ending.id, 'ending-b');
});

test('a trajetória individual e persistente resolve o final C', () => {
  const result = resolveEnding(
    [
      'goal_focus',
      'self_path',
      'self_focused',
      'final_individual',
      'shot_self',
      'final_shot',
      'risk_play',
      'final_risk',
      'self_doubt',
      'remember_origin',
      'extra_training',
      'training_extra',
      'final_focus',
      'final_solitude',
      'rafael_prove',
      'lucas_amused',
      'gabriel_ease',
      'mariana_promise',
    ],
    endings,
  );

  assert.equal(result.ending.id, 'ending-c');
});

test('a trajetória de risco e André resolve o final D', () => {
  const result = resolveEnding(
    [
      'andre_curious',
      'andre_noticed',
      'lucas_amused',
      'lucas_challenged',
      'first_confident',
      'shot_self',
      'final_shot',
      'risk_play',
      'self_first',
      'final_individual',
      'final_pride',
      'final_rival_lucas',
      'rafael_prove',
      'gabriel_ease',
      'final_solitude',
    ],
    endings,
  );

  assert.equal(result.ending.id, 'ending-d');
});

test('a trajetória de família e descanso resolve o final E', () => {
  const result = resolveEnding(
    [
      'family_balance',
      'home_duty',
      'rest_needed',
      'rest_choice',
      'mariana_honest_fear',
      'mariana_honesty',
      'mariana_honest',
      'self_doubt',
      'pressure_hide',
      'gabriel_distance',
      'final_solitude',
      'final_silence',
      'self_path',
    ],
    endings,
  );

  assert.equal(result.ending.id, 'ending-e');
});

test('sem flags suficientes, o final de reserva é o B', () => {
  const result = resolveEnding([], endings);
  assert.equal(result.ending.id, 'ending-b');
});

test('os capítulos se encadeiam e o sexto resolve o final', () => {
  for (let index = 0; index < chapters.length - 1; index += 1) {
    const chapter = chapters[index];
    const next = chapters[index + 1];
    assert.equal(chapter.ending.next, next.id);
  }

  assert.equal(chapters[5].ending.resolveEnding, true);
  assert.equal(chapters[5].ending.next, undefined);
});

test('toda escolha tem id, destino, pelo menos um efeito e não repete ids', () => {
  for (const chapter of chapters) {
    const choiceIds = new Set();
    for (const scene of chapter.scenes) {
      for (const choice of scene.choices ?? []) {
        assert.ok(choice.id);
        assert.equal(choiceIds.has(choice.id), false);
        choiceIds.add(choice.id);
        assert.ok(choice.next);
        assert.ok(choice.effects.length >= 1);
      }
    }
  }
});

test('condições combinam flags, anyFlags, notFlags, origem e traços', () => {
  assert.equal(matchesCondition({ flags: ['a', 'b'] }, { flags: ['a', 'b'] }), true);
  assert.equal(matchesCondition({ flags: ['a', 'b'] }, { flags: ['a'] }), false);
  assert.equal(matchesCondition({ anyFlags: ['a', 'b'] }, { flags: ['b'] }), true);
  assert.equal(matchesCondition({ notFlags: ['a'] }, { flags: ['a'] }), false);
  assert.equal(matchesCondition({ origins: ['periferia'] }, { originId: 'periferia' }), true);
  assert.equal(matchesCondition({ traits: ['visao'] }, { traitIds: ['visao'] }), true);
});

test('a interpolação usa nome, primeiro nome, idade e origem', () => {
  assert.equal(
    interpolate('{{name}} tem {{age}} anos e veio da {{origin}}.', {
      name: 'Davi Silva',
      first: 'Davi',
      age: 18,
      originName: 'periferia',
    }),
    'Davi Silva tem 18 anos e veio da periferia.',
  );
});

test('a história não fixa Henrique como protagonista', () => {
  const serialized = JSON.stringify({ chapters, endings, consequences }).toLowerCase();
  assert.equal(serialized.includes('henrique'), false);
});
