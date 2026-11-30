import { getStory } from '../../services/story-service.js';
import { accents, emblems, findAccent, findEmblem } from '../../data/character-options.js';
import { validateCharacter } from '../../utils/validation.js';
import { escapeHtml } from '../../utils/dom.js';
import { saveJourney } from '../../store/journey-store.js';
import { startRun } from '../../store/run-store.js';
import { saveLoudJourney } from '../../store/loud-journey.js';
import { startLoudRun } from '../../store/loud-store.js';
import { findLoudCharacter } from '../../data/stories/rumo-a-loud/characters.js';
import { topbar } from '../components/layout.js';
import { icon } from '../components/icons.js';
import { portraitMarkup } from '../components/portrait.js';
import { loudPortraitMarkup } from '../components/loud-portrait.js';
import { showToast } from '../components/toast.js';

function unavailableScreen(message = 'Esta história ainda não está pronta para receber um personagem.') {
  const element = document.createElement('main');
  element.className = 'screen screen--centered';
  element.dataset.screen = 'create';
  element.innerHTML = `
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${icon('lock')}</span>
      <h2>Criação indisponível</h2>
      <p>${escapeHtml(message)}</p>
      <a class="btn btn--primary" href="#/stories">Voltar ao catálogo</a>
    </div>`;
  return { element, title: 'Criação indisponível', cleanup() {} };
}

export async function createCharacterScreen({ params }) {
  const story = await getStory(params.id);
  if (!story) return unavailableScreen('A história informada não foi encontrada no catálogo.');
  if (story.availability !== 'available') return unavailableScreen();
  if (story.id === 'rumo-a-loud') return createLoudCharacterScreen(story);

  const defaultAge = Math.round((story.ageRange.min + story.ageRange.max) / 2);
  const initialPortrait = {
    name: '',
    age: defaultAge,
    originId: '',
    traitIds: [],
    accentId: accents[0].id,
    emblemId: emblems[0].id,
  };

  const element = document.createElement('main');
  element.className = 'screen screen--create';
  element.dataset.screen = 'create';

  element.innerHTML = `
    <div class="page-shell">
      ${topbar({ backHref: `#/story/${story.id}`, backLabel: 'História', meta: `Criação de personagem · ${story.title}` })}

      <div class="create-layout">
        <aside class="identity-preview reveal" aria-label="Prévia do personagem">
          <div class="identity-preview__portrait" data-preview-portrait>
            ${portraitMarkup({
              name: '',
              accentId: initialPortrait.accentId,
              emblemId: initialPortrait.emblemId,
            })}
          </div>
          <div class="identity-preview__caption">
            <p class="eyebrow">Prévia do personagem</p>
            <h2 data-preview-name>Seu nome</h2>
            <p class="identity-preview__meta" data-preview-meta>${defaultAge} anos · Origem a definir</p>
            <div class="identity-preview__traits" data-preview-traits>
              <span class="trait-chip trait-chip--empty">Escolha dois traços</span>
            </div>
            <p class="identity-preview__story">${escapeHtml(story.title)}</p>
          </div>
        </aside>

        <div class="create-main">
          <header class="create-head reveal" style="--delay:80ms">
            <p class="eyebrow"><span class="eyebrow__line"></span> Preparação · ${escapeHtml(story.title)}</p>
            <h1 tabindex="-1" data-autofocus>Quem está entrando em campo?</h1>
            <p class="create-head__lead">
              Antes da primeira escolha, defina quem você é. Apenas o essencial — o resto será escrito pela jornada.
            </p>
          </header>

          <form class="character-form" id="character-form" novalidate>
            <div class="form-alert" id="form-alert" role="alert" hidden></div>

            <section class="form-section reveal" style="--delay:140ms" aria-labelledby="identity-heading">
              <div class="form-section__head">
                <span class="form-section__index">01</span>
                <div>
                  <h2 id="identity-heading">Identidade</h2>
                  <p>O nome que será lembrado — e a idade com que essa história começa.</p>
                </div>
              </div>

              <div class="form-grid">
                <div class="field" data-field="name">
                  <label class="field__label" for="char-name">Nome do personagem</label>
                  <input
                    class="input"
                    id="char-name"
                    name="name"
                    type="text"
                    maxlength="24"
                    placeholder="Ex.: Davi"
                    autocomplete="off"
                    spellcheck="false"
                    aria-describedby="name-hint name-error"
                  />
                  <p class="field__hint" id="name-hint">De 2 a 24 caracteres.</p>
                  <p class="field__error" id="name-error" data-error-for="name"></p>
                </div>

                <div class="field" data-field="age">
                  <label class="field__label" for="char-age">Idade</label>
                  <div class="stepper">
                    <button class="stepper__button" type="button" data-age-step="-1" aria-label="Diminuir idade">−</button>
                    <input
                      class="stepper__input"
                      id="char-age"
                      name="age"
                      type="number"
                      inputmode="numeric"
                      min="${story.ageRange.min}"
                      max="${story.ageRange.max}"
                      value="${defaultAge}"
                      aria-describedby="age-hint age-error"
                    />
                    <button class="stepper__button" type="button" data-age-step="1" aria-label="Aumentar idade">+</button>
                  </div>
                  <p class="field__hint" id="age-hint">Nesta história, entre ${story.ageRange.min} e ${story.ageRange.max} anos.</p>
                  <p class="field__error" id="age-error" data-error-for="age"></p>
                </div>
              </div>

              <fieldset class="choice-field" data-field="origin">
                <legend class="field__label">Origem</legend>
                <p class="field__hint">De onde vem sua relação com o futebol?</p>
                <div class="origin-grid">
                  ${story.origins
                    .map(
                      (origin) => `
                      <label class="origin-card">
                        <input type="radio" name="origin" value="${origin.id}" />
                        <span class="origin-card__marker" aria-hidden="true"></span>
                        <span class="origin-card__content">
                          <span class="origin-card__name">${escapeHtml(origin.name)}</span>
                          <span class="origin-card__description">${escapeHtml(origin.description)}</span>
                          <span class="origin-card__note">${escapeHtml(origin.note)}</span>
                        </span>
                      </label>`,
                    )
                    .join('')}
                </div>
                <p class="field__error" data-error-for="origin"></p>
              </fieldset>
            </section>

            <section class="form-section reveal" style="--delay:200ms" aria-labelledby="traits-heading">
              <div class="form-section__head">
                <span class="form-section__index">02</span>
                <div>
                  <h2 id="traits-heading">Características pessoais</h2>
                  <p>Escolha exatamente dois traços. Eles definem sua presença, não seus atributos.</p>
                </div>
              </div>

              <fieldset class="choice-field" data-field="traits">
                <legend class="sr-only">Traços pessoais</legend>
                <div class="trait-grid">
                  ${story.traits
                    .map(
                      (trait) => `
                      <button class="trait-card" type="button" data-trait="${trait.id}" aria-pressed="false">
                        <span class="trait-card__icon">${icon(trait.icon ?? 'spark')}</span>
                        <span class="trait-card__name">${escapeHtml(trait.name)}</span>
                        <span class="trait-card__description">${escapeHtml(trait.description)}</span>
                        <span class="trait-card__check" aria-hidden="true">${icon('check')}</span>
                      </button>`,
                    )
                    .join('')}
                </div>
                <div class="trait-footer">
                  <p class="field__counter" data-trait-count>0 / 2 selecionados</p>
                  <p class="field__error" data-error-for="traits" role="status" aria-live="polite"></p>
                </div>
              </fieldset>
            </section>

            <section class="form-section reveal" style="--delay:260ms" aria-labelledby="presence-heading">
              <div class="form-section__head">
                <span class="form-section__index">03</span>
                <div>
                  <h2 id="presence-heading">Presença</h2>
                  <p>Um detalhe de identidade para reconhecer sua história à primeira vista.</p>
                </div>
              </div>

              <div class="field">
                <span class="field__label">Tom pessoal</span>
                <div class="accent-grid" role="radiogroup" aria-label="Tom pessoal">
                  ${accents
                    .map(
                      (accent) => `
                      <label class="accent-choice" title="${escapeHtml(accent.note)}">
                        <input type="radio" name="accent" value="${accent.id}" ${accent.id === initialPortrait.accentId ? 'checked' : ''} />
                        <span class="accent-choice__swatch" style="--swatch:${accent.value};--swatch-deep:${accent.deep}"></span>
                        <span class="accent-choice__name">${escapeHtml(accent.name)}</span>
                      </label>`,
                    )
                    .join('')}
                </div>
              </div>

              <div class="field">
                <span class="field__label">Emblema</span>
                <div class="emblem-grid" role="radiogroup" aria-label="Emblema pessoal">
                  ${emblems
                    .map(
                      (emblem) => `
                      <label class="emblem-choice">
                        <input type="radio" name="emblem" value="${emblem.id}" ${emblem.id === initialPortrait.emblemId ? 'checked' : ''} />
                        <span class="emblem-choice__icon">${icon(emblem.icon)}</span>
                        <span class="emblem-choice__text">
                          <span>${escapeHtml(emblem.name)}</span>
                          <small>${escapeHtml(emblem.note)}</small>
                        </span>
                      </label>`,
                    )
                    .join('')}
                </div>
              </div>
            </section>

            <div class="create-actions reveal" style="--delay:320ms">
              <button class="btn btn--primary btn--large" type="submit">
                Iniciar jornada
                ${icon('arrowRight')}
              </button>
              <a class="btn btn--quiet" href="#/story/${story.id}">Rever a história</a>
            </div>
            <p class="create-footnote">Personagem e ponto de partida ficam salvos neste dispositivo.</p>
          </form>
        </div>
      </div>
    </div>
  `;

  const form = element.querySelector('#character-form');
  const nameInput = form.elements.name;
  const ageInput = form.elements.age;
  const traitButtons = [...element.querySelectorAll('[data-trait]')];
  const traitCount = element.querySelector('[data-trait-count]');
  const previewPortrait = element.querySelector('[data-preview-portrait]');
  const previewName = element.querySelector('[data-preview-name]');
  const previewMeta = element.querySelector('[data-preview-meta]');
  const previewTraits = element.querySelector('[data-preview-traits]');
  const alertBox = element.querySelector('#form-alert');
  const submitButton = form.querySelector('[type="submit"]');
  const selectedTraits = new Set();
  let lastPortraitKey = '';

  function selectedValues() {
    return {
      name: nameInput.value,
      age: ageInput.value,
      originId: form.querySelector('input[name="origin"]:checked')?.value ?? '',
      traitIds: [...selectedTraits],
      accentId: form.querySelector('input[name="accent"]:checked')?.value ?? accents[0].id,
      emblemId: form.querySelector('input[name="emblem"]:checked')?.value ?? emblems[0].id,
    };
  }

  function updatePreview() {
    const values = selectedValues();
    const origin = story.origins.find((item) => item.id === values.originId);
    const traitNames = story.traits
      .filter((trait) => selectedTraits.has(trait.id))
      .map((trait) => trait.name);

    nameInput.value = nameInput.value.replace(/\s{2,}/g, ' ');
    previewName.textContent = values.name.trim() || 'Seu nome';
    previewMeta.textContent = `${values.age || '—'} anos · ${origin?.name ?? 'Origem a definir'}`;
    previewTraits.innerHTML = traitNames.length
      ? traitNames.map((name) => `<span class="trait-chip">${escapeHtml(name)}</span>`).join('')
      : '<span class="trait-chip trait-chip--empty">Escolha dois traços</span>';

    const portraitKey = `${values.name}|${values.accentId}|${values.emblemId}`;
    if (portraitKey !== lastPortraitKey) {
      lastPortraitKey = portraitKey;
      previewPortrait.innerHTML = portraitMarkup({
        name: values.name,
        accentId: values.accentId,
        emblemId: values.emblemId,
      });
    }

    traitCount.textContent = `${selectedTraits.size} / 2 selecionados`;
  }

  function refreshAlert() {
    const hasErrors = [...element.querySelectorAll('.field__error')].some((node) =>
      node.textContent.trim(),
    );
    if (!hasErrors) {
      alertBox.hidden = true;
      alertBox.innerHTML = '';
      return;
    }
    if (alertBox.hidden) {
      alertBox.innerHTML = `${icon('spark')} <span>Revise os campos destacados antes de continuar.</span>`;
      alertBox.hidden = false;
    }
  }

  function setError(field, message = '') {
    const error = element.querySelector(`[data-error-for="${field}"]`);
    if (error) error.textContent = message;
    const wrapper = element.querySelector(`[data-field="${field}"]`);
    wrapper?.classList.toggle('has-error', Boolean(message));
    if (field === 'name') nameInput.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (field === 'age') ageInput.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (field === 'origin') {
      element
        .querySelectorAll('input[name="origin"]')
        .forEach((input) => input.setAttribute('aria-invalid', message ? 'true' : 'false'));
    }
    refreshAlert();
  }

  function renderErrors(errors) {
    ['name', 'age', 'origin', 'traits'].forEach((field) => setError(field, errors[field] ?? ''));
    if (Object.keys(errors).length) {
      alertBox.innerHTML = `${icon('spark')} <span>Revise os campos destacados antes de continuar.</span>`;
      alertBox.hidden = false;
    } else {
      alertBox.hidden = true;
    }
  }

  function selectTrait(traitId) {
    if (selectedTraits.has(traitId)) {
      selectedTraits.delete(traitId);
      setError('traits', '');
    } else if (selectedTraits.size >= 2) {
      showToast('Você já escolheu 2 traços. Remova um para trocar.', {
        tone: 'info',
        duration: 2600,
      });
      const button = traitButtons.find((item) => item.dataset.trait === traitId);
      button?.classList.add('is-denied');
      window.setTimeout(() => button?.classList.remove('is-denied'), 360);
      return;
    } else {
      selectedTraits.add(traitId);
      setError('traits', '');
    }
    traitButtons.forEach((button) => {
      const active = selectedTraits.has(button.dataset.trait);
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    updatePreview();
  }

  nameInput.addEventListener('input', () => {
    setError('name', '');
    updatePreview();
  });
  ageInput.addEventListener('input', () => {
    setError('age', '');
    updatePreview();
  });
  ageInput.addEventListener('blur', () => {
    if (ageInput.value === '') return;
    const value = Number(ageInput.value);
    if (Number.isFinite(value)) {
      ageInput.value = String(Math.min(Math.max(Math.round(value), story.ageRange.min), story.ageRange.max));
      updatePreview();
    }
  });
  element.querySelectorAll('[data-age-step]').forEach((button) => {
    button.addEventListener('click', () => {
      const step = Number(button.dataset.ageStep);
      const current = Number(ageInput.value);
      const base = Number.isFinite(current) ? current : defaultAge;
      const next = Math.min(
        Math.max(base + step, story.ageRange.min),
        story.ageRange.max,
      );
      ageInput.value = String(next);
      setError('age', '');
      updatePreview();
    });
  });
  form.querySelectorAll('input[name="origin"]').forEach((input) => {
    input.addEventListener('change', () => {
      setError('origin', '');
      updatePreview();
    });
  });
  traitButtons.forEach((button) => {
    button.addEventListener('click', () => selectTrait(button.dataset.trait));
  });
  form.querySelectorAll('input[name="accent"], input[name="emblem"]').forEach((input) => {
    input.addEventListener('change', updatePreview);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = selectedValues();
    const { valid, errors, normalized } = validateCharacter(values, story);
    renderErrors(errors);

    if (!valid) {
      const firstField = ['name', 'age', 'origin', 'traits'].find((field) => errors[field]);
      if (firstField === 'name') nameInput.focus();
      else if (firstField === 'age') ageInput.focus();
      else if (firstField === 'origin') form.querySelector('input[name="origin"]')?.focus();
      else if (firstField === 'traits') traitButtons[0]?.focus();
      return;
    }

    const origin = story.origins.find((item) => item.id === normalized.originId);
    const traits = story.traits.filter((trait) => normalized.traitIds.includes(trait.id));
    const accent = findAccent(normalized.accentId);
    const emblem = findEmblem(normalized.emblemId);
    const createdAt = new Date().toISOString();

    submitButton.disabled = true;
    submitButton.innerHTML = `${icon('refresh')} Preparando jornada…`;

    const { persisted } = saveJourney({
      storyId: story.id,
      storyTitle: story.title,
      stage: 'prologue',
      createdAt,
      character: {
        name: normalized.name,
        age: normalized.age,
        originId: origin.id,
        originName: origin.name,
        traitIds: traits.map((trait) => trait.id),
        traitNames: traits.map((trait) => trait.name),
        accentId: accent.id,
        accentName: accent.name,
        accentValue: accent.value,
        emblemId: emblem.id,
        emblemName: emblem.name,
        emblemIcon: emblem.icon,
      },
    });

    if (!persisted) {
      showToast('O ponto de partida não pôde ser salvo permanentemente neste navegador.', {
        tone: 'error',
        duration: 6000,
      });
    }

    startRun(story.id, 'chapter-01');
    window.location.hash = '#/journey';
  });

  updatePreview();

  return {
    element,
    title: 'Criação de personagem',
    cleanup() {},
  };
}

/* ------------------------------------------------------------------ */
/* Criação — Rumo à LOUD                                               */
/* ------------------------------------------------------------------ */

function createLoudCharacterScreen(story) {
  const creation = story.creation ?? {};
  const defaultAge =
    Number(creation.defaultAge) ||
    Math.round((story.ageRange.min + story.ageRange.max) / 2);
  const capColors =
    Array.isArray(creation.capColors) && creation.capColors.length
      ? creation.capColors
      : [{ id: 'turquesa', name: 'Turquesa', value: '#19c2b8', deep: '#0b4f4a', note: '' }];
  const clothing =
    Array.isArray(creation.clothing) && creation.clothing.length
      ? creation.clothing
      : [{ id: 'moletom', name: 'Moletom escuro', note: '' }];
  const initialCap = capColors[0];
  const initialClothing = clothing[0];
  const player = findLoudCharacter('player');
  const playerLook = player?.look ?? { skin: '#8a5a3b', hair: '#1c1410', style: 'cap' };
  const defaultName = creation.defaultName ?? 'Davi';

  const element = document.createElement('main');
  element.className = 'screen screen--create screen--create-loud';
  element.dataset.screen = 'create';

  element.innerHTML = `
    <div class="page-shell">
      ${topbar({
        backHref: `#/story/${story.id}`,
        backLabel: 'História',
        meta: `Criação de personagem · ${story.title}`,
      })}

      <div class="create-layout create-layout--loud">
        <aside class="identity-preview reveal create-loud__preview" aria-label="Prévia de Davi">
          <div class="identity-preview__portrait create-loud__portrait" data-preview-portrait></div>
          <div class="identity-preview__caption">
            <p class="eyebrow">Quem vai jogar</p>
            <h2 data-preview-name>${escapeHtml(defaultName)}</h2>
            <p class="identity-preview__meta" data-preview-meta>${defaultAge} anos · Origem a definir</p>
            <div class="identity-preview__traits" data-preview-traits>
              <span class="trait-chip trait-chip--empty">Escolha dois traços</span>
            </div>
            <p class="identity-preview__story" data-preview-style>${escapeHtml(
              `${initialCap.name} · ${initialClothing.name}`,
            )}</p>
          </div>
        </aside>

        <div class="create-main">
          <header class="create-head reveal" style="--delay:80ms">
            <p class="eyebrow"><span class="eyebrow__line"></span> Rumo à LOUD · Dias 01–05</p>
            <h1 tabindex="-1" data-autofocus>${escapeHtml(creation.heading ?? 'Quem vai encarar essa?')}</h1>
            <p class="create-head__lead">${escapeHtml(creation.lead ?? '')}</p>
            <ul class="loud-create__notes">
              <li>${icon('clock')} Cinco dias</li>
              <li>${icon('target')} Duelista em formação</li>
              <li>${icon('spark')} Escolhas com consequência</li>
            </ul>
          </header>

          <form class="character-form" id="loud-character-form" novalidate>
            <div class="form-alert" id="form-alert" role="alert" hidden></div>

            <section class="form-section reveal" style="--delay:140ms" aria-labelledby="identity-heading">
              <div class="form-section__head">
                <span class="form-section__index">01</span>
                <div>
                  <h2 id="identity-heading">Identidade</h2>
                  <p>${escapeHtml(creation.nameHint ?? 'Davi é o protagonista desta história. Você pode manter ou ajustar o nome.')}</p>
                </div>
              </div>

              <div class="form-grid">
                <div class="field" data-field="name">
                  <label class="field__label" for="char-name">Nome do personagem</label>
                  <input
                    class="input"
                    id="char-name"
                    name="name"
                    type="text"
                    maxlength="24"
                    placeholder="${escapeHtml(defaultName)}"
                    autocomplete="off"
                    spellcheck="false"
                    value="${escapeHtml(defaultName)}"
                    aria-describedby="name-hint name-error"
                  />
                  <p class="field__hint" id="name-hint">De 2 a 24 caracteres. Davi é o nome canônico.</p>
                  <p class="field__error" id="name-error" data-error-for="name"></p>
                </div>

                <div class="field" data-field="age">
                  <label class="field__label" for="char-age">Idade</label>
                  <div class="stepper">
                    <button class="stepper__button" type="button" data-age-step="-1" aria-label="Diminuir idade">−</button>
                    <input
                      class="stepper__input"
                      id="char-age"
                      name="age"
                      type="number"
                      inputmode="numeric"
                      min="${story.ageRange.min}"
                      max="${story.ageRange.max}"
                      value="${defaultAge}"
                      aria-describedby="age-hint age-error"
                    />
                    <button class="stepper__button" type="button" data-age-step="1" aria-label="Aumentar idade">+</button>
                  </div>
                  <p class="field__hint" id="age-hint">Nesta história, entre ${story.ageRange.min} e ${story.ageRange.max} anos.</p>
                  <p class="field__error" id="age-error" data-error-for="age"></p>
                </div>
              </div>

              <fieldset class="choice-field" data-field="origin">
                <legend class="field__label">${escapeHtml(creation.originLabel ?? 'De onde vem seu jogo?')}</legend>
                <p class="field__hint">${escapeHtml(creation.originHint ?? 'Escolha o começo que mais parece com a sua história.')}</p>
                <div class="origin-grid">
                  ${story.origins
                    .map(
                      (origin) => `
                      <label class="origin-card">
                        <input type="radio" name="origin" value="${origin.id}" />
                        <span class="origin-card__marker" aria-hidden="true"></span>
                        <span class="origin-card__content">
                          <span class="origin-card__name">${escapeHtml(origin.name)}</span>
                          <span class="origin-card__description">${escapeHtml(origin.description)}</span>
                          <span class="origin-card__note">${escapeHtml(origin.note)}</span>
                        </span>
                      </label>`,
                    )
                    .join('')}
                </div>
                <p class="field__error" data-error-for="origin"></p>
              </fieldset>
            </section>

            <section class="form-section reveal" style="--delay:200ms" aria-labelledby="traits-heading">
              <div class="form-section__head">
                <span class="form-section__index">02</span>
                <div>
                  <h2 id="traits-heading">Características pessoais</h2>
                  <p>Escolha exatamente dois traços. Eles definem a postura de Davi, não seus atributos.</p>
                </div>
              </div>

              <fieldset class="choice-field" data-field="traits">
                <legend class="sr-only">Traços pessoais</legend>
                <div class="trait-grid">
                  ${story.traits
                    .map(
                      (trait) => `
                      <button class="trait-card" type="button" data-trait="${trait.id}" aria-pressed="false">
                        <span class="trait-card__icon">${icon(trait.icon ?? 'spark')}</span>
                        <span class="trait-card__name">${escapeHtml(trait.name)}</span>
                        <span class="trait-card__description">${escapeHtml(trait.description)}</span>
                        <span class="trait-card__check" aria-hidden="true">${icon('check')}</span>
                      </button>`,
                    )
                    .join('')}
                </div>
                <div class="trait-footer">
                  <p class="field__counter" data-trait-count>0 / 2 selecionados</p>
                  <p class="field__error" data-error-for="traits" role="status" aria-live="polite"></p>
                </div>
              </fieldset>
            </section>

            <section class="form-section reveal" style="--delay:260ms" aria-labelledby="style-heading">
              <div class="form-section__head">
                <span class="form-section__index">03</span>
                <div>
                  <h2 id="style-heading">Estilo</h2>
                  <p>Davi já existe. Você escolhe como ele aparece — e o que carrega até o fim dos cinco dias.</p>
                </div>
              </div>

              <div class="field">
                <span class="field__label">${escapeHtml(creation.accentLabel ?? 'Cor do boné')}</span>
                <p class="field__hint">${escapeHtml(creation.accentHint ?? 'Essa cor aparece no boné de Davi durante toda a jornada.')}</p>
                <div class="accent-grid loud-cap-grid" role="radiogroup" aria-label="Cor do boné">
                  ${capColors
                    .map(
                      (cap, index) => `
                      <label class="accent-choice loud-cap-choice" title="${escapeHtml(cap.note ?? '')}">
                        <input type="radio" name="cap" value="${cap.id}" ${index === 0 ? 'checked' : ''} />
                        <span class="accent-choice__swatch" style="--swatch:${cap.value};--swatch-deep:${cap.deep}"></span>
                        <span class="accent-choice__name">${escapeHtml(cap.name)}</span>
                      </label>`,
                    )
                    .join('')}
                </div>
              </div>

              <div class="field">
                <span class="field__label">${escapeHtml(creation.clothingLabel ?? 'Roupa do dia a dia')}</span>
                <p class="field__hint">${escapeHtml(creation.clothingHint ?? 'A roupa aparece no retrato de Davi durante a história.')}</p>
                <div class="loud-clothing-grid" role="radiogroup" aria-label="Roupa do dia a dia">
                  ${clothing
                    .map(
                      (item, index) => `
                      <label class="loud-clothing">
                        <input type="radio" name="clothing" value="${item.id}" ${index === 0 ? 'checked' : ''} />
                        <span class="loud-clothing__tick" aria-hidden="true">${icon('check')}</span>
                        <span class="loud-clothing__text">
                          <span class="loud-clothing__name">${escapeHtml(item.name)}</span>
                          <small>${escapeHtml(item.note ?? '')}</small>
                        </span>
                      </label>`,
                    )
                    .join('')}
                </div>
              </div>
            </section>

            <div class="create-actions reveal" style="--delay:320ms">
              <button class="btn btn--primary btn--large" type="submit">
                Entrar na jornada
                ${icon('arrowRight')}
              </button>
              <a class="btn btn--quiet" href="#/story/${story.id}">Rever a história</a>
            </div>
            <p class="create-footnote">Personagem e ponto de partida ficam salvos neste dispositivo. O jogo retoma de onde você parou.</p>
          </form>
        </div>
      </div>
    </div>
  `;

  const form = element.querySelector('#loud-character-form');
  const nameInput = form.elements.name;
  const ageInput = form.elements.age;
  const traitButtons = [...element.querySelectorAll('[data-trait]')];
  const traitCount = element.querySelector('[data-trait-count]');
  const previewPortrait = element.querySelector('[data-preview-portrait]');
  const previewName = element.querySelector('[data-preview-name]');
  const previewMeta = element.querySelector('[data-preview-meta]');
  const previewStyle = element.querySelector('[data-preview-style]');
  const previewTraits = element.querySelector('[data-preview-traits]');
  const alertBox = element.querySelector('#form-alert');
  const submitButton = form.querySelector('[type="submit"]');
  const selectedTraits = new Set();
  let lastPortraitKey = '';

  function selectedValues() {
    return {
      name: nameInput.value,
      age: ageInput.value,
      originId: form.querySelector('input[name="origin"]:checked')?.value ?? '',
      traitIds: [...selectedTraits],
      capId: form.querySelector('input[name="cap"]:checked')?.value ?? initialCap.id,
      clothingId:
        form.querySelector('input[name="clothing"]:checked')?.value ?? initialClothing.id,
    };
  }

  function updatePreview() {
    const values = selectedValues();
    const origin = story.origins.find((item) => item.id === values.originId);
    const cap = capColors.find((item) => item.id === values.capId) ?? initialCap;
    const outfit = clothing.find((item) => item.id === values.clothingId) ?? initialClothing;
    const traitNames = story.traits
      .filter((trait) => selectedTraits.has(trait.id))
      .map((trait) => trait.name);

    nameInput.value = nameInput.value.replace(/\s{2,}/g, ' ');
    previewName.textContent = values.name.trim() || 'Davi';
    previewMeta.textContent = `${values.age || '—'} anos · ${origin?.name ?? 'Origem a definir'}`;
    previewStyle.textContent = `${cap.name} · ${outfit.name}`;
    previewTraits.innerHTML = traitNames.length
      ? traitNames.map((name) => `<span class="trait-chip">${escapeHtml(name)}</span>`).join('')
      : '<span class="trait-chip trait-chip--empty">Escolha dois traços</span>';

    const portraitKey = `${values.name}|${values.capId}|${values.clothingId}`;
    if (portraitKey !== lastPortraitKey) {
      lastPortraitKey = portraitKey;
      previewPortrait.innerHTML = loudPortraitMarkup({
        name: values.name.trim() || 'Davi',
        look: playerLook,
        accent: cap.value,
        deep: cap.deep,
        clothingId: outfit.id,
        caption: false,
        className: 'loud-portrait--create',
      });
    }

    traitCount.textContent = `${selectedTraits.size} / 2 selecionados`;
  }

  function refreshAlert() {
    const hasErrors = [...element.querySelectorAll('.field__error')].some((node) =>
      node.textContent.trim(),
    );
    if (!hasErrors) {
      alertBox.hidden = true;
      alertBox.innerHTML = '';
      return;
    }
    if (alertBox.hidden) {
      alertBox.innerHTML = `${icon('spark')} <span>Revise os campos destacados antes de continuar.</span>`;
      alertBox.hidden = false;
    }
  }

  function setError(field, message = '') {
    const error = element.querySelector(`[data-error-for="${field}"]`);
    if (error) error.textContent = message;
    const wrapper = element.querySelector(`[data-field="${field}"]`);
    wrapper?.classList.toggle('has-error', Boolean(message));
    if (field === 'name') nameInput.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (field === 'age') ageInput.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (field === 'origin') {
      element
        .querySelectorAll('input[name="origin"]')
        .forEach((input) => input.setAttribute('aria-invalid', message ? 'true' : 'false'));
    }
    refreshAlert();
  }

  function renderErrors(errors) {
    ['name', 'age', 'origin', 'traits'].forEach((field) => setError(field, errors[field] ?? ''));
    if (Object.keys(errors).length) {
      alertBox.innerHTML = `${icon('spark')} <span>Revise os campos destacados antes de continuar.</span>`;
      alertBox.hidden = false;
    } else {
      alertBox.hidden = true;
    }
  }

  function selectTrait(traitId) {
    if (selectedTraits.has(traitId)) {
      selectedTraits.delete(traitId);
      setError('traits', '');
    } else if (selectedTraits.size >= 2) {
      showToast('Você já escolheu 2 traços. Remova um para trocar.', {
        tone: 'info',
        duration: 2600,
      });
      const button = traitButtons.find((item) => item.dataset.trait === traitId);
      button?.classList.add('is-denied');
      window.setTimeout(() => button?.classList.remove('is-denied'), 360);
      return;
    } else {
      selectedTraits.add(traitId);
      setError('traits', '');
    }
    traitButtons.forEach((button) => {
      const active = selectedTraits.has(button.dataset.trait);
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    updatePreview();
  }

  nameInput.addEventListener('input', () => {
    setError('name', '');
    updatePreview();
  });
  ageInput.addEventListener('input', () => {
    setError('age', '');
    updatePreview();
  });
  ageInput.addEventListener('blur', () => {
    if (ageInput.value === '') return;
    const value = Number(ageInput.value);
    if (Number.isFinite(value)) {
      ageInput.value = String(
        Math.min(Math.max(Math.round(value), story.ageRange.min), story.ageRange.max),
      );
      updatePreview();
    }
  });
  element.querySelectorAll('[data-age-step]').forEach((button) => {
    button.addEventListener('click', () => {
      const step = Number(button.dataset.ageStep);
      const current = Number(ageInput.value);
      const base = Number.isFinite(current) ? current : defaultAge;
      const next = Math.min(
        Math.max(base + step, story.ageRange.min),
        story.ageRange.max,
      );
      ageInput.value = String(next);
      setError('age', '');
      updatePreview();
    });
  });
  form.querySelectorAll('input[name="origin"]').forEach((input) => {
    input.addEventListener('change', () => {
      setError('origin', '');
      updatePreview();
    });
  });
  traitButtons.forEach((button) => {
    button.addEventListener('click', () => selectTrait(button.dataset.trait));
  });
  form.querySelectorAll('input[name="cap"], input[name="clothing"]').forEach((input) => {
    input.addEventListener('change', updatePreview);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = selectedValues();
    const { valid, errors, normalized } = validateCharacter(values, story);
    renderErrors(errors);

    if (!valid) {
      const firstField = ['name', 'age', 'origin', 'traits'].find((field) => errors[field]);
      if (firstField === 'name') nameInput.focus();
      else if (firstField === 'age') ageInput.focus();
      else if (firstField === 'origin') form.querySelector('input[name="origin"]')?.focus();
      else if (firstField === 'traits') traitButtons[0]?.focus();
      return;
    }

    const origin = story.origins.find((item) => item.id === normalized.originId);
    const traits = story.traits.filter((trait) => normalized.traitIds.includes(trait.id));
    const cap = capColors.find((item) => item.id === values.capId) ?? initialCap;
    const outfit = clothing.find((item) => item.id === values.clothingId) ?? initialClothing;
    const createdAt = new Date().toISOString();

    submitButton.disabled = true;
    submitButton.innerHTML = `${icon('refresh')} Preparando os cinco dias…`;

    const character = {
      name: normalized.name,
      age: normalized.age,
      originId: origin.id,
      originName: origin.name,
      traitIds: traits.map((trait) => trait.id),
      traitNames: traits.map((trait) => trait.name),
      accentId: cap.id,
      accentName: cap.name,
      accentValue: cap.value,
      accentDeep: cap.deep,
      emblemId: 'chama',
      emblemName: 'Chama',
      emblemIcon: 'flame',
      clothingId: outfit.id,
      clothingName: outfit.name,
    };

    const { persisted } = saveLoudJourney({
      storyId: story.id,
      storyTitle: story.title,
      stage: 'loud',
      createdAt,
      character,
    });

    startLoudRun(character);

    if (!persisted) {
      showToast('O ponto de partida não pôde ser salvo permanentemente neste navegador.', {
        tone: 'error',
        duration: 6000,
      });
    }

    window.location.hash = '#/loud';
  });

  updatePreview();

  return {
    element,
    title: 'Criação de personagem · Rumo à LOUD',
    cleanup() {},
  };
}
