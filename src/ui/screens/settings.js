import {
  getSettings,
  resetSettings,
  textSpeedMs,
  updateSettings,
} from '../../store/settings-store.js';
import { clearJourney, getJourney } from '../../store/journey-store.js';
import { escapeHtml } from '../../utils/dom.js';
import { icon } from '../components/icons.js';
import { topbar } from '../components/layout.js';
import { openModal } from '../components/modal.js';
import { showToast } from '../components/toast.js';
import { mountTypewriter } from '../components/typewriter.js';

const previewText = 'Toda escolha deixa uma marca. Algumas, para sempre.';

const speedOptions = [
  { value: 'slow', label: 'Lenta' },
  { value: 'normal', label: 'Normal' },
  { value: 'fast', label: 'Rápida' },
  { value: 'instant', label: 'Instantânea' },
];

export async function settingsScreen() {
  const initial = getSettings();
  const journey = getJourney();
  let previewTypewriter = null;

  const element = document.createElement('main');
  element.className = 'screen screen--settings';
  element.dataset.screen = 'settings';

  element.innerHTML = `
    <div class="page-shell">
      ${topbar({ backHref: '#/menu', backLabel: 'Menu', meta: 'Configurações' })}

      <div class="settings-layout">
        <aside class="settings-intro reveal">
          <p class="eyebrow"><span class="eyebrow__line"></span> Sua experiência</p>
          <h1 tabindex="-1" data-autofocus>Configurações</h1>
          <p class="settings-intro__lead">
            Ajuste o ritmo da narrativa e a atmosfera da interface. Tudo é salvo automaticamente neste dispositivo.
          </p>

          <div class="settings-preview" aria-label="Prévia da velocidade do texto">
            <div class="settings-preview__top">
              <span class="settings-preview__dot"></span>
              <span class="settings-preview__label">Prévia do texto</span>
            </div>
            <div class="settings-preview__body" data-settings-preview></div>
            <button class="settings-preview__replay" type="button" data-replay-preview>
              ${icon('refresh')} Reproduzir novamente
            </button>
          </div>

          <p class="settings-intro__foot">
            <span class="settings-intro__line"></span>
            Nenhuma configuração altera o conteúdo da história.
          </p>
        </aside>

        <div class="settings-panel reveal" style="--delay:120ms">
          <section class="settings-group" aria-labelledby="text-heading">
            <div class="settings-group__head">
              <span class="settings-group__index">01</span>
              <h2 id="text-heading">Leitura</h2>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Velocidade do texto</h3>
                <p>Define o ritmo da revelação das passagens narrativas.</p>
              </div>
              <div class="segmented" role="radiogroup" aria-label="Velocidade do texto">
                ${speedOptions
                  .map(
                    (option) => `
                    <label class="segmented__option">
                      <input type="radio" name="textSpeed" value="${option.value}" ${
                        initial.textSpeed === option.value ? 'checked' : ''
                      } />
                      <span>${option.label}</span>
                    </label>`,
                  )
                  .join('')}
              </div>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Reduzir movimento</h3>
                <p>Diminui transições, animações e efeitos de entrada.</p>
              </div>
              <button
                class="switch"
                type="button"
                role="switch"
                aria-checked="${initial.reducedMotion}"
                aria-label="Reduzir movimento"
                data-toggle="reducedMotion"
              >
                <span class="switch__track"><span class="switch__thumb"></span></span>
                <span class="switch__state" data-switch-label="reducedMotion">${
                  initial.reducedMotion ? 'Ativado' : 'Desativado'
                }</span>
              </button>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Efeitos de atmosfera</h3>
                <p>Exibe grão de filme e vinheta sobre os cenários.</p>
              </div>
              <button
                class="switch"
                type="button"
                role="switch"
                aria-checked="${initial.atmosphere}"
                aria-label="Efeitos de atmosfera"
                data-toggle="atmosphere"
              >
                <span class="switch__track"><span class="switch__thumb"></span></span>
                <span class="switch__state" data-switch-label="atmosphere">${
                  initial.atmosphere ? 'Ativado' : 'Desativado'
                }</span>
              </button>
            </div>
          </section>

          <section class="settings-group" aria-labelledby="data-heading">
            <div class="settings-group__head">
              <span class="settings-group__index">02</span>
              <h2 id="data-heading">Dados e jornada</h2>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Jornada salva</h3>
                <p data-journey-status>${
                  journey
                    ? `${escapeHtml(journey.character.name)} · ${escapeHtml(journey.storyTitle)}`
                    : 'Nenhuma jornada preparada neste navegador.'
                }</p>
              </div>
              <div class="setting-row__action" data-journey-action>
                ${
                  journey
                    ? `<button class="btn btn--danger btn--small" type="button" data-clear-journey>${icon('trash')} Apagar jornada</button>`
                    : `<span class="settings-empty">Nenhum dado</span>`
                }
              </div>
            </div>

            <div class="setting-row">
              <div class="setting-row__info">
                <h3>Preferências</h3>
                <p>Retorna velocidade, movimento e atmosfera aos valores originais.</p>
              </div>
              <button class="btn btn--ghost btn--small" type="button" data-reset-settings>
                ${icon('refresh')} Restaurar padrões
              </button>
            </div>
          </section>

          <p class="settings-saved" data-saved-note>
            ${icon('check')} Alterações salvas automaticamente
          </p>
        </div>
      </div>
    </div>
  `;

  const previewHost = element.querySelector('[data-settings-preview]');
  const replayButton = element.querySelector('[data-replay-preview]');
  const journeyStatus = element.querySelector('[data-journey-status]');
  const journeyAction = element.querySelector('[data-journey-action]');

  function settingsNow() {
    return getSettings();
  }

  function updatePreview({ replay = true } = {}) {
    const settings = settingsNow();
    previewTypewriter?.stop();
    previewHost.innerHTML = '<span class="typewriter__text"></span><span class="typewriter__caret" aria-hidden="true"></span>';
    const speed = settings.reducedMotion ? 0 : textSpeedMs(settings.textSpeed);
    previewTypewriter = mountTypewriter(previewHost, previewText, { speedMs: speed });
    if (replay) previewTypewriter.restart();
  }

  function syncSwitch(name) {
    const settings = settingsNow();
    const button = element.querySelector(`[data-toggle="${name}"]`);
    const label = element.querySelector(`[data-switch-label="${name}"]`);
    if (!button) return;
    button.setAttribute('aria-checked', String(settings[name]));
    if (label) label.textContent = settings[name] ? 'Ativado' : 'Desativado';
  }

  element.querySelectorAll('input[name="textSpeed"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      updateSettings({ textSpeed: input.value });
      updatePreview();
    });
  });

  element.querySelectorAll('[data-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.dataset.toggle;
      const current = settingsNow();
      updateSettings({ [name]: !current[name] });
      syncSwitch(name);
      if (name === 'reducedMotion') updatePreview();
    });
  });

  replayButton.addEventListener('click', () => {
    updatePreview();
  });

  element.querySelector('[data-reset-settings]').addEventListener('click', () => {
    resetSettings();
    const settings = settingsNow();
    element.querySelectorAll('input[name="textSpeed"]').forEach((input) => {
      input.checked = input.value === settings.textSpeed;
    });
    syncSwitch('reducedMotion');
    syncSwitch('atmosphere');
    updatePreview();
    showToast('Configurações restauradas.', { tone: 'success' });
  });

  function bindClearJourney() {
    element.querySelector('[data-clear-journey]')?.addEventListener('click', () => {
      const current = getJourney();
      if (!current) return;
      openModal({
        title: 'Apagar jornada?',
        eyebrow: 'Dados salvos',
        tone: 'danger',
        body: `<p>O personagem <strong>${escapeHtml(current.character.name)}</strong> e o ponto de partida de <strong>${escapeHtml(current.storyTitle)}</strong> serão removidos deste dispositivo.</p><p class="modal__warning">Esta ação não pode ser desfeita.</p>`,
        actions: [
          {
            label: 'Apagar jornada',
            variant: 'danger',
            icon: 'trash',
            onClick: () => {
              clearJourney();
              journeyStatus.textContent = 'Nenhuma jornada preparada neste navegador.';
              journeyAction.innerHTML = '<span class="settings-empty">Nenhum dado</span>';
              showToast('Jornada apagada.', { tone: 'success' });
            },
          },
          { label: 'Manter jornada', variant: 'ghost' },
        ],
      });
    });
  }

  bindClearJourney();
  updatePreview({ replay: false });

  return {
    element,
    title: 'Configurações',
    cleanup() {
      previewTypewriter?.stop();
    },
  };
}
