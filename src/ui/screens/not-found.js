import { escapeHtml } from '../../utils/dom.js';
import { icon } from '../components/icons.js';
import { topbar } from '../components/layout.js';

export async function notFoundScreen({ path = '' } = {}) {
  const element = document.createElement('main');
  element.className = 'screen screen--not-found';
  element.dataset.screen = 'not-found';

  element.innerHTML = `
    <div class="page-shell">
      ${topbar({ backHref: '#/menu', backLabel: 'Menu', meta: 'Página não encontrada' })}
      <div class="not-found">
        <p class="eyebrow"><span class="eyebrow__line"></span> Caminho interrompido</p>
        <p class="not-found__code" aria-hidden="true">404</p>
        <h1 tabindex="-1" data-autofocus>Esta página ainda não foi escrita.</h1>
        <p class="not-found__lead">
          O endereço <code>${escapeHtml(path || '/')}</code> não faz parte desta jornada. Volte ao menu ou explore o catálogo.
        </p>
        <div class="not-found__actions">
          <a class="btn btn--primary" href="#/menu">Voltar ao menu ${icon('arrowRight')}</a>
          <a class="btn btn--quiet" href="#/stories">Ver histórias</a>
        </div>
      </div>
    </div>
  `;

  return {
    element,
    title: 'Página não encontrada',
    cleanup() {},
  };
}
