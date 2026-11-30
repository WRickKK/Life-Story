import { getStory } from '../../services/story-service.js';
import { getJourney } from '../../store/journey-store.js';
import { getLoudJourney } from '../../store/loud-journey.js';
import { escapeHtml } from '../../utils/dom.js';
import { sceneBlock } from '../art/scene.js';
import { loudSceneBlock } from '../art/loud-scene.js';
import { icon } from '../components/icons.js';
import { statusBadge, topbar } from '../components/layout.js';

function storyMissing() {
  const element = document.createElement('main');
  element.className = 'screen screen--centered';
  element.dataset.screen = 'story';
  element.innerHTML = `
    <div class="state-panel state-panel--wide">
      <span class="state-panel__icon">${icon('stories')}</span>
      <h2>História não encontrada</h2>
      <p>Esta jornada não existe no catálogo ou ainda não está disponível.</p>
      <a class="btn btn--primary" href="#/stories">Voltar ao catálogo</a>
    </div>`;
  return { element, title: 'História não encontrada', cleanup() {} };
}

export async function storyDetailScreen({ params }) {
  const story = await getStory(params.id);
  if (!story) return storyMissing();

  const available = story.availability === 'available';
  const isLoud = story.id === 'rumo-a-loud';
  const hasJourney = isLoud
    ? getLoudJourney()?.storyId === story.id
    : getJourney()?.storyId === story.id;
  const journeyHref = isLoud ? '#/loud' : '#/journey';
  const paragraphMarkup = story.intro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('');
  const ageLabel = story.ageRange ? `${story.ageRange.min} a ${story.ageRange.max} anos` : '—';
  const heroScene = isLoud
    ? loudSceneBlock({
        kind: story.cover.scene ?? 'loud',
        idPrefix: `hero-${story.id}`,
        variant: story.cover.variant ?? 'day',
        seed: story.cover.seed ?? 7,
        accent: story.cover.accent,
        veil: 'bottom',
        className: 'loud-scene--story-hero',
      })
    : sceneBlock({
        kind: story.cover.scene ?? 'stadium',
        idPrefix: `hero-${story.id}`,
        variant: story.cover.variant ?? 'night',
        seed: story.cover.seed ?? 7,
        accent: story.cover.accent,
        veil: 'bottom',
        className: 'scene--story-hero',
      });

  const element = document.createElement('main');
  element.className = 'screen screen--story';
  element.dataset.screen = 'story';

  element.innerHTML = `
    <section class="story-hero" aria-labelledby="story-title">
      ${heroScene}

      <div class="page-shell story-hero__shell">
        ${topbar({ backHref: '#/stories', backLabel: 'Histórias', meta: story.category })}

        <div class="story-hero__content reveal">
          <div class="story-hero__badges">
            ${statusBadge(story)}
            <span class="story-hero__category">${escapeHtml(story.category)}</span>
          </div>
          <h1 id="story-title" tabindex="-1" data-autofocus>${escapeHtml(story.title)}</h1>
          <p class="story-hero__tagline">${escapeHtml(story.tagline ?? '')}</p>
          <p class="story-hero__description">${escapeHtml(story.description)}</p>

          <div class="story-hero__meta">
            <div class="story-hero__meta-item">
              <span>${icon('clock')} Duração</span>
              <strong>${escapeHtml(story.duration)}</strong>
            </div>
            <div class="story-hero__meta-item">
              <span>${icon('user')} Idade do personagem</span>
              <strong>${escapeHtml(ageLabel)}</strong>
            </div>
            <div class="story-hero__meta-item">
              <span>${icon('stories')} Estrutura</span>
              <strong>${story.journey?.chapters ?? 1} ${escapeHtml(story.journey?.unitLabel ?? 'capítulos')}</strong>
            </div>
          </div>

          <div class="story-hero__actions">
            ${
              available
                ? hasJourney
                  ? `<a class="btn btn--primary btn--large" href="${journeyHref}">Continuar jornada ${icon('arrowRight')}</a>
                     <a class="btn btn--quiet" href="#/create/${story.id}">Recomeçar do início</a>`
                  : `<a class="btn btn--primary btn--large" href="#/create/${story.id}">Começar jornada ${icon('arrowRight')}</a>
                     <a class="btn btn--quiet" href="#/stories">Voltar ao catálogo</a>`
                : `<span class="btn btn--disabled btn--large">${icon('lock')} ${escapeHtml(story.availabilityLabel ?? 'Em breve')}</span>`
            }
          </div>
        </div>
      </div>
    </section>

    <section class="story-content page-shell">
      <div class="story-content__main reveal">
        <p class="eyebrow">A história</p>
        <div class="story-prose">${paragraphMarkup}</div>

        <blockquote class="story-quote">
          <span class="story-quote__mark">“</span>
          <p>${escapeHtml(story.journey?.opening ?? '')}</p>
        </blockquote>

        <div class="story-context">
          <p class="eyebrow">Contexto do personagem</p>
          <p>${escapeHtml(story.context ?? story.characterBrief ?? '')}</p>
        </div>
      </div>

      <aside class="story-aside reveal" style="--delay:160ms" aria-label="Detalhes da jornada">
        <div class="story-aside__block">
          <p class="eyebrow">Objetivo principal</p>
          <p class="story-aside__objective">${escapeHtml(story.objective)}</p>
        </div>

        <div class="story-aside__block">
          <p class="eyebrow">O que espera por você</p>
          <dl class="detail-list">
            <div><dt>Duração do desafio</dt><dd>${escapeHtml(story.duration)}</dd></div>
            <div><dt>Cenário</dt><dd>${escapeHtml(story.journey?.setting ?? 'A definir')}</dd></div>
            <div><dt>Tom da jornada</dt><dd>${escapeHtml(story.journey?.tone ?? 'A definir')}</dd></div>
            <div><dt>Disponibilidade</dt><dd>${escapeHtml(story.availabilityLabel ?? 'Indisponível')}</dd></div>
          </dl>
        </div>

        <div class="story-aside__block story-aside__block--quote">
          <p>${escapeHtml(story.journey?.promise ?? '')}</p>
        </div>

        ${
          available
            ? hasJourney
              ? `<a class="btn btn--primary btn--wide" href="${journeyHref}">Continuar jornada ${icon('arrowRight')}</a>
                 <p class="story-aside__footnote">Sua jornada está salva neste dispositivo.</p>`
              : `<a class="btn btn--primary btn--wide" href="#/create/${story.id}">Preparar personagem ${icon('arrowRight')}</a>
                 <p class="story-aside__footnote">Nenhum caminho é definitivo até você escolher.</p>`
            : `<span class="btn btn--disabled btn--wide">${icon('lock')} Em preparação</span>`
        }
      </aside>
    </section>
  `;

  return {
    element,
    title: story.title,
    cleanup() {},
  };
}
