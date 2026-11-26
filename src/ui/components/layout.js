import { escapeHtml } from '../../utils/dom.js';
import { icon } from './icons.js';

export function brandMarkup({ href = '#/menu', compact = false } = {}) {
  const tag = href ? 'a' : 'span';
  const attrs = href ? `href="${href}" aria-label="LIFE: YOUR STORY — ir para o menu principal"` : '';
  return `
    <${tag} class="brand ${compact ? 'brand--compact' : ''}" ${attrs}>
      <span class="brand__mark" aria-hidden="true"><span>L</span></span>
      <span class="brand__word">LIFE<span class="brand__colon">:</span> YOUR STORY</span>
    </${tag}>`;
}

export function topbar({
  backHref = '#/menu',
  backLabel = 'Voltar',
  meta = '',
  brandHref = '#/menu',
} = {}) {
  return `
    <header class="topbar">
      <div class="topbar__side topbar__side--start">
        ${
          backHref
            ? `<a class="topbar__back" href="${backHref}" aria-label="${escapeHtml(backLabel)}">${icon('arrowLeft')}<span>${escapeHtml(backLabel)}</span></a>`
            : ''
        }
      </div>
      <div class="topbar__brand">${brandMarkup({ href: brandHref, compact: true })}</div>
      <div class="topbar__side topbar__side--end">
        ${meta ? `<span class="topbar__meta">${escapeHtml(meta)}</span>` : ''}
      </div>
    </header>`;
}

export function statusBadge(story) {
  const labels = {
    available: 'Disponível',
    'coming-soon': 'Em breve',
    locked: 'Bloqueada',
  };
  return `<span class="status status--${story.availability}"><span class="status__dot"></span>${labels[story.availability] ?? 'Indisponível'}</span>`;
}

export function errorPanel({
  title = 'Algo interrompeu o caminho',
  message = 'Não foi possível carregar esta parte da história.',
  actionLabel = 'Tentar novamente',
  actionId = 'retry',
} = {}) {
  return `
    <div class="state-panel state-panel--error" role="alert">
      <span class="state-panel__icon">${icon('spark')}</span>
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(message)}</p>
      <button class="btn btn--ghost" type="button" data-action="${actionId}">${icon('refresh')} ${escapeHtml(actionLabel)}</button>
    </div>`;
}

export function emptyPanel({ title, message, actionHref, actionLabel }) {
  return `
    <div class="state-panel">
      <span class="state-panel__icon">${icon('bookmark')}</span>
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(message)}</p>
      ${actionHref ? `<a class="btn btn--ghost" href="${actionHref}">${escapeHtml(actionLabel)}</a>` : ''}
    </div>`;
}

export function metaRow(items) {
  return `<div class="meta-row">${items
    .map(
      (item) => `
      <div class="meta-row__item">
        <span class="meta-row__label">${escapeHtml(item.label)}</span>
        <span class="meta-row__value">${escapeHtml(item.value)}</span>
      </div>`,
    )
    .join('')}</div>`;
}
