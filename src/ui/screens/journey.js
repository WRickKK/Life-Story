import { getStory } from '../../services/story-service.js';
import { getChapter, getCharacters, getEndings } from '../../services/chapter-service.js';
import {
  interpolate,
  resolveEnding,
  visibleChoices,
  visibleEchoes,
  visibleLines,
} from '../../services/chapter-engine.js';
import { getJourney } from '../../store/journey-store.js';
import {
  advanceChapter,
  completeChapter,
  completeEnding,
  getRun,
  recordChoice,
  recordScene,
  setEnding,
  startRun,
} from '../../store/run-store.js';
import { getSettings, textSpeedMs } from '../../store/settings-store.js';
import { clamp, escapeHtml } from '../../utils/dom.js';
import { sceneBlock } from '../art/scene.js';
import { castPortraitMarkup } from '../components/cast-portrait.js';
import { icon } from '../components/icons.js';
import { mountTypewriter } from '../components/typewriter.js';

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];

const KIND_LABELS = {
  street: 'Rua',
  home: 'Casa',
  gate: 'Portão',
  locker: 'Vestiário',
  field: 'Campo',
  stadium: 'Estádio',
  tunnel: 'Túnel',
};

const KIND_ICONS = {
  street: 'target',
  home: 'user',
  gate: 'lock',
  locker: 'bookmark',
  field: 'target',
  stadium: 'star',
  tunnel: 'arrowRight',
};

function journeyEmpty() {
  const element = document.createElement('main');
  element.className = 'screen screen--centered';
  element.dataset.screen = 'journey';
  element.innerHTML = `
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${icon('bookmark')}</span>
      <h2>Nenhuma jornada preparada</h2>
      <p>Escolha uma história e crie seu personagem para começar o Capítulo I.</p>
      <a class="btn btn--primary" href="#/stories">Explorar histórias</a>
    </div>`;
  return { element, title: 'Jornada', cleanup() {} };
}

function journeyUnavailable(message) {
  const element = document.createElement('main');
  element.className = 'screen screen--centered';
  element.dataset.screen = 'journey';
  element.innerHTML = `
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${icon('lock')}</span>
      <h2>Não foi possível retomar</h2>
      <p>${escapeHtml(message)}</p>
      <a class="btn btn--primary" href="#/stories">Ver histórias disponíveis</a>
    </div>`;
  return { element, title: 'Jornada indisponível', cleanup() {} };
}

export async function journeyScreen() {
  const journey = getJourney();
  if (!journey) return journeyEmpty();

  const story = await getStory(journey.storyId);
  if (!story) return journeyUnavailable('A história vinculada a esta jornada não está mais no catálogo.');
  if (story.availability !== 'available') {
    return journeyUnavailable('A história vinculada a esta jornada está temporariamente indisponível.');
  }

  const characters = await getCharacters(story.id);
  const settings = getSettings();
  const character = journey.character;
  const playerData = characters.find((item) => item.id === 'player') ?? {};

  const castById = new Map(
    characters.map((item) => [
      item.id,
      {
        id: item.id,
        name: item.id === 'player' ? character.name : item.name,
        role: item.role ?? '',
        accent: item.id === 'player' ? character.accentValue ?? item.accent : item.accent,
        deep: item.deep ?? '#1c3c55',
        portrait: item.id === 'player' ? playerData.portrait ?? {} : item.portrait ?? {},
      },
    ]),
  );

  castById.set('player', {
    ...(castById.get('player') ?? {}),
    name: character.name,
    role: 'Você',
    accent: character.accentValue ?? '#7fb6d9',
    deep: '#1c3c55',
    portrait: playerData.portrait ?? {},
  });

  const element = document.createElement('main');
  element.className = 'screen screen--reader';
  element.dataset.screen = 'reader';

  element.innerHTML = `
    <div class="reader" data-reader>
      <div class="reader__backdrop" data-backdrop></div>
      <div class="reader__atmosphere" aria-hidden="true"></div>

      <header class="reader__top">
        <a class="reader__exit" href="#/menu" aria-label="Voltar ao menu">
          ${icon('arrowLeft')}<span>Menu</span>
        </a>
        <div class="reader__heading">
          <span class="reader__chapter" data-chapter-label></span>
          <span class="reader__chapter-title" data-chapter-title></span>
        </div>
        <div
          class="reader__progress"
          role="progressbar"
          aria-label="Progresso da jornada"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
          data-progress-wrap
        >
          <span data-progress></span>
        </div>
      </header>

      <div class="reader__scene-meta" data-scene-meta>
        <span class="reader__scene-location" data-location></span>
        <span class="reader__scene-sep" aria-hidden="true"></span>
        <span class="reader__scene-time" data-time></span>
      </div>

      <div class="reader__portrait" data-portrait></div>

      <section class="reader__panel" data-panel aria-label="Narrativa">
        <div class="reader__panel-head">
          <span class="reader__speaker" data-speaker></span>
          <span class="reader__counter" data-counter></span>
        </div>
        <div class="reader__text" data-text aria-live="polite"></div>
        <div class="reader__actions" data-actions hidden></div>
        <div class="reader__foot">
          <span class="reader__hint" data-hint>
            <span class="reader__pulse" aria-hidden="true"></span>
            Clique ou pressione espaço para continuar
          </span>
          <button class="reader__next" type="button" data-next>
            Continuar ${icon('arrowRight')}
          </button>
        </div>
      </section>

      <div class="reader__overlay" data-overlay hidden>
        <div class="reader__overlay-inner" data-overlay-inner></div>
      </div>
    </div>
  `;

  const reader = element.querySelector('[data-reader]');
  const backdrop = element.querySelector('[data-backdrop]');
  const chapterLabel = element.querySelector('[data-chapter-label]');
  const chapterTitle = element.querySelector('[data-chapter-title]');
  const progressWrap = element.querySelector('[data-progress-wrap]');
  const progress = element.querySelector('[data-progress]');
  const sceneMeta = element.querySelector('[data-scene-meta]');
  const locationEl = element.querySelector('[data-location]');
  const timeEl = element.querySelector('[data-time]');
  const portraitEl = element.querySelector('[data-portrait]');
  const panel = element.querySelector('[data-panel]');
  const speakerEl = element.querySelector('[data-speaker]');
  const counterEl = element.querySelector('[data-counter]');
  const textEl = element.querySelector('[data-text]');
  const actionsEl = element.querySelector('[data-actions]');
  const hintEl = element.querySelector('[data-hint]');
  const nextButton = element.querySelector('[data-next]');
  const overlay = element.querySelector('[data-overlay]');
  const overlayInner = element.querySelector('[data-overlay-inner]');

  const state = {
    story,
    journey,
    character,
    castById,
    container: null,
    chapter: null,
    ending: null,
    isEnding: false,
    scene: null,
    sceneId: null,
    lines: [],
    lineIndex: 0,
    mode: 'loading',
    typewriter: null,
    typed: false,
    busy: false,
    flags: new Set(),
  };

  let run = getRun(story.id) ?? startRun(story.id, 'chapter-01');

  function refreshRun() {
    run = getRun(story.id) ?? run;
    state.flags = new Set(run.flags);
    return run;
  }

  function context() {
    return {
      name: character.name,
      first: character.name.split(/\s+/).filter(Boolean)[0] ?? character.name,
      age: character.age,
      originId: character.originId,
      originName: character.originName,
      traitIds: character.traitIds ?? [],
      flags: state.flags,
    };
  }

  function updateChapterHeader() {
    if (state.isEnding && state.ending) {
      chapterLabel.textContent = `Final ${state.ending.letter}`;
      chapterTitle.textContent = state.ending.title;
      return;
    }
    if (state.chapter) {
      chapterLabel.textContent = `Capítulo ${ROMAN[state.chapter.number] ?? state.chapter.number}`;
      chapterTitle.textContent = state.chapter.title;
    }
  }

  function updateProgress() {
    if (!state.container) return;
    const scenes = state.container.scenes ?? [];
    const sceneIndex = Math.max(0, scenes.findIndex((scene) => scene.id === state.scene?.id));
    const within = state.lines.length ? (state.lineIndex + 1) / state.lines.length : 1;
    const percent =
      state.mode === 'final'
        ? 100
        : Math.round(clamp((sceneIndex + within) / Math.max(scenes.length, 1), 0, 1) * 100);
    progress.style.width = `${percent}%`;
    progressWrap.setAttribute('aria-valuenow', String(percent));
  }

  function updateCounter() {
    if (!state.lines.length) {
      counterEl.textContent = '';
      return;
    }
    counterEl.textContent = `${String(state.lineIndex + 1).padStart(2, '0')} / ${String(
      state.lines.length,
    ).padStart(2, '0')}`;
  }

  function narratorMarkup(scene) {
    const kind = scene.background?.kind ?? 'field';
    return `
      <div class="reader-sigil">
        <span class="reader-sigil__icon">${icon(KIND_ICONS[kind] ?? 'spark')}</span>
        <span class="reader-sigil__kind">${escapeHtml(KIND_LABELS[kind] ?? 'Cena')}</span>
        <span class="reader-sigil__location">${escapeHtml(scene.location)}</span>
      </div>`;
  }

  function speakerFor(line) {
    if (line.type === 'narration') {
      return { label: 'Narração', tone: 'narration', cast: null };
    }
    if (line.type === 'thought') {
      return { label: character.name, tone: 'thought', cast: state.castById.get('player') };
    }
    const cast =
      state.castById.get(line.speaker) ?? {
        name: line.speaker ?? 'Alguém',
        role: '',
        accent: '#8fb6c9',
        deep: '#233d4a',
        portrait: {},
      };
    return { label: cast.name, tone: 'dialogue', cast };
  }

  function renderLine() {
    const scene = state.scene;
    if (!scene || !state.lines.length) {
      finishScene();
      return;
    }

    const line = state.lines[state.lineIndex];
    const text = interpolate(line.text, context());
    const speaker = speakerFor(line);

    speakerEl.className = `reader__speaker reader__speaker--${speaker.tone}`;
    speakerEl.textContent = speaker.label;
    textEl.className = `reader__text reader__text--${speaker.tone}`;

    if (speaker.cast) {
      portraitEl.innerHTML = castPortraitMarkup({
        ...speaker.cast,
        caption: true,
        className: 'cast-portrait--reader',
      });
    } else {
      portraitEl.innerHTML = narratorMarkup(scene);
    }

    actionsEl.hidden = true;
    actionsEl.innerHTML = '';
    hintEl.hidden = false;
    nextButton.hidden = false;
    state.mode = 'scene';
    state.typed = false;

    state.typewriter?.stop();
    state.typewriter = mountTypewriter(textEl, text, {
      speedMs: settings.reducedMotion ? 0 : textSpeedMs(settings.textSpeed),
      onDone: () => {
        state.typed = true;
        nextButton.classList.add('is-ready');
      },
    });
    nextButton.classList.remove('is-ready');

    updateCounter();
    updateProgress();
    recordScene(scene.id, state.lineIndex);
    refreshRun();
  }

  function renderSceneMeta(scene) {
    locationEl.textContent = scene.location;
    timeEl.textContent = scene.time;
    sceneMeta.hidden = false;
    reader.style.setProperty('--reader-accent', scene.background?.accent ?? '#7fb6d9');
  }

  function renderBackdrop(scene) {
    backdrop.innerHTML = sceneBlock({
      kind: scene.background?.kind ?? 'field',
      idPrefix: `reader-${scene.id}`,
      variant: scene.background?.variant ?? 'day',
      seed: scene.background?.seed ?? 7,
      accent: scene.background?.accent ?? '#7fb6d9',
      veil: 'bottom',
      className: 'scene--reader',
    });
  }

  function loadScene(sceneId) {
    const scenes = state.container?.scenes ?? [];
    const scene = scenes.find((item) => item.id === sceneId) ?? scenes[0];
    if (!scene) return;

    state.scene = scene;
    state.sceneId = scene.id;
    state.lines = visibleLines(scene, context());
    state.lineIndex = clamp(state.lineIndex, 0, Math.max(state.lines.length - 1, 0));

    renderBackdrop(scene);
    renderSceneMeta(scene);
    renderLine();
  }

  function goToScene(sceneId) {
    state.sceneId = sceneId;
    state.lineIndex = 0;
    state.mode = 'scene';
    recordScene(sceneId, 0);
    refreshRun();
    loadScene(sceneId);
  }

  function renderChoices(choices) {
    state.mode = 'choice';
    actionsEl.hidden = false;
    actionsEl.innerHTML = `
      <p class="reader__prompt">${icon('spark')} O que você faz?</p>
      <div class="reader__choices">
        ${choices
          .map(
            (choice, index) => `
            <button class="reader-choice" type="button" data-choice="${escapeHtml(choice.id)}">
              <span class="reader-choice__index">${String(index + 1).padStart(2, '0')}</span>
              <span class="reader-choice__text">${escapeHtml(interpolate(choice.text, context()))}</span>
              <span class="reader-choice__icon">${icon('arrowRight')}</span>
            </button>`,
          )
          .join('')}
      </div>`;
    hintEl.hidden = true;
    nextButton.hidden = true;

    actionsEl.querySelectorAll('[data-choice]').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        const choice = choices.find((item) => item.id === button.dataset.choice);
        if (!choice) return;
        recordChoice(choice.id, choice.effects ?? []);
        refreshRun();
        goToScene(choice.next);
      });
    });
  }

  function showOverlay(innerHTML, variant = '') {
    overlayInner.innerHTML = innerHTML;
    overlay.hidden = false;
    reader.classList.add('is-overlay');
    if (variant) reader.classList.add(`is-${variant}`);
  }

  function hideOverlay() {
    overlay.hidden = true;
    overlayInner.innerHTML = '';
    reader.classList.remove('is-overlay', 'is-interlude', 'is-final', 'is-loading');
  }

  function showLoading(message = 'Abrindo o próximo capítulo…') {
    showOverlay(
      `<div class="reader-loading">
        <span class="reader-loading__ring" aria-hidden="true"></span>
        <p>${escapeHtml(message)}</p>
      </div>`,
      'loading',
    );
  }

  function showChapterEnding() {
    const chapter = state.container;
    const ending = chapter.ending;
    if (!ending) return;

    completeChapter(chapter.id, ending.next ?? null);
    refreshRun();
    state.mode = 'interlude';

    const echoes = visibleEchoes(ending, context());
    const nextChapter = state.story.chapters?.find((item) => item.id === ending.next);
    const nextNumber = nextChapter?.number ?? '';

    showOverlay(
      `<div class="reader-interlude">
        <div class="reader-interlude__body">
          <p class="eyebrow"><span class="eyebrow__line"></span> ${escapeHtml(ending.eyebrow ?? 'Fim do capítulo')}</p>
          <h2>${escapeHtml(ending.title ?? chapter.title)}</h2>
          <p class="reader-interlude__text">${escapeHtml(interpolate(ending.text ?? '', context()))}</p>
          ${
            echoes.length
              ? `<ul class="reader-echoes">
                  ${echoes
                    .map(
                      (echo) =>
                        `<li>${icon('spark')}<span>${escapeHtml(interpolate(echo.text, context()))}</span></li>`,
                    )
                    .join('')}
                </ul>`
              : ''
          }
          ${
            ending.nextTease
              ? `<p class="reader-interlude__tease">${escapeHtml(interpolate(ending.nextTease, context()))}</p>`
              : ''
          }
          <div class="reader-interlude__actions">
            ${
              ending.resolveEnding
                ? `<button class="btn btn--primary btn--large" type="button" data-resolve>
                    Ver o resultado ${icon('arrowRight')}
                  </button>`
                : `<button class="btn btn--primary btn--large" type="button" data-advance-chapter>
                    Continuar para o Capítulo ${escapeHtml(String(nextNumber))} ${icon('arrowRight')}
                  </button>`
            }
            <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
          </div>
        </div>
      </div>`,
      'interlude',
    );

    const advanceButton = overlayInner.querySelector('[data-advance-chapter]');
    advanceButton?.addEventListener('click', () => continueChapter(ending.next));

    const resolveButton = overlayInner.querySelector('[data-resolve]');
    resolveButton?.addEventListener('click', () => resolveAndPlayEnding());
  }

  function showFinal(final) {
    completeEnding();
    refreshRun();
    state.mode = 'final';
    updateProgress();

    const characterName = character.name;
    const endingLetter = state.ending?.letter ?? final.letter ?? '?';

    showOverlay(
      `<div class="reader-final">
        <p class="reader-final__letter" aria-hidden="true">${escapeHtml(endingLetter)}</p>
        <div class="reader-final__body">
          <p class="eyebrow"><span class="eyebrow__line"></span> ${escapeHtml(final.eyebrow ?? 'Final')}</p>
          <h2>${escapeHtml(final.title ?? 'O nome na lista')}</h2>
          <p class="reader-final__text">${escapeHtml(interpolate(final.text ?? '', context()))}</p>
          <p class="reader-final__tone">${escapeHtml(final.tone ?? '')}</p>
          <div class="reader-final__summary">
            <span>${escapeHtml(characterName)}</span>
            <span aria-hidden="true">·</span>
            <span>${character.age} anos</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(state.story.title)}</span>
          </div>
          <div class="reader-final__actions">
            <button class="btn btn--primary btn--large" type="button" data-replay>
              Jogar novamente ${icon('refresh')}
            </button>
            <a class="btn btn--quiet" href="#/story/${escapeHtml(state.story.id)}">Rever a história</a>
            <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
          </div>
        </div>
      </div>`,
      'final',
    );

    document.title = `Final ${endingLetter} · ${final.title ?? 'Final'} · LIFE: YOUR STORY`;
    overlayInner.querySelector('[data-replay]')?.addEventListener('click', () => replay());
  }

  async function enterChapter(chapterId) {
    const chapter = await getChapter(story.id, chapterId);
    if (!chapter) throw new Error(`Capítulo "${chapterId}" não encontrado.`);

    if (getRun(story.id)?.chapterId !== chapterId) {
      advanceChapter(chapterId);
    }
    refreshRun();

    state.container = chapter;
    state.chapter = chapter;
    state.ending = null;
    state.isEnding = false;
    state.sceneId = chapter.start;
    state.lineIndex = 0;
    state.mode = 'scene';

    recordScene(chapter.start, 0);
    refreshRun();
    updateChapterHeader();
    loadScene(chapter.start);
  }

  async function enterEnding(endingId, sceneId = null) {
    const data = await getEndings(story.id);
    const ending = data.endings.find((item) => item.id === endingId);
    if (!ending) throw new Error('O final desta jornada não foi encontrado.');

    state.container = ending;
    state.ending = ending;
    state.isEnding = true;
    state.mode = 'ending';
    state.sceneId =
      sceneId && ending.scenes.some((scene) => scene.id === sceneId) ? sceneId : ending.start;
    state.lineIndex = getRun(story.id)?.lineIndex ?? 0;

    updateChapterHeader();
    loadScene(state.sceneId);
  }

  async function showStoredFinal(endingId) {
    const data = await getEndings(story.id);
    const ending = data.endings.find((item) => item.id === endingId);
    if (!ending) throw new Error('O final desta jornada não foi encontrado.');
    state.ending = ending;
    state.container = ending;
    state.isEnding = true;
    updateChapterHeader();
    showFinal(ending.final);
  }

  async function continueChapter(nextId) {
    if (state.busy || !nextId) return;
    state.busy = true;
    showLoading(`Abrindo o Capítulo ${ROMAN[state.story.chapters?.find((item) => item.id === nextId)?.number] ?? ''}…`);
    try {
      await enterChapter(nextId);
      hideOverlay();
      document.title = `${state.chapter.title} · LIFE: YOUR STORY`;
    } catch (error) {
      console.error(error);
      showOverlay(
        `<div class="reader-loading reader-loading--error">
          <p>Não foi possível abrir o próximo capítulo.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,
        'loading',
      );
    } finally {
      state.busy = false;
    }
  }

  async function resolveAndPlayEnding() {
    if (state.busy) return;
    state.busy = true;
    showLoading('Lendo a lista…');
    try {
      const data = await getEndings(story.id);
      const { ending } = resolveEnding([...state.flags], data);
      setEnding(ending.id, ending.start);
      refreshRun();
      state.container = ending;
      state.ending = ending;
      state.isEnding = true;
      state.sceneId = ending.start;
      state.lineIndex = 0;
      state.mode = 'ending';
      hideOverlay();
      updateChapterHeader();
      loadScene(ending.start);
      document.title = `${ending.title} · LIFE: YOUR STORY`;
    } catch (error) {
      console.error(error);
      showOverlay(
        `<div class="reader-loading reader-loading--error">
          <p>Não foi possível abrir o resultado.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,
        'loading',
      );
    } finally {
      state.busy = false;
    }
  }

  async function replay() {
    if (state.busy) return;
    state.busy = true;
    showLoading('Voltando ao primeiro apito…');
    try {
      startRun(story.id, 'chapter-01');
      refreshRun();
      state.isEnding = false;
      state.ending = null;
      hideOverlay();
      await enterChapter('chapter-01');
      document.title = `${state.chapter.title} · LIFE: YOUR STORY`;
    } catch (error) {
      console.error(error);
      showOverlay(
        `<div class="reader-loading reader-loading--error">
          <p>Não foi possível reiniciar a jornada.</p>
          <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
        </div>`,
        'loading',
      );
    } finally {
      state.busy = false;
    }
  }

  function finishScene() {
    const scene = state.scene;
    if (!scene) return;

    const choices = visibleChoices(scene, context());
    if (choices.length) {
      renderChoices(choices);
      return;
    }

    if (scene.next) {
      goToScene(scene.next);
      return;
    }

    if (state.isEnding) {
      showFinal(state.container.final);
      return;
    }

    showChapterEnding();
  }

  function advance() {
    if (state.mode !== 'scene') return;
    if (!state.lines.length) {
      finishScene();
      return;
    }
    if (!state.typed) {
      state.typewriter?.complete();
      return;
    }
    if (state.lineIndex < state.lines.length - 1) {
      state.lineIndex += 1;
      renderLine();
      return;
    }
    finishScene();
  }

  async function boot() {
    refreshRun();

    if (run.endingComplete && run.endingId) {
      await showStoredFinal(run.endingId);
      return;
    }

    if (run.endingId) {
      await enterEnding(run.endingId, run.sceneId);
      return;
    }

    const chapterId = run.chapterId ?? 'chapter-01';
    const chapter = await getChapter(story.id, chapterId);
    if (!chapter) throw new Error(`Capítulo "${chapterId}" não encontrado.`);

    state.container = chapter;
    state.chapter = chapter;
    state.isEnding = false;
    updateChapterHeader();

    if (run.chapterComplete) {
      state.sceneId = chapter.scenes[0]?.id ?? chapter.start;
      showChapterEnding();
      return;
    }

    const sceneId =
      run.sceneId && chapter.scenes.some((scene) => scene.id === run.sceneId)
        ? run.sceneId
        : chapter.start;
    state.sceneId = sceneId;
    state.lineIndex = run.lineIndex ?? 0;
    loadScene(sceneId);
  }

  panel.addEventListener('click', (event) => {
    if (event.target.closest('button, a, [data-actions]')) return;
    advance();
  });

  reader.addEventListener('click', (event) => {
    if (
      event.target.closest(
        'a, button, [data-overlay], .reader__top, .reader__scene-meta, .reader__portrait',
      )
    ) {
      return;
    }
    advance();
  });

  nextButton.addEventListener('click', (event) => {
    event.stopPropagation();
    if (!state.typed) {
      state.typewriter?.complete();
      return;
    }
    advance();
  });

  function onKeyDown(event) {
    if (event.defaultPrevented) return;
    if (event.target?.closest?.('input, textarea, select, [contenteditable="true"], button, a')) {
      return;
    }
    if (state.mode !== 'scene') return;
    if (event.key === ' ' || event.key === 'Enter' || event.key === 'ArrowRight') {
      event.preventDefault();
      advance();
    }
  }

  window.addEventListener('keydown', onKeyDown);

  try {
    await boot();
  } catch (error) {
    console.error(error);
    showOverlay(
      `<div class="reader-loading reader-loading--error">
        <p>Não foi possível carregar esta parte da história.</p>
        <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
      </div>`,
      'loading',
    );
  }

  const initialTitle = state.chapter
    ? `Capítulo ${ROMAN[state.chapter.number] ?? state.chapter.number} · ${state.chapter.title}`
    : state.ending
      ? `Final ${state.ending.letter} · ${state.ending.title}`
      : story.title;

  return {
    element,
    title: initialTitle,
    cleanup() {
      state.typewriter?.stop();
      window.removeEventListener('keydown', onKeyDown);
    },
  };
}
