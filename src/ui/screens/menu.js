import { getJourney } from '../../store/journey-store.js';
import { getRun } from '../../store/run-store.js';
import { getLoudJourney } from '../../store/loud-journey.js';
import { getLoudRun } from '../../store/loud-store.js';
import { getLoudDayByNumber } from '../../data/stories/rumo-a-loud/days/index.js';
import { sceneBlock } from '../art/scene.js';
import { icon } from '../components/icons.js';
import { topbar } from '../components/layout.js';
import { openModal } from '../components/modal.js';
import { escapeHtml } from '../../utils/dom.js';

function menuItem({ index, href, action, title, description, iconName, muted = false }) {
  const tag = href ? 'a' : 'button';
  const attrs = href
    ? `href="${href}"`
    : `type="button" data-action="${action}"`;
  return `
    <${tag} class="menu-item ${muted ? 'menu-item--muted' : ''}" ${attrs}>
      <span class="menu-item__index">${index}</span>
      <span class="menu-item__content">
        <span class="menu-item__title">${escapeHtml(title)}</span>
        <span class="menu-item__description">${escapeHtml(description)}</span>
      </span>
      <span class="menu-item__icon">${icon(iconName)}</span>
    </${tag}>`;
}

function describeProgress(run) {
  if (!run) return 'Capítulo I · pronto para começar';
  if (run.endingComplete) return 'Final concluído';
  if (run.endingId) return 'Final em andamento';
  const number = Number(String(run.chapterId ?? '').split('-').pop()) || 1;
  const roman = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'][number] ?? number;
  return run.chapterComplete ? `Fim do Capítulo ${roman}` : `Capítulo ${roman} em andamento`;
}

function describeLoudProgress(run) {
  if (!run) return 'Dia 01 · pronto para começar';
  if (run.finished) return 'Fim da versão atual';
  const number = Number(run.day) || 1;
  const day = getLoudDayByNumber(number);
  const title = day?.title ?? 'em andamento';
  return `Dia ${String(number).padStart(2, '0')} · ${title}`;
}

function activeJourney() {
  const journey = getJourney();
  const run = journey ? getRun(journey.storyId) : null;
  const loudJourney = getLoudJourney();
  const loudRun = loudJourney ? getLoudRun() : null;

  const candidates = [];
  if (journey) {
    candidates.push({
      kind: 'base',
      journey,
      run,
      updatedAt: run?.updatedAt ?? journey.updatedAt ?? '',
    });
  }
  if (loudJourney) {
    candidates.push({
      kind: 'loud',
      journey: loudJourney,
      run: loudRun,
      updatedAt: loudRun?.updatedAt ?? loudJourney.updatedAt ?? '',
    });
  }

  candidates.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  return candidates[0] ?? null;
}

function resumeHref(active) {
  return active?.kind === 'loud' ? '#/loud' : '#/journey';
}

function progressLabel(active) {
  return active?.kind === 'loud'
    ? describeLoudProgress(active.run)
    : describeProgress(active?.run);
}


export async function menuScreen() {
  const active = activeJourney();
  const hasSave = Boolean(active);
  const continueDescription = hasSave
    ? `${active.journey.character.name} · ${progressLabel(active)}`
    : 'Nenhuma jornada salva';

  const element = document.createElement('main');
  element.className = 'screen screen--menu';
  element.dataset.screen = 'menu';

  const aside = hasSave
    ? `
      <div class="resume-panel">
        <p class="eyebrow">Em andamento</p>
        <p class="resume-panel__story">${escapeHtml(active.journey.storyTitle)}</p>
        <p class="resume-panel__name">${escapeHtml(active.journey.character.name)}, ${active.journey.character.age} anos</p>
        <p class="resume-panel__stage">${escapeHtml(progressLabel(active))}</p>
        <a class="text-link" href="${resumeHref(active)}">Retomar jornada ${icon('arrowRight')}</a>
      </div>`
    : `
      <div class="resume-panel resume-panel--empty">
        <p class="eyebrow">Antes de começar</p>
        <p class="resume-panel__quote">“Nenhuma história começa no primeiro capítulo. Ela começa quando você decide vivê-la.”</p>
        <a class="text-link" href="#/stories">Descobrir histórias ${icon('arrowRight')}</a>
      </div>`;

  element.innerHTML = `
    ${sceneBlock({
      kind: 'tunnel',
      idPrefix: 'menu',
      seed: 21,
      veil: 'left',
      className: 'scene--menu',
    })}

    <div class="menu__shell">
      ${topbar({ backHref: '#/', backLabel: 'Tela inicial', meta: 'Menu principal' })}

      <div class="menu__layout">
        <section class="menu__main" aria-labelledby="menu-title">
          <p class="eyebrow reveal" style="--delay:60ms">
            <span class="eyebrow__line"></span>
            Sua história começa aqui
          </p>
          <h1 class="menu__title reveal" style="--delay:140ms" id="menu-title" tabindex="-1" data-autofocus>
            Quem você<br /><em>será?</em>
          </h1>
          <p class="menu__lead reveal" style="--delay:220ms">
            Escolha um mundo, construa uma identidade e descubra até onde suas decisões podem levar você.
          </p>

          <nav class="menu__nav" aria-label="Menu principal">
            ${menuItem({
              index: '01',
              href: '#/stories',
              title: 'Nova jornada',
              description: 'Encontre a história que vai viver',
              iconName: 'plus',
            })}
            ${menuItem({
              index: '02',
              action: 'continue',
              title: 'Continuar',
              description: continueDescription,
              iconName: 'bookmark',
              muted: !hasSave,
            })}
            ${menuItem({
              index: '03',
              href: '#/stories',
              title: 'Histórias',
              description: 'Explore o catálogo de jornadas',
              iconName: 'stories',
            })}
            ${menuItem({
              index: '04',
              href: '#/settings',
              title: 'Configurações',
              description: 'Ajuste a experiência ao seu ritmo',
              iconName: 'settings',
            })}
          </nav>
        </section>

        <aside class="menu__aside reveal" style="--delay:360ms" aria-label="Estado da jornada">
          ${aside}
          <div class="menu__aside-foot">
            <span class="menu__aside-line"></span>
            <p>LIFE: YOUR STORY</p>
          </div>
        </aside>
      </div>
    </div>
  `;

  element.querySelector('[data-action="continue"]').addEventListener('click', () => {
    const current = activeJourney();
    if (!current) {
      openModal({
        title: 'Nenhuma jornada encontrada',
        eyebrow: 'Continuar',
        body: '<p>Você ainda não preparou um personagem. Comece uma nova jornada para que seu progresso apareça aqui.</p>',
        actions: [
          {
            label: 'Explorar histórias',
            variant: 'primary',
            icon: 'stories',
            onClick: () => {
              window.location.hash = '#/stories';
            },
          },
          { label: 'Agora não', variant: 'ghost' },
        ],
      });
      return;
    }
    window.location.hash = resumeHref(current);
  });

  return {
    element,
    title: 'Menu principal',
    cleanup() {},
  };
}
