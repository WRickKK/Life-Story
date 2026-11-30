import { listStories } from '../../services/story-service.js';
import { escapeHtml } from '../../utils/dom.js';
import { sceneBlock } from '../art/scene.js';
import { loudSceneBlock } from '../art/loud-scene.js';
import { icon } from '../components/icons.js';
import { statusBadge, topbar } from '../components/layout.js';

function storyCard(story, index) {
  const available = story.availability === 'available';
  const href = available ? `#/story/${story.id}` : null;
  const coverTag = href ? 'a' : 'div';
  const coverAttrs = href
    ? `href="${href}" aria-label="Explorar ${escapeHtml(story.title)}"`
    : 'aria-hidden="true"';
  const isLoud = story.id === 'rumo-a-loud';
  const cover = isLoud
    ? loudSceneBlock({
        kind: story.cover.scene ?? 'loud',
        idPrefix: `cover-${story.id}`,
        variant: story.cover.variant ?? 'day',
        seed: story.cover.seed ?? 7,
        accent: story.cover.accent,
        veil: 'bottom',
        className: 'loud-scene--card',
      })
    : sceneBlock({
        kind: story.cover.scene ?? 'stadium',
        idPrefix: `cover-${story.id}`,
        variant: story.cover.variant ?? 'night',
        seed: story.cover.seed ?? 7,
        accent: story.cover.accent,
        veil: 'bottom',
      });

  return `
    <article class="story-card ${available ? '' : 'story-card--locked'} reveal" style="--delay:${120 + index * 80}ms">
      <${coverTag} class="story-card__cover ${isLoud ? 'story-card__cover--loud' : ''}" ${coverAttrs}>
        ${cover}
        <div class="story-card__cover-top">
          ${statusBadge(story)}
          <span class="story-card__index">Jornada ${String(index + 1).padStart(2, '0')}</span>
        </div>
        <div class="story-card__cover-bottom">
          <span class="story-card__category">${escapeHtml(story.category)}</span>
          <span class="story-card__cover-cue">${available ? 'Explorar história' : 'Em preparação'} ${icon('arrowRight')}</span>
        </div>
      </${coverTag}>

      <div class="story-card__body">
        <p class="eyebrow">${escapeHtml(story.category)}</p>
        <h2>
          ${
            href
              ? `<a href="${href}">${escapeHtml(story.title)}</a>`
              : escapeHtml(story.title)
          }
        </h2>
        <p class="story-card__tagline">${escapeHtml(story.tagline ?? '')}</p>
        <p class="story-card__description">${escapeHtml(story.description)}</p>

        <div class="story-card__meta">
          <div class="story-card__meta-item">
            <span class="story-card__meta-label">${icon('target')} Objetivo</span>
            <span class="story-card__meta-value">${escapeHtml(story.objective)}</span>
          </div>
          <div class="story-card__meta-item">
            <span class="story-card__meta-label">${icon('clock')} Duração do desafio</span>
            <span class="story-card__meta-value">${escapeHtml(story.duration)}</span>
          </div>
        </div>

        <div class="story-card__actions">
          ${
            available
              ? `<a class="btn btn--primary" href="${href}">Explorar história ${icon('arrowRight')}</a>`
              : `<span class="btn btn--disabled">${icon('lock')} Em breve</span>`
          }
          <span class="story-card__note">${available ? 'Personagem em 3 etapas' : 'Ainda em produção'}</span>
        </div>
      </div>
    </article>`;
}

export async function libraryScreen() {
  const stories = await listStories();
  const availableCount = stories.filter((story) => story.availability === 'available').length;

  const element = document.createElement('main');
  element.className = 'screen screen--library';
  element.dataset.screen = 'library';

  element.innerHTML = `
    <div class="page-shell">
      ${topbar({ backHref: '#/menu', backLabel: 'Menu', meta: 'Catálogo de histórias' })}

      <header class="page-head reveal">
        <div class="page-head__main">
          <p class="eyebrow"><span class="eyebrow__line"></span> Catálogo</p>
          <h1 tabindex="-1" data-autofocus>Histórias</h1>
          <p class="page-head__lead">
            Cada jornada tem seu próprio mundo, seus personagens e o peso de suas consequências. Escolha por onde começar.
          </p>
        </div>
        <div class="page-head__count" aria-label="${availableCount} histórias disponíveis">
          <span class="page-head__count-number">${String(availableCount).padStart(2, '0')}</span>
          <span class="page-head__count-label">${availableCount === 1 ? 'disponível' : 'disponíveis'}</span>
        </div>
      </header>

      ${
        stories.length
          ? `<section class="catalog ${stories.length === 1 ? 'catalog--single' : ''}" aria-label="Histórias disponíveis">
              ${stories.map(storyCard).join('')}
             </section>`
          : `<div class="state-panel">
              <span class="state-panel__icon">${icon('stories')}</span>
              <h2>Nenhuma história no catálogo</h2>
              <p>Novas jornadas serão adicionadas em breve.</p>
              <a class="btn btn--ghost" href="#/menu">Voltar ao menu</a>
            </div>`
      }

      <footer class="catalog-footer reveal" style="--delay:260ms">
        <span class="catalog-footer__icon">${icon('spark')}</span>
        <p>O catálogo cresce com o tempo. Novas histórias ocuparão este espaço sem apagar as que já existem.</p>
        <span class="catalog-footer__line"></span>
      </footer>
    </div>
  `;

  return {
    element,
    title: 'Histórias',
    cleanup() {},
  };
}
