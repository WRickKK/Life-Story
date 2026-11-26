import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateCharacter } from '../src/utils/validation.js';

const story = JSON.parse(
  readFileSync(new URL('../src/data/stories/rumo-a-base/story.json', import.meta.url), 'utf8'),
);

const validValues = {
  name: '  Davi   Silva ',
  age: '18',
  originId: 'periferia',
  traitIds: ['determinacao', 'visao'],
};

test('aceita um personagem válido e normaliza nome e idade', () => {
  const result = validateCharacter(validValues, story);

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.normalized.name, 'Davi Silva');
  assert.equal(result.normalized.age, 18);
  assert.deepEqual(result.normalized.traitIds, ['determinacao', 'visao']);
});

test('rejeita nome vazio e caracteres inválidos', () => {
  const missing = validateCharacter({ ...validValues, name: '   ' }, story);
  assert.equal(missing.valid, false);
  assert.match(missing.errors.name, /Digite o nome/);

  const invalid = validateCharacter({ ...validValues, name: 'Davi123' }, story);
  assert.equal(invalid.valid, false);
  assert.match(invalid.errors.name, /apenas letras/);
});

test('rejeita idade fora do intervalo da história', () => {
  const result = validateCharacter({ ...validValues, age: '15' }, story);

  assert.equal(result.valid, false);
  assert.match(result.errors.age, /entre 16 e 21/);
});

test('exige uma origem válida', () => {
  const missing = validateCharacter({ ...validValues, originId: '' }, story);
  assert.equal(missing.valid, false);
  assert.match(missing.errors.origin, /Escolha uma origem/);

  const unknown = validateCharacter({ ...validValues, originId: 'inexistente' }, story);
  assert.equal(unknown.valid, false);
});

test('exige exatamente dois traços válidos', () => {
  const oneTrait = validateCharacter({ ...validValues, traitIds: ['determinacao'] }, story);
  assert.equal(oneTrait.valid, false);
  assert.match(oneTrait.errors.traits, /exatamente 2/);

  const withInvalid = validateCharacter(
    { ...validValues, traitIds: ['determinacao', 'visao', 'inexistente'] },
    story,
  );
  assert.equal(withInvalid.valid, true);
  assert.deepEqual(withInvalid.normalized.traitIds, ['determinacao', 'visao']);
});

test('a história demonstrativa tem os dados necessários', () => {
  assert.equal(story.id, 'rumo-a-base');
  assert.equal(story.availability, 'available');
  assert.ok(story.intro.length >= 2);
  assert.ok(story.origins.length >= 2);
  assert.ok(story.traits.length >= 2);
  assert.equal(story.ageRange.min, 16);
  assert.equal(story.ageRange.max, 21);
});
