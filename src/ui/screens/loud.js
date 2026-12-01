import { getStory } from '../../services/story-service.js';
import { loudDays, getLoudDay, getLoudScene } from '../../data/stories/rumo-a-loud/days/index.js';
import { findLoudCharacter } from '../../data/stories/rumo-a-loud/characters.js';
import {
  LOUD_RELATIONSHIP_LABELS,
  LOUD_ROLE_LABELS,
  LOUD_STAT_IDS,
  LOUD_STAT_LABELS,
  applyLoudChoice,
  applyTrainingExecution,
  choiceFocusStat,
  completeLoudDay,
  createMatchProgress,
  formatClock,
  matchesLoudCondition,
  nextDayId,
  parseClock,
  periodOf,
  resolveMatchDecision,
  startLoudDay,
  visibleLoudChoices,
  visibleLoudLines,
} from '../../services/loud-engine.js';
import {
  LOUD_MINIGAME_LABELS,
  minigameExecutionQuality,
  minigameGradeLabel,
  minigameSpec,
} from '../../services/loud-minigames.js';
import { getLoudJourney } from '../../store/loud-journey.js';
import { getLoudRun, saveLoudRun, startLoudRun } from '../../store/loud-store.js';
import { getSettings, textSpeedMs } from '../../store/settings-store.js';
import { clamp, escapeHtml } from '../../utils/dom.js';
import { loudSceneBlock } from '../art/loud-scene.js';
import { loudFullBodyMarkup } from '../components/loud-fullbody.js';
import { mountLoudMinigame } from '../components/loud-minigame.js';
import { loudPortraitMarkup } from '../components/loud-portrait.js';
import { icon } from '../components/icons.js';
import { mountTypewriter } from '../components/typewriter.js';

const STORY_ID = 'rumo-a-loud';
const TARGET_FALLBACK = 5;

const SCENE_KIND_LABELS = {
  quarto: 'Quarto',
  cozinha: 'Casa',
  rua: 'Rua',
  onibus: 'Ônibus',
  escola: 'Escola',
  lanhouse: 'Lan house',
  discord: 'Online',
  praca: 'Praça',
  loud: 'LOUD',
};

function pad(value) {
  return String(value).padStart(2, '0');
}

function signed(value, digits = 0) {
  const factor = 10 ** digits;
  const rounded = Math.round(Number(value) * factor) / factor;
  return `${rounded > 0 ? '+' : ''}${rounded}`;
}

function displayStat(value) {
  return Math.round(Number(value) * 10) / 10;
}

function emptyScreen() {
  const element = document.createElement('main');
  element.className = 'screen screen--centered';
  element.dataset.screen = 'loud';
  element.innerHTML = `
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${icon('stories')}</span>
      <h2>Nenhuma jornada em andamento</h2>
      <p>Rumo à LOUD começa com a criação de Davi. A história ocupa cinco dias e continua de onde você parou.</p>
      <div class="state-panel__actions">
        <a class="btn btn--primary" href="#/create/${STORY_ID}">Começar jornada ${icon('arrowRight')}</a>
        <a class="btn btn--quiet" href="#/story/${STORY_ID}">Rever a história</a>
      </div>
    </div>`;
  return { element, title: 'Rumo à LOUD', cleanup() {} };
}

function unavailableScreen(message) {
  const element = document.createElement('main');
  element.className = 'screen screen--centered';
  element.dataset.screen = 'loud';
  element.innerHTML = `
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${icon('lock')}</span>
      <h2>Não foi possível abrir a jornada</h2>
      <p>${escapeHtml(message)}</p>
      <div class="state-panel__actions">
        <a class="btn btn--primary" href="#/story/${STORY_ID}">Ver a história</a>
        <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
      </div>
    </div>`;
  return { element, title: 'Rumo à LOUD', cleanup() {} };
}

function chipMarkup(chips) {
  if (!chips.length) return '';
  return `<ul class="loud-chips">${chips
    .map(
      (chip) =>
        `<li class="loud-chip loud-chip--${chip.tone}"><span>${escapeHtml(chip.label)}</span><strong>${escapeHtml(
          chip.value,
        )}</strong></li>`,
    )
    .join('')}</ul>`;
}

function consequenceChips(before, after) {
  const chips = [];

  for (const id of LOUD_STAT_IDS) {
    const diff = Number(after.stats?.[id] ?? 0) - Number(before.stats?.[id] ?? 0);
    if (Math.abs(diff) > 0.0001) {
      chips.push({
        label: LOUD_STAT_LABELS[id],
        value: signed(diff, 1),
        tone: diff > 0 ? 'good' : 'bad',
      });
    }
  }

  for (const id of Object.keys(LOUD_RELATIONSHIP_LABELS)) {
    const diff = Number(after.relationships?.[id] ?? 0) - Number(before.relationships?.[id] ?? 0);
    if (diff) {
      chips.push({
        label: LOUD_RELATIONSHIP_LABELS[id],
        value: signed(diff),
        tone: diff > 0 ? 'good' : 'bad',
      });
    }
  }

  const energy = Number(after.energy ?? 0) - Number(before.energy ?? 0);
  if (energy) {
    chips.push({ label: 'Energia', value: signed(energy), tone: energy > 0 ? 'good' : 'bad' });
  }

  const money = Number(after.money ?? 0) - Number(before.money ?? 0);
  if (money) {
    chips.push({ label: 'Dinheiro', value: signed(money), tone: money > 0 ? 'good' : 'bad' });
  }

  const minutes = Number(after.clock ?? 0) - Number(before.clock ?? 0);
  if (minutes > 0) {
    chips.push({ label: 'Tempo', value: `+${minutes} min`, tone: 'neutral' });
  }

  if (after.role !== before.role && after.role) {
    chips.push({ label: 'Função', value: LOUD_ROLE_LABELS[after.role], tone: 'good' });
  }

  return chips;
}

function choiceNote(choice) {
  if (typeof choice?.detail === 'string' && choice.detail.trim()) return choice.detail.trim();
  if (choice?.minigame) {
    const focusStat = choiceFocusStat(choice);
    const focus = focusStat ? ` · foco em ${LOUD_STAT_LABELS[focusStat]}` : '';
    return `Treino de ${LOUD_MINIGAME_LABELS[choice.minigame] ?? 'habilidade'}${focus}`;
  }
  if (choice?.risk) return `Risco ${choice.risk} · o resultado não é garantido`;
  const stat = Object.keys(choice?.changes?.stats ?? {}).find((id) => LOUD_STAT_LABELS[id]);
  if (stat) return `Foco em ${LOUD_STAT_LABELS[stat]} · sem resultado garantido`;
  if (Number(choice?.advance) > 0) return `${choice.advance} min · escolha com consequência`;
  return 'Escolha de Davi · sem resultado garantido';
}

function statBars(stats, { compact = false } = {}) {
  return `<div class="loud-bars ${compact ? 'loud-bars--compact' : ''}">${LOUD_STAT_IDS.map((id) => {
    const value = clamp(Number(stats?.[id] ?? 0), 0, 100);
    return `<div class="loud-bar">
      <div class="loud-bar__top"><span>${LOUD_STAT_LABELS[id]}</span><strong>${displayStat(value)}</strong></div>
      <div class="loud-bar__track"><span style="width:${Math.max(2, value)}%"></span></div>
    </div>`;
  }).join('')}</div>`;
}

function relationshipBars(relationships) {
  return `<div class="loud-bars loud-bars--compact">${Object.keys(LOUD_RELATIONSHIP_LABELS)
    .map((id) => {
      const value = clamp(Number(relationships?.[id] ?? 0), 0, 100);
      return `<div class="loud-bar loud-bar--relation">
        <div class="loud-bar__top"><span>${LOUD_RELATIONSHIP_LABELS[id]}</span><strong>${Math.round(value)}</strong></div>
        <div class="loud-bar__track"><span style="width:${Math.max(2, value)}%"></span></div>
      </div>`;
    })
    .join('')}</div>`;
}

function scoreDots(count, target, tone) {
  return Array.from(
    { length: target },
    (_, index) =>
      `<span class="loud-score__dot ${index < count ? `is-filled is-${tone}` : ''}" aria-hidden="true"></span>`,
  ).join('');
}

function scoreMarkup(progress, match) {
  const target = Number(match.target) || TARGET_FALLBACK;
  const us = Number(progress.us) || 0;
  const them = Number(progress.them) || 0;
  return `<div class="loud-score">
    <div class="loud-score__side loud-score__side--us">
      <span class="loud-score__name">Vila Nova</span>
      <strong class="loud-score__number">${us}</strong>
      <div class="loud-score__dots">${scoreDots(us, target, 'us')}</div>
    </div>
    <div class="loud-score__middle">
      <span class="loud-score__x">×</span>
      <span class="loud-score__target">Primeiro a ${target}</span>
    </div>
    <div class="loud-score__side loud-score__side--them">
      <span class="loud-score__name">Adversário</span>
      <strong class="loud-score__number">${them}</strong>
      <div class="loud-score__dots">${scoreDots(them, target, 'them')}</div>
    </div>
  </div>`;
}

function logMarkup(entries, { emptyLabel = 'Nenhum round registrado ainda.' } = {}) {
  if (!entries.length) return `<p class="loud-log__empty">${escapeHtml(emptyLabel)}</p>`;
  return `<ol class="loud-log">${entries
    .map(
      (entry) => `<li class="loud-log__item ${entry.won ? 'is-win' : 'is-loss'} ${
        entry.kind === 'key' ? 'is-key' : ''
      }">
        <span class="loud-log__round">R${pad(entry.round)}</span>
        <p>${escapeHtml(entry.text)}</p>
        <span class="loud-log__score">${entry.us}–${entry.them}</span>
      </li>`,
    )
    .join('')}</ol>`;
}

export async function loudScreen() {
  const journey = getLoudJourney();
  let run = getLoudRun();

  if (!run && !journey) return emptyScreen();
  if (!run) run = startLoudRun(journey.character);
  if (!run) return unavailableScreen('O ponto de partida salvo não pôde ser lido neste navegador.');

  const story = await getStory(STORY_ID);
  if (!story) return unavailableScreen('A história vinculada a esta jornada não está mais no catálogo.');

  const settings = getSettings();

  const element = document.createElement('main');
  element.className = 'screen screen--loud';
  element.dataset.screen = 'loud';

  element.innerHTML = `
    <div class="loud" data-loud>
      <div class="loud__backdrop" data-backdrop></div>
      <div class="loud__atmosphere" aria-hidden="true"></div>
      <div class="loud__grain" aria-hidden="true"></div>

      <div class="loud__shell">
        <header class="loud__top">
          <a class="loud__exit" href="#/menu" aria-label="Voltar ao menu">
            ${icon('arrowLeft')}<span>Menu</span>
          </a>
          <div class="loud__heading">
            <span class="loud__day-label" data-day-label></span>
            <span class="loud__day-title" data-day-title></span>
          </div>
          <button class="loud__stats-toggle" type="button" data-stats-toggle aria-expanded="false" aria-controls="loud-stats">
            ${icon('user')}<span>Status</span>
          </button>
        </header>

        <section class="loud__hud" aria-label="Estado de Davi no dia">
          <div class="loud-hud loud-hud--time">
            <span class="loud-hud__label">${icon('clock')} Horário</span>
            <strong data-clock>06:40</strong>
            <small data-period>Manhã</small>
          </div>
          <div class="loud-hud loud-hud--energy">
            <span class="loud-hud__label">Energia</span>
            <div class="loud-hud__meter" role="img" aria-label="Energia" data-energy-label>
              <span data-energy-fill></span>
            </div>
            <strong data-energy-value>76</strong>
          </div>
          <div class="loud-hud loud-hud--money">
            <span class="loud-hud__label">Dinheiro</span>
            <strong>R$ <span data-money>22</span></strong>
          </div>
          <div class="loud-hud loud-hud--role">
            <span class="loud-hud__label">Função</span>
            <strong data-role>Sem função</strong>
          </div>
          <div class="loud-hud loud-hud--davi" data-davi-chip title="Boné e roupa escolhidos">
            <span class="loud-hud__cap" data-cap-swatch aria-hidden="true"></span>
            <span>
              <span class="loud-hud__label">Davi</span>
              <strong data-clothing>Moletom escuro</strong>
            </span>
          </div>
        </section>

        <div class="loud__progress-wrap" role="progressbar" aria-label="Progresso da jornada" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-progress-wrap>
          <span class="loud__progress-label"><span data-progress-label>Dia 01</span><span data-progress-percent>0%</span></span>
          <span class="loud__progress"><span data-progress></span></span>
        </div>

        <div class="loud__stage" data-stage>
          <div class="loud__scene" aria-hidden="true">
            <div class="loud__scene-art" data-scene-art></div>
            <div class="loud__cast" data-cast></div>
          </div>

          <section class="loud__panel" data-panel aria-label="Narrativa">
            <div class="loud__scene-head">
              <span class="loud__scene-location" data-location></span>
              <span class="loud__scene-time"><span data-time></span><span class="loud__scene-counter" data-counter></span></span>
            </div>
            <h1 class="loud__scene-title" tabindex="-1" data-scene-title></h1>

            <div class="loud__body" data-body>
              <div class="loud__speaker" data-speaker></div>
              <div class="loud__text" data-text aria-live="polite"></div>
              <div class="loud__feedback" data-feedback hidden></div>
              <div class="loud__choices" data-actions hidden></div>
            </div>

            <footer class="loud__foot">
              <span class="loud__hint" data-hint>
                <span class="loud__pulse" aria-hidden="true"></span>
                Clique ou pressione espaço para continuar
              </span>
              <button class="loud__next" type="button" data-next>
                Continuar ${icon('arrowRight')}
              </button>
            </footer>
          </section>
        </div>
      </div>

      <div class="loud-stats" id="loud-stats" data-stats hidden>
        <button class="loud-stats__scrim" type="button" data-stats-close aria-label="Fechar status"></button>
        <aside class="loud-stats__panel" aria-label="Status da jornada" role="dialog" aria-modal="true">
          <header class="loud-stats__head">
            <div>
              <p class="loud-stats__eyebrow">Ficha de Davi</p>
              <h2>Status da jornada</h2>
            </div>
            <button class="loud-stats__close" type="button" data-stats-close aria-label="Fechar status">
              ${icon('close')}
            </button>
          </header>
          <div class="loud-stats__body" data-stats-body></div>
        </aside>
      </div>

      <div class="loud__overlay" data-overlay hidden role="dialog" aria-modal="true" aria-label="Cena da jornada">
        <div class="loud__overlay-inner" data-overlay-inner></div>
      </div>
    </div>
  `;

  const loudEl = element.querySelector('[data-loud]');
  const shellEl = element.querySelector('.loud__shell');
  const backdrop = element.querySelector('[data-backdrop]');
  const dayLabelEl = element.querySelector('[data-day-label]');
  const dayTitleEl = element.querySelector('[data-day-title]');
  const clockEl = element.querySelector('[data-clock]');
  const periodEl = element.querySelector('[data-period]');
  const energyFill = element.querySelector('[data-energy-fill]');
  const energyValue = element.querySelector('[data-energy-value]');
  const energyLabel = element.querySelector('[data-energy-label]');
  const moneyEl = element.querySelector('[data-money]');
  const roleEl = element.querySelector('[data-role]');
  const capSwatch = element.querySelector('[data-cap-swatch]');
  const clothingEl = element.querySelector('[data-clothing]');
  const progressWrap = element.querySelector('[data-progress-wrap]');
  const progressEl = element.querySelector('[data-progress]');
  const progressLabel = element.querySelector('[data-progress-label]');
  const progressPercent = element.querySelector('[data-progress-percent]');
  const castEl = element.querySelector('[data-cast]');
  const sceneArtEl = element.querySelector('[data-scene-art]');
  const stageEl = element.querySelector('[data-stage]');
  const panel = element.querySelector('[data-panel]');
  const locationEl = element.querySelector('[data-location]');
  const timeEl = element.querySelector('[data-time]');
  const counterEl = element.querySelector('[data-counter]');
  const sceneTitleEl = element.querySelector('[data-scene-title]');
  const speakerEl = element.querySelector('[data-speaker]');
  const textEl = element.querySelector('[data-text]');
  const feedbackEl = element.querySelector('[data-feedback]');
  const choicesEl = element.querySelector('[data-actions]');
  const hintEl = element.querySelector('[data-hint]');
  const nextButton = element.querySelector('[data-next]');
  const statsToggle = element.querySelector('[data-stats-toggle]');
  const statsEl = element.querySelector('[data-stats]');
  const statsBody = element.querySelector('[data-stats-body]');
  const overlay = element.querySelector('[data-overlay]');
  const overlayInner = element.querySelector('[data-overlay-inner]');

  const character = run.character;
  const capColor =
    story.creation?.capColors?.find((item) => item.id === character.accentId) ?? null;
  const clothing =
    story.creation?.clothing?.find((item) => item.id === character.clothingId) ?? null;

  const state = {
    scene: null,
    lines: [],
    lineIndex: 0,
    mode: 'boot',
    typed: false,
    busy: false,
    typewriter: null,
    minigameCleanup: null,
  };

  let focusTimer = null;
  let statsReturnFocus = null;

  function currentDay() {
    return getLoudDay(run.dayId) ?? getLoudDay(`day-${pad(run.day)}`) ?? null;
  }

  function playerLook() {
    return findLoudCharacter('player')?.look ?? {};
  }

  function persist() {
    const saved = saveLoudRun(run);
    if (saved?.state) run = saved.state;
    syncHud();
    updateProgress();
  }

  function syncHud() {
    const day = currentDay();
    dayLabelEl.textContent = day ? `Dia ${pad(day.number)}` : 'Dia —';
    dayTitleEl.textContent = day?.title ?? '';
    clockEl.textContent = formatClock(run.clock);
    periodEl.textContent = periodOf(run.clock);
    energyFill.style.width = `${clamp(run.energy, 0, 100)}%`;
    energyValue.textContent = String(Math.round(run.energy));
    energyLabel.setAttribute('aria-label', `Energia: ${Math.round(run.energy)} de 100`);
    energyFill.parentElement?.classList.toggle('is-low', run.energy <= 28);
    moneyEl.textContent = String(run.money);
    roleEl.textContent = run.role ? LOUD_ROLE_LABELS[run.role] : 'Sem função';
    capSwatch.style.setProperty('--cap', character.accentValue ?? '#19c2b8');
    clothingEl.textContent = clothing?.name ?? character.clothingName ?? 'Moletom escuro';
  }

  function updateProgress() {
    const day = currentDay();
    if (run.finished) {
      progressEl.style.width = '100%';
      progressWrap.setAttribute('aria-valuenow', '100');
      progressLabel.textContent = `Dia ${pad(day?.number ?? 5)} · ${escapeHtml(day?.title ?? 'Fim da versão')}`;
      progressPercent.textContent = '100%';
      return;
    }
    if (!day || !state.scene) {
      progressEl.style.width = '0%';
      progressWrap.setAttribute('aria-valuenow', '0');
      return;
    }

    const scenes = day.scenes;
    const sceneIndex = Math.max(
      0,
      scenes.findIndex((scene) => scene.id === state.scene.id),
    );
    const within = state.lines.length
      ? clamp((state.lineIndex + 1) / state.lines.length, 0, 1)
      : 1;
    const dayFraction = (sceneIndex + within) / Math.max(scenes.length, 1);
    const overall = state.mode === 'final' ? 1 : ((day.number - 1) + dayFraction) / loudDays.length;
    const percent = Math.round(clamp(overall, 0, 1) * 100);

    progressEl.style.width = `${percent}%`;
    progressWrap.setAttribute('aria-valuenow', String(percent));
    progressLabel.textContent = `Dia ${pad(day.number)} · ${escapeHtml(day.title)}`;
    progressPercent.textContent = `${percent}%`;
  }

  function updateSceneTitle(day, scene) {
    sceneTitleEl.textContent = scene.title ?? day.title;
    document.title = `Dia ${pad(day.number)} · ${scene.title ?? day.title} · LIFE: YOUR STORY`;
  }

  function renderBackdrop(scene) {
    const background = scene.background ?? {};
    const accent = background.accent ?? character.accentValue ?? '#19c2b8';
    loudEl.style.setProperty('--loud-accent', accent);
    const options = {
      kind: background.kind ?? 'quarto',
      variant: background.variant ?? 'manha',
      seed: background.seed ?? ((scene.at ?? 0) % 97) + 3,
      accent,
      veil: 'bottom',
      className: 'loud-scene--reader',
    };
    backdrop.innerHTML = loudSceneBlock({
      ...options,
      idPrefix: `loud-bg-${scene.id}`,
    });
    if (sceneArtEl) {
      sceneArtEl.innerHTML = loudSceneBlock({
        ...options,
        idPrefix: `loud-stage-${scene.id}`,
        veil: 'none',
        className: 'loud-scene--reader loud-scene--stage',
      });
    }
  }

  function figureMarkup(person, { name, accent, deep, clothingId, pose, active, flip } = {}) {
    return loudFullBodyMarkup({
      name,
      look: person?.look ?? {},
      accent,
      deep,
      clothingId,
      pose,
      active,
      flip,
      className: 'loud-figure--cast',
    });
  }

  function daviFigure(pose = 'idle', active = false, flip = false) {
    return figureMarkup(findLoudCharacter('player'), {
      name: character.name,
      accent: character.accentValue ?? '#19c2b8',
      deep: character.accentDeep ?? '#0b4f4a',
      clothingId: character.clothingId,
      pose,
      active,
      flip,
    });
  }

  function cameraFor(line) {
    if (!line || line.type === 'narration') return 'wide';
    if (line.type === 'thought') return 'close';
    return 'medium';
  }

  function renderCast(line, { choiceMode = false } = {}) {
    if (!castEl) return;
    loudEl.dataset.camera = cameraFor(line);

    if (
      !line ||
      line.type === 'narration' ||
      line.type === 'thought' ||
      line.speaker === 'player' ||
      !line.speaker
    ) {
      castEl.className = 'loud__cast is-solo';
      const pose = choiceMode ? 'guard' : line?.type === 'dialogue' ? 'talk' : 'idle';
      castEl.innerHTML = daviFigure(pose, true);
      return;
    }

    const person = findLoudCharacter(line.speaker);
    if (!person) {
      castEl.className = 'loud__cast is-solo';
      castEl.innerHTML = daviFigure('idle', true);
      return;
    }

    const speakerPose = line.type === 'message' ? 'phone' : 'talk';
    castEl.className = 'loud__cast is-duo';
    castEl.innerHTML = `
      ${figureMarkup(person, {
        name: person.name,
        accent: person.accent,
        deep: person.deep,
        clothingId: 'moletom',
        pose: speakerPose,
        active: true,
      })}
      ${daviFigure('idle', false, true)}
    `;
  }

  function speakerFor(line) {
    if (line.type === 'narration') {
      return { label: 'Narração', role: '', type: 'narration' };
    }
    if (line.type === 'thought') {
      return { label: character.name, role: 'Você', type: 'thought' };
    }
    if (line.speaker === 'player') {
      return { label: character.name, role: 'Você', type: line.type };
    }
    const person = findLoudCharacter(line.speaker);
    return {
      label: person?.name ?? line.speaker ?? 'Alguém',
      role: person?.role ?? (line.type === 'message' ? 'mensagem' : ''),
      type: line.type,
    };
  }

  function renderLine() {
    const scene = state.scene;
    if (!scene) return;

    if (!state.lines.length) {
      finishScene();
      return;
    }

    const line = state.lines[state.lineIndex];
    const speaker = speakerFor(line);

    speakerEl.className = `loud__speaker loud__speaker--${speaker.type}`;
    speakerEl.innerHTML = `<span>${escapeHtml(speaker.label)}</span>${
      speaker.role ? `<small>${escapeHtml(speaker.role)}</small>` : ''
    }`;
    textEl.className = `loud__text loud__text--${speaker.type}`;

    renderCast(line);

    feedbackEl.hidden = true;
    feedbackEl.innerHTML = '';
    choicesEl.hidden = true;
    choicesEl.innerHTML = '';
    hintEl.hidden = false;
    nextButton.hidden = false;
    nextButton.classList.remove('is-ready');
    state.mode = 'scene';
    state.typed = false;
    if (stageEl) stageEl.dataset.mode = 'scene';

    counterEl.textContent = `${pad(state.lineIndex + 1)} / ${pad(state.lines.length)}`;

    state.typewriter?.stop();
    state.typewriter = mountTypewriter(textEl, line.text, {
      speedMs: settings.reducedMotion ? 0 : textSpeedMs(settings.textSpeed),
      onDone: () => {
        state.typed = true;
        nextButton.classList.add('is-ready');
      },
    });

    updateProgress();
  }

  function prepareScene(scene, { resetLine = true } = {}) {
    const at = parseClock(scene.at ?? scene.time);
    run = {
      ...run,
      sceneId: scene.id,
      lineIndex: resetLine ? 0 : run.lineIndex,
      location: scene.location ?? run.location,
      clock: at === null ? run.clock : Math.max(run.clock, at),
      visited: run.visited.includes(scene.id) ? run.visited : [...run.visited, scene.id],
    };
    state.scene = scene;
    state.lines = visibleLoudLines(scene, run);
    state.lineIndex = resetLine
      ? 0
      : clamp(Number(run.lineIndex) || 0, 0, Math.max(state.lines.length - 1, 0));
    run = { ...run, lineIndex: state.lineIndex };
    persist();
  }

  function renderScene(scene) {
    const day = currentDay();
    locationEl.textContent = scene.location ?? '';
    timeEl.textContent = formatClock(run.clock);
    sceneTitleEl.textContent = scene.title ?? day?.title ?? '';
    renderBackdrop(scene);
    updateSceneTitle(day, scene);
    updateProgress();
    renderLine();
  }

  function goToScene(sceneId) {
    const day = currentDay();
    const scene = getLoudScene(day, sceneId);
    if (!scene) {
      showDayEnding();
      return;
    }
    prepareScene(scene, { resetLine: true });
    renderScene(scene);
  }

  function renderChoices(choices) {
    state.mode = 'choice';
    if (stageEl) stageEl.dataset.mode = 'choice';
    renderCast({ type: 'thought', speaker: 'player' }, { choiceMode: true });
    choicesEl.hidden = false;
    choicesEl.innerHTML = `
      <p class="loud__prompt">${icon('spark')} O que você faz?</p>
      <div class="loud__choice-list" data-choice-count="${choices.length}">
        ${choices
          .map(
            (choice, index) => `
            <button class="loud-choice" type="button" data-choice="${escapeHtml(choice.id)}">
              <span class="loud-choice__index">${pad(index + 1)}</span>
              <span class="loud-choice__copy">
                <span class="loud-choice__text">${escapeHtml(choice.text)}</span>
                <span class="loud-choice__note">${escapeHtml(choiceNote(choice))}</span>
              </span>
              <span class="loud-choice__arrow">${icon('arrowRight')}</span>
            </button>`,
          )
          .join('')}
      </div>`;

    hintEl.hidden = true;
    nextButton.hidden = true;

    choicesEl.querySelectorAll('[data-choice]').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        const choice = choices.find((item) => item.id === button.dataset.choice);
        if (choice) selectChoice(choice);
      });
    });

    const first = choicesEl.querySelector('[data-choice]');
    if (first) {
      window.clearTimeout(focusTimer);
      focusTimer = window.setTimeout(() => first.focus({ preventScroll: true }), 60);
    }
  }

  function seedFrom(...parts) {
    let hash = 2166136261;
    for (const part of parts) {
      for (const character of String(part ?? '')) {
        hash ^= character.charCodeAt(0);
        hash = Math.imul(hash, 16777619);
      }
      hash = Math.imul(hash ^ 0x9e3779b9, 16777619);
    }
    return (hash >>> 0) || 1;
  }

  function trainingPending(scene, choice) {
    return {
      source: 'training',
      type: choice.minigame,
      sceneId: scene?.id ?? run.sceneId ?? '',
      choiceId: choice.id,
      roundIndex: 0,
      specSeed: seedFrom(run.seed, scene?.id, choice.id, run.clock),
      difficulty: clamp(0.44 + (run.day - 1) * 0.035, 0, 1),
    };
  }

  function matchPending(scene, round, choice) {
    return {
      source: 'match',
      type: round.minigame,
      sceneId: scene.id,
      choiceId: choice.id,
      roundIndex: run.match?.roundIndex ?? 0,
      specSeed: seedFrom(
        run.seed,
        scene.match?.id,
        round.id,
        choice.id,
        run.match?.roundIndex,
        run.match?.us,
        run.match?.them,
      ),
      difficulty: clamp(
        Number(round.minigameDifficulty ?? scene.match?.difficulty ?? 0.5),
        0,
        1,
      ),
    };
  }

  function launchMinigame(pending, onComplete) {
    if (!pending) return;
    const spec = minigameSpec(pending.type, {
      stats: run.stats,
      difficulty: pending.difficulty,
      seed: pending.specSeed,
    });
    state.mode = 'minigame';
    showOverlay(
      `<div class="loud-game-host" data-minigame-host></div>`,
      'minigame',
    );
    const host = overlayInner.querySelector('[data-minigame-host]');
    state.minigameCleanup = mountLoudMinigame(host, {
      spec,
      reducedMotion: settings.reducedMotion,
      actorName: character.name,
      onComplete: (result) => {
        state.minigameCleanup?.();
        state.minigameCleanup = null;
        onComplete?.(result, spec);
      },
    });
  }

  function finishTrainingMinigame(scene, choice, before, feedbackText, execution) {
    const withQuality = {
      ...execution,
      quality: minigameExecutionQuality(execution),
    };
    const applied = applyTrainingExecution(run, choice, withQuality, scene?.id ?? run.sceneId);
    run = {
      ...applied.state,
      sceneId: choice.next,
      lineIndex: 0,
      pendingMinigame: null,
    };
    persist();
    hideOverlay();
    showChoiceFeedback(before, choice, applied.feedback || feedbackText, withQuality);
  }

  function showChoiceFeedback(before, choice, feedbackText, execution = null) {
    const chips = before ? consequenceChips(before, run) : [];
    state.mode = 'feedback';
    if (stageEl) stageEl.dataset.mode = 'feedback';
    choicesEl.hidden = true;
    choicesEl.innerHTML = '';
    hintEl.hidden = true;
    nextButton.hidden = true;

    const executionMarkup = execution
      ? `<div class="loud-feedback__exec">
          <span>Execução · ${escapeHtml(LOUD_MINIGAME_LABELS[execution.type] ?? 'Treino')}</span>
          <strong>${Number(execution.grade) || 0}/100</strong>
          <small>${escapeHtml(minigameGradeLabel(execution))} · a decisão foi avaliada separado</small>
        </div>`
      : '';

    feedbackEl.hidden = false;
    feedbackEl.innerHTML = `
      <div class="loud-feedback">
        <p class="loud-feedback__eyebrow">${icon('check')} Consequência</p>
        <p class="loud-feedback__text">${escapeHtml(feedbackText || 'A escolha foi feita. O dia continua.')}</p>
        ${executionMarkup}
        ${chipMarkup(chips)}
        <button class="loud-feedback__continue" type="button" data-feedback-continue>
          Continuar ${icon('arrowRight')}
        </button>
      </div>`;

    const continueButton = feedbackEl.querySelector('[data-feedback-continue]');
    continueButton?.addEventListener('click', (event) => {
      event.stopPropagation();
      state.busy = false;
      goToScene(choice.next);
    });
    window.clearTimeout(focusTimer);
    focusTimer = window.setTimeout(
      () => continueButton?.focus({ preventScroll: true }),
      60,
    );
  }

  function selectChoice(choice) {
    if (state.busy) return;
    state.busy = true;
    const scene = state.scene;
    const before = run;
    const result = applyLoudChoice(run, choice, scene?.id ?? run.sceneId);
    run = { ...result.state };

    if (choice.minigame) {
      const recordId = `training:${scene?.id ?? run.sceneId}:${choice.id}`;
      const alreadyDone = (run.minigames ?? []).some((entry) => entry.id === recordId);
      if (!alreadyDone) {
        const pending = trainingPending(scene, choice);
        run = {
          ...run,
          sceneId: scene?.id ?? run.sceneId,
          lineIndex: state.lineIndex,
          pendingMinigame: pending,
        };
        persist();
        launchMinigame(pending, (execution) =>
          finishTrainingMinigame(scene, choice, before, result.feedback, execution),
        );
        return;
      }
    }

    run = {
      ...run,
      sceneId: choice.next,
      lineIndex: 0,
      pendingMinigame: null,
    };
    persist();
    showChoiceFeedback(before, choice, result.feedback);
  }

  function showOverlay(innerHTML, variant = '') {
    state.minigameCleanup?.();
    state.minigameCleanup = null;
    overlayInner.innerHTML = innerHTML;
    overlay.hidden = false;
    overlay.className = `loud__overlay loud__overlay--${variant || 'default'}`;
    shellEl.inert = true;
    requestAnimationFrame(() => overlay.classList.add('is-open'));
  }

  function hideOverlay() {
    state.minigameCleanup?.();
    state.minigameCleanup = null;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    overlayInner.innerHTML = '';
    shellEl.inert = false;
    if (state.scene) sceneTitleEl.focus({ preventScroll: true });
  }

  function openMatch(scene) {
    const match = scene.match;
    if (!match) return;
    if (!run.match || run.match.id !== match.id) {
      run = { ...run, match: createMatchProgress(match) };
      persist();
    }
    state.mode = 'match';
    if (run.match.status === 'complete') {
      renderMatchResult(scene);
      return;
    }

    if (run.match.pending) {
      const pending = run.match.pending;
      const round = match.rounds?.[pending.roundIndex];
      const choice =
        round?.choices?.find((item) => item.id === pending.choiceId) ?? round?.choices?.[0];
      if (round && choice) {
        state.busy = true;
        launchMinigame(pending, (execution) =>
          finishMatchMinigame(scene, choice, execution),
        );
        return;
      }
      run = { ...run, match: { ...run.match, pending: null } };
      persist();
    }

    renderMatch(scene);
  }

  function matchHeaderMarkup(match) {
    return `<header class="loud-match__head">
      <div>
        <p class="loud-match__eyebrow">Partida em andamento</p>
        <h2>${escapeHtml(match.title ?? 'Scrim')}</h2>
      </div>
      <div class="loud-match__tags">
        <span>${escapeHtml(match.map ?? 'Mapa')}</span>
        <span>${escapeHtml(match.side ?? 'Lado')}</span>
        <span>${escapeHtml(match.agent ?? 'Agente')}</span>
      </div>
    </header>`;
  }

  function renderMatch(scene) {
    const match = scene.match;
    const progress = run.match;
    const target = Number(match.target) || TARGET_FALLBACK;
    const round = match.rounds?.[progress.roundIndex];

    if (!round) {
      if (progress.status !== 'complete') {
        run = {
          ...run,
          match: {
            ...progress,
            status: 'complete',
            result: progress.us > progress.them ? 'win' : 'loss',
          },
        };
        persist();
      }
      renderMatchResult(scene);
      return;
    }

    const decisions = Math.min(progress.roundIndex + 1, match.rounds.length);

    showOverlay(
      `<div class="loud-match">
        ${matchHeaderMarkup(match)}
        ${scoreMarkup(progress, match)}
        ${
          progress.roundIndex === 0 && !progress.log.length && match.intro
            ? `<p class="loud-match__intro">${escapeHtml(match.intro)}</p>`
            : ''
        }
        <div class="loud-match__body">
          <section class="loud-match__decision">
            <p class="loud-match__count">Decisão ${decisions} de ${match.rounds.length}</p>
            <h3>${escapeHtml(round.context ?? 'O round está em aberto.')}</h3>
            <div class="loud-match__options">
              ${round.choices
                .map((choice) => {
                  const stat = choice.stat && LOUD_STAT_LABELS[choice.stat]
                    ? `${LOUD_STAT_LABELS[choice.stat]} ${displayStat(run.stats?.[choice.stat] ?? 0)}`
                    : 'Leitura';
                  return `<button class="loud-match__choice" type="button" data-match-choice="${escapeHtml(
                    choice.id,
                  )}">
                    <span class="loud-match__choice-stat">${escapeHtml(stat)}</span>
                    <span class="loud-match__choice-text">${escapeHtml(choice.text)}</span>
                    ${
                      choice.risk
                        ? `<span class="loud-match__risk loud-match__risk--${escapeHtml(choice.risk)}">Risco ${escapeHtml(choice.risk)}</span>`
                        : ''
                    }
                    ${
                      round.minigame
                        ? `<span class="loud-match__choice-mini">Execução: ${escapeHtml(
                            LOUD_MINIGAME_LABELS[round.minigame] ?? 'treino',
                          )}</span>`
                        : ''
                    }
                  </button>`;
                })
                .join('')}
            </div>
          </section>
          <aside class="loud-match__log">
            <div class="loud-match__log-head">
              <h3>Últimos rounds</h3>
              <span>${progress.us}–${progress.them}</span>
            </div>
            ${logMarkup(progress.log.slice(-5))}
          </aside>
        </div>
        <p class="loud-match__foot">A partida termina quando um dos times chega a ${target} rounds. Decisão e execução contam separado: falhar na execução não encerra a partida.</p>
      </div>`,
      'match',
    );

    overlayInner.querySelectorAll('[data-match-choice]').forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        const choice = round.choices.find((item) => item.id === button.dataset.matchChoice);
        if (choice) selectMatchChoice(scene, choice);
      });
    });

    const first = overlayInner.querySelector('[data-match-choice]');
    if (first) {
      window.clearTimeout(focusTimer);
      focusTimer = window.setTimeout(() => first.focus({ preventScroll: true }), 80);
    }
  }

  function ensureMatchFlag(scene, result) {
    if (!result) return;
    const flag = `match:${scene.match.id}:${result}`;
    if (!run.flags.includes(flag)) {
      run = { ...run, flags: [...run.flags, flag] };
    }
  }

  function finishMatchMinigame(scene, choice, execution) {
    resolveMatchChoice(scene, choice, {
      ...execution,
      quality: minigameExecutionQuality(execution),
    });
  }

  function resolveMatchChoice(scene, choice, execution = null) {
    const before = run;
    const beforeLog = run.match.log.length;
    const result = resolveMatchDecision(
      run,
      scene.match,
      { ...run.match, pending: null },
      choice,
      execution,
    );
    run = { ...result.state, match: result.progress };
    if (result.matchOver) ensureMatchFlag(scene, result.progress.result);
    persist();
    if (!overlay.hidden) hideOverlay();
    showMatchOutcome(scene, choice, result, before, beforeLog, execution);
  }

  function showMatchOutcome(scene, choice, result, before, beforeLog, execution = null) {
    const fresh = run.match.log.slice(beforeLog);
    const entries = fresh.length ? fresh : run.match.log.slice(-1);
    const outcome = result.outcome;
    const over = result.matchOver;
    const won = outcome?.won === true;
    const chips = consequenceChips(before, run);
    const resultLabel =
      run.match.result === 'win' ? 'Vitória' : run.match.result === 'loss' ? 'Derrota' : '';
    const executionMarkup = execution
      ? `<div class="loud-match__execution">
          <span>Execução · ${escapeHtml(LOUD_MINIGAME_LABELS[execution.type] ?? 'Treino')}</span>
          <strong>${Number(execution.grade) || 0}/100</strong>
          <small>${escapeHtml(minigameGradeLabel(execution))}</small>
          <p>${escapeHtml(
            execution.success
              ? 'A execução sustentou a decisão. Os dois pesos entraram no round.'
              : 'A execução falhou, mas a partida continua. A decisão foi avaliada separadamente.',
          )}</p>
        </div>`
      : '';

    showOverlay(
      `<div class="loud-match loud-match--outcome ${over ? 'is-complete' : ''}">
        ${matchHeaderMarkup(scene.match)}
        ${scoreMarkup(run.match, scene.match)}
        <div class="loud-match__outcome ${won ? 'is-win' : 'is-loss'}">
          <span class="loud-match__outcome-tag">${over ? 'Fim da partida' : won ? 'Round vencido' : 'Round perdido'}</span>
          <h3>${escapeHtml(outcome?.text ?? (over ? (run.match.result === 'win' ? 'A equipe fechou a partida.' : 'A equipe perdeu a partida.') : 'O round terminou.'))}</h3>
          <p>${escapeHtml(choice.text)}</p>
        </div>
        ${executionMarkup}
        ${entries.length ? `<div class="loud-match__rounds"><h3>O que mudou no placar</h3>${logMarkup(entries)}</div>` : ''}
        ${chips.length ? `<div class="loud-match__gains"><h3>O que ficou com Davi</h3>${chipMarkup(chips)}</div>` : ''}
        ${
          over
            ? `<div class="loud-match__result">
                <strong class="loud-match__result-word is-${run.match.result}">${escapeHtml(resultLabel)}</strong>
                <p>${run.match.result === 'win'
                  ? 'A equipe venceu. Caio anota o placar, mas olha para as decisões.'
                  : 'A equipe perdeu. O placar fica, a conversa continua.'}</p>
              </div>`
            : ''
        }
        <div class="loud-match__actions">
          ${
            over
              ? `<button class="loud-btn loud-btn--primary" type="button" data-match-continue>Continuar ${icon('arrowRight')}</button>`
              : `<button class="loud-btn loud-btn--primary" type="button" data-match-next>Próximo round ${icon('arrowRight')}</button>`
          }
        </div>
      </div>`,
      'match',
    );

    overlayInner.querySelector('[data-match-next]')?.addEventListener('click', (event) => {
      event.stopPropagation();
      state.busy = false;
      renderMatch(scene);
    });
    overlayInner.querySelector('[data-match-continue]')?.addEventListener('click', (event) => {
      event.stopPropagation();
      state.busy = false;
      finishMatch(scene);
    });
  }

  function selectMatchChoice(scene, choice) {
    if (state.busy) return;
    const round = scene.match.rounds?.[run.match?.roundIndex];
    if (!round) return;

    if (round.minigame) {
      const alreadyDone = (run.match.executions ?? []).some(
        (entry) => entry.roundIndex === run.match.roundIndex && entry.choiceId === choice.id,
      );
      if (!alreadyDone) {
        state.busy = true;
        const pending = matchPending(scene, round, choice);
        run = { ...run, match: { ...run.match, pending } };
        persist();
        launchMinigame(pending, (execution) =>
          finishMatchMinigame(scene, choice, execution),
        );
        return;
      }
    }

    state.busy = true;
    resolveMatchChoice(scene, choice, null);
  }

  function renderMatchResult(scene) {
    const match = scene.match;
    const progress = run.match;
    const result = progress.result ?? (progress.us > progress.them ? 'win' : 'loss');
    const lastExecution = (progress.executions ?? []).at(-1) ?? null;
    ensureMatchFlag(scene, result);
    persist();
    state.mode = 'match';

    showOverlay(
      `<div class="loud-match loud-match--result is-${result}">
        ${matchHeaderMarkup(match)}
        ${scoreMarkup(progress, match)}
        <div class="loud-match__result">
          <span class="loud-match__outcome-tag">Fim da partida</span>
          <strong class="loud-match__result-word is-${result}">${result === 'win' ? 'Vitória' : 'Derrota'}</strong>
          <p>${result === 'win'
            ? 'A equipe fechou a partida. O placar entra no caderno; as decisões também.'
            : 'A equipe não fechou a partida. O placar entra no caderno; as decisões também.'}</p>
        </div>
        ${
          lastExecution
            ? `<div class="loud-match__execution">
                <span>Última execução · ${escapeHtml(LOUD_MINIGAME_LABELS[lastExecution.type] ?? 'Treino')}</span>
                <strong>${Number(lastExecution.grade) || 0}/100</strong>
                <small>${escapeHtml(minigameGradeLabel(lastExecution))}</small>
              </div>`
            : ''
        }
        ${logMarkup(progress.log.slice(-6))}
        <div class="loud-match__actions">
          <button class="loud-btn loud-btn--primary" type="button" data-match-continue>Continuar ${icon('arrowRight')}</button>
        </div>
      </div>`,
      'match',
    );

    overlayInner.querySelector('[data-match-continue]')?.addEventListener('click', (event) => {
      event.stopPropagation();
      finishMatch(scene);
    });
  }

  function finishMatch(scene) {
    const next = scene.match?.next;
    run = { ...run, match: null };
    persist();
    hideOverlay();
    state.busy = false;
    if (next) goToScene(next);
    else showDayEnding();
  }

  function statSnapshot() {
    const chips = [
      { label: 'Energia', value: String(Math.round(run.energy)), tone: run.energy <= 28 ? 'bad' : 'good' },
      { label: 'Dinheiro', value: `R$ ${run.money}`, tone: 'neutral' },
      { label: 'Reputação', value: String(run.reputation), tone: run.reputation >= 20 ? 'good' : 'neutral' },
      { label: 'Função', value: run.role ? LOUD_ROLE_LABELS[run.role] : 'Sem função', tone: 'neutral' },
    ];
    return chipMarkup(chips);
  }

  function dayNotes(day) {
    return (day.ending?.notes ?? []).filter((note) => matchesLoudCondition(note.when, run));
  }

  function showDayEnding() {
    const day = currentDay();
    if (!day) return;

    if (day.ending?.final) {
      showFinal(day);
      return;
    }

    run = completeLoudDay(run, day);
    persist();
    state.mode = 'ending';

    const next = nextDayId(day);
    const nextDay = next ? getLoudDay(next) : null;
    const notes = dayNotes(day);

    showOverlay(
      `<div class="loud-ending">
        <div class="loud-ending__head">
          <p class="loud-ending__eyebrow">${escapeHtml(day.ending?.eyebrow ?? `Fim do dia ${pad(day.number)}`)}</p>
          <h2 tabindex="-1">${escapeHtml(day.ending?.title ?? day.title)}</h2>
          <p class="loud-ending__text">${escapeHtml(day.ending?.text ?? '')}</p>
        </div>
        <div class="loud-ending__grid">
          <section class="loud-ending__notes">
            <h3>O que ficou deste dia</h3>
            ${
              notes.length
                ? `<ul>${notes
                    .map(
                      (note) =>
                        `<li>${icon('spark')}<span>${escapeHtml(note.text)}</span></li>`,
                    )
                    .join('')}</ul>`
                : '<p class="loud-ending__empty">O dia termina sem uma resposta clara. Amanhã continua.</p>'
            }
          </section>
          <aside class="loud-ending__state">
            <h3>Como Davi termina o dia</h3>
            ${statSnapshot()}
            ${statBars(run.stats, { compact: true })}
          </aside>
        </div>
        <div class="loud-ending__actions">
          ${
            nextDay
              ? `<button class="loud-btn loud-btn--primary" type="button" data-next-day>
                  Continuar para o Dia ${pad(nextDay.number)} ${icon('arrowRight')}
                </button>`
              : `<button class="loud-btn loud-btn--primary" type="button" data-next-day>
                  Ver o encerramento ${icon('arrowRight')}
                </button>`
          }
          <a class="loud-btn loud-btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
      </div>`,
      'ending',
    );

    overlayInner.querySelector('[data-next-day]')?.addEventListener('click', (event) => {
      event.stopPropagation();
      advanceDay(nextDay);
    });

    window.clearTimeout(focusTimer);
    focusTimer = window.setTimeout(
      () => overlayInner.querySelector('.loud-ending h2')?.focus?.({ preventScroll: true }),
      80,
    );
  }

  function advanceDay(nextDay) {
    if (!nextDay) {
      showFinal(getLoudDay('day-05'));
      return;
    }
    run = startLoudDay(run, nextDay);
    const first = getLoudScene(nextDay, nextDay.start);
    if (!first) {
      showFinal(nextDay);
      return;
    }
    prepareScene(first, { resetLine: true });
    hideOverlay();
    state.busy = false;
    renderScene(first);
  }

  function showFinal(day) {
    if (!day) return;
    run = completeLoudDay(run, day);
    run = { ...run, finished: true, match: null };
    persist();
    state.mode = 'final';
    updateProgress();

    const notes = dayNotes(day);
    const panelLabel = story.title;

    showOverlay(
      `<div class="loud-final">
        <div class="loud-final__signal" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <p class="loud-final__eyebrow">Dia ${pad(day.number)} · fim da versão atual</p>
        <h2 class="loud-final__heading" tabindex="-1">MAIS HISTÓRIA<br />A SER ADICIONADA</h2>
        <p class="loud-final__message">Aguarde a atualização.</p>
        <p class="loud-final__note">${escapeHtml(day.ending?.final?.note ?? '')}</p>

        <div class="loud-final__snapshot">
          <div><span>Personagem</span><strong>${escapeHtml(character.name)}</strong></div>
          <div><span>Função</span><strong>${escapeHtml(run.role ? LOUD_ROLE_LABELS[run.role] : 'Sem função')}</strong></div>
          <div><span>História</span><strong>${escapeHtml(panelLabel)}</strong></div>
          <div><span>Dias vividos</span><strong>${run.daysComplete.length} de ${loudDays.length}</strong></div>
        </div>

        ${
          notes.length
            ? `<ul class="loud-final__notes">${notes
                .map((note) => `<li>${icon('spark')}<span>${escapeHtml(note.text)}</span></li>`)
                .join('')}</ul>`
            : ''
        }

        <div class="loud-final__actions">
          <button class="loud-btn loud-btn--primary" type="button" data-final-stats>Ver trajetória ${icon('arrowRight')}</button>
          <a class="loud-btn loud-btn--quiet" href="#/story/${STORY_ID}">Rever a história</a>
          <a class="loud-btn loud-btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
        <p class="loud-final__footnote">Nenhum dia 06 está disponível nesta versão.</p>
      </div>`,
      'final',
    );

    overlayInner.querySelector('[data-final-stats]')?.addEventListener('click', (event) => {
      event.stopPropagation();
      openStats();
    });

    document.title = 'Fim da versão atual · Rumo à LOUD · LIFE: YOUR STORY';
    window.clearTimeout(focusTimer);
    focusTimer = window.setTimeout(
      () => overlayInner.querySelector('.loud-final__heading')?.focus({ preventScroll: true }),
      80,
    );
  }

  function renderStats() {
    const day = currentDay();
    const history = [...(run.history ?? [])].slice(-6).reverse();
    const accent = character.accentValue ?? '#19c2b8';
    const deep = character.accentDeep ?? '#0b4f4a';

    statsBody.innerHTML = `
      <div class="loud-stats__identity">
        ${loudPortraitMarkup({
          name: character.name,
          look: playerLook(),
          accent,
          deep,
          clothingId: character.clothingId,
          caption: false,
          className: 'loud-portrait--stats',
        })}
        <div class="loud-stats__identity-info">
          <strong>${escapeHtml(character.name)}</strong>
          <span>${character.age} anos · ${escapeHtml(character.originName || 'Origem não definida')}</span>
          <span>${escapeHtml(capColor?.name ?? character.accentName ?? 'Boné')} · ${escapeHtml(
            clothing?.name ?? character.clothingName ?? 'Moletom',
          )}</span>
          ${
            character.traitNames?.length
              ? `<div class="loud-stats__traits">${character.traitNames
                  .map((trait) => `<span>${escapeHtml(trait)}</span>`)
                  .join('')}</div>`
              : ''
          }
        </div>
      </div>

      <div class="loud-stats__meta">
        <div><span>Dia</span><strong>${day ? `${pad(day.number)} · ${escapeHtml(day.title)}` : '—'}</strong></div>
        <div><span>Horário</span><strong>${formatClock(run.clock)}</strong></div>
        <div><span>Energia</span><strong>${Math.round(run.energy)} / 100</strong></div>
        <div><span>Dinheiro</span><strong>R$ ${run.money}</strong></div>
        <div><span>Reputação</span><strong>${run.reputation}</strong></div>
        <div><span>Função</span><strong>${escapeHtml(run.role ? LOUD_ROLE_LABELS[run.role] : 'Sem função')}</strong></div>
      </div>

      <section class="loud-stats__section">
        <h3>Atributos</h3>
        ${statBars(run.stats)}
      </section>

      <section class="loud-stats__section">
        <h3>Relações</h3>
        ${relationshipBars(run.relationships)}
      </section>

      <section class="loud-stats__section">
        <h3>Escolhas recentes</h3>
        ${
          history.length
            ? `<ol class="loud-stats__history">${history
                .map(
                  (entry) =>
                    `<li><span>Dia ${pad(entry.day)} · ${formatClock(entry.at)}</span><p>${escapeHtml(entry.text)}</p></li>`,
                )
                .join('')}</ol>`
            : '<p class="loud-stats__empty">A primeira escolha ainda está por vir.</p>'
        }
      </section>
    `;
  }

  function openStats() {
    renderStats();
    statsReturnFocus = document.activeElement;
    statsEl.hidden = false;
    statsToggle.setAttribute('aria-expanded', 'true');
    shellEl.inert = true;
    requestAnimationFrame(() => statsEl.classList.add('is-open'));
    const close = statsEl.querySelector('.loud-stats__close');
    window.clearTimeout(focusTimer);
    focusTimer = window.setTimeout(() => close?.focus({ preventScroll: true }), 60);
  }

  function closeStats() {
    statsEl.classList.remove('is-open');
    statsEl.hidden = true;
    statsToggle.setAttribute('aria-expanded', 'false');
    if (overlay.hidden) shellEl.inert = false;
    const target =
      statsReturnFocus instanceof HTMLElement && statsReturnFocus.isConnected
        ? statsReturnFocus
        : statsToggle;
    statsReturnFocus = null;
    target.focus({ preventScroll: true });
  }

  function finishScene() {
    const scene = state.scene;
    if (!scene) return;

    const choices = visibleLoudChoices(scene, run);
    if (choices.length) {
      renderChoices(choices);
      return;
    }
    if (scene.match) {
      openMatch(scene);
      return;
    }
    if (scene.next) {
      goToScene(scene.next);
      return;
    }
    showDayEnding();
  }

  function advance() {
    if (!overlay.hidden || !statsEl.hidden) return;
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
      run = { ...run, lineIndex: state.lineIndex };
      persist();
      renderLine();
      return;
    }
    finishScene();
  }

  function onKeyDown(event) {
    if (event.defaultPrevented) return;
    if (event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;

    if (event.key === 'Escape') {
      if (!statsEl.hidden) {
        event.preventDefault();
        closeStats();
      }
      return;
    }

    if (!overlay.hidden || !statsEl.hidden) return;
    if (event.target?.closest?.('button, a')) return;

    if (state.mode === 'choice' && /^[1-9]$/.test(event.key)) {
      const buttons = [...choicesEl.querySelectorAll('[data-choice]')];
      const button = buttons[Number(event.key) - 1];
      if (button) {
        event.preventDefault();
        button.click();
      }
      return;
    }

    if (state.mode !== 'scene') return;
    if (event.key === ' ' || event.key === 'Enter' || event.key === 'ArrowRight') {
      event.preventDefault();
      advance();
    }
  }

  panel.addEventListener('click', (event) => {
    if (event.target.closest('button, a, [data-feedback]')) return;
    advance();
  });

  nextButton.addEventListener('click', (event) => {
    event.stopPropagation();
    advance();
  });

  statsToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    if (statsEl.hidden) openStats();
    else closeStats();
  });

  statsEl.querySelectorAll('[data-stats-close]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      closeStats();
    });
  });

  window.addEventListener('keydown', onKeyDown);

  function syncStageGeometry() {
    if (!stageEl?.isConnected || !panel?.isConnected) return;
    const stageRect = stageEl.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();
    if (stageRect.height <= 0 || panelRect.height <= 0) return;
    const gap = Math.max(8, Math.round(stageRect.height * 0.018));
    const bottom = Math.max(
      0,
      Math.min(stageRect.bottom - panelRect.top + gap, stageRect.height * 0.68),
    );
    stageEl.style.setProperty('--loud-cast-bottom', `${Math.round(bottom)}px`);
  }

  const stageObserver =
    typeof ResizeObserver === 'function' ? new ResizeObserver(syncStageGeometry) : null;
  stageObserver?.observe(stageEl);
  stageObserver?.observe(panel);

  function boot() {
    if (run.finished) {
      showFinal(getLoudDay('day-05'));
      return;
    }

    const day = currentDay();
    if (!day) {
      unavailableScreen('O dia salvo não existe nesta versão da história.');
      return;
    }

    let scene = run.sceneId ? getLoudScene(day, run.sceneId) : null;
    const resuming = Boolean(scene);

    if (!scene) {
      run = startLoudDay(run, day);
      scene = getLoudScene(day, day.start);
    }
    if (!scene) {
      showDayEnding();
      return;
    }

    prepareScene(scene, { resetLine: !resuming });
    renderScene(scene);

    if (scene.match && run.match) {
      openMatch(scene);
      return;
    }

    if (run.pendingMinigame) {
      const pending = run.pendingMinigame;
      if (pending.source === 'training') {
        const choice = (scene.choices ?? []).find((item) => item.id === pending.choiceId);
        const recordId = `training:${scene.id}:${pending.choiceId}`;
        const alreadyDone = (run.minigames ?? []).some((entry) => entry.id === recordId);
        if (choice?.minigame && !alreadyDone) {
          state.busy = true;
          launchMinigame(pending, (execution) =>
            finishTrainingMinigame(scene, choice, null, choice.feedback, execution),
          );
          return;
        }
        if (choice?.next) {
          run = { ...run, pendingMinigame: null, sceneId: choice.next, lineIndex: 0 };
          persist();
          goToScene(choice.next);
          return;
        }
      }
      run = { ...run, pendingMinigame: null };
      persist();
    }
  }

  try {
    boot();
  } catch (error) {
    console.error(error);
    return unavailableScreen('Não foi possível abrir esta parte da jornada.');
  }

  syncHud();
  updateProgress();
  syncStageGeometry();

  const initialTitle = state.scene
    ? `Dia ${pad(currentDay()?.number ?? run.day)} · ${state.scene.title ?? currentDay()?.title ?? ''}`
    : run.finished
      ? 'Fim da versão atual · Rumo à LOUD'
      : 'Rumo à LOUD';

  return {
    element,
    title: initialTitle,
    cleanup() {
      state.typewriter?.stop();
      state.minigameCleanup?.();
      state.minigameCleanup = null;
      stageObserver?.disconnect();
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    },
  };
}
