import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolveEnding, visibleChoices } from '../src/services/chapter-engine.js';

const root = new URL('../src/data/stories/rumo-a-base/', import.meta.url);

function readJson(path) {
  return JSON.parse(readFileSync(new URL(path, root), 'utf8'));
}

const chapters = ['01', '02', '03', '04', '05', '06'].map((number) =>
  readJson(`chapters/chapter-${number}.json`),
);
const endings = readJson('endings/endings.json');

function walk(pickChoice) {
  const flags = new Set();
  const trail = [];

  for (const chapter of chapters) {
    let scene = chapter.scenes.find((item) => item.id === chapter.start);
    let guard = 0;

    while (guard < 200) {
      guard += 1;
      const choices = visibleChoices(scene, { flags: [...flags] });

      if (choices.length) {
        const choice = pickChoice(choices, chapter, scene);
        trail.push(choice.id);
        (choice.effects ?? []).forEach((flag) => flags.add(flag));
        scene = chapter.scenes.find((item) => item.id === choice.next);
        continue;
      }

      if (scene.next) {
        scene = chapter.scenes.find((item) => item.id === scene.next);
        continue;
      }

      break;
    }

    assert.ok(guard < 200, `laço detectado no capítulo ${chapter.number}`);
  }

  return {
    ending: resolveEnding([...flags], endings).ending,
    flags: [...flags],
    trail,
  };
}

test('uma trajetória completa sempre termina em um dos cinco finais', () => {
  const result = walk((choices) => choices[0]);

  assert.ok(['A', 'B', 'C', 'D', 'E'].includes(result.ending.letter));
  assert.ok(result.trail.length > 10);
  assert.ok(result.flags.length > 10);
});

test('escolhas distintas ao longo da jornada produzem finais distintos', () => {
  const first = walk((choices) => choices[0]);
  const second = walk((choices) => choices[1] ?? choices[0]);
  const last = walk((choices) => choices.at(-1));

  assert.equal(first.ending.letter, 'A');
  assert.equal(second.ending.letter, 'C');
  assert.equal(last.ending.letter, 'E');
});

test('cada final tem um painel emocional próprio', () => {
  const letters = endings.endings.map((ending) => ending.letter);
  assert.deepEqual(letters, ['A', 'B', 'C', 'D', 'E']);

  for (const ending of endings.endings) {
    assert.ok(ending.final.title);
    assert.ok(ending.final.text.length > 80);
    assert.ok(ending.scenes.length >= 3);
    assert.ok(ending.scenes.every((scene) => scene.lines.length >= 3));
  }
});
