import { wait, setDocumentTitle } from '../utils/dom.js';
import { icon } from '../ui/components/icons.js';
import { topbar } from '../ui/components/layout.js';
import { splashScreen } from '../ui/screens/splash.js';
import { menuScreen } from '../ui/screens/menu.js';
import { libraryScreen } from '../ui/screens/library.js';
import { storyDetailScreen } from '../ui/screens/story-detail.js';
import { createCharacterScreen } from '../ui/screens/create-character.js';
import { journeyScreen } from '../ui/screens/journey.js';
import { loudScreen } from '../ui/screens/loud.js';
import { settingsScreen } from '../ui/screens/settings.js';
import { notFoundScreen } from '../ui/screens/not-found.js';

const routeDefinitions = [
  { pattern: '/', screen: splashScreen },
  { pattern: '/menu', screen: menuScreen },
  { pattern: '/stories', screen: libraryScreen },
  { pattern: '/story/:id', screen: storyDetailScreen },
  { pattern: '/create/:id', screen: createCharacterScreen },
  { pattern: '/journey', screen: journeyScreen },
  { pattern: '/loud', screen: loudScreen },
  { pattern: '/settings', screen: settingsScreen },
];

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return '/';
  const clean = raw.split('?')[0];
  return clean.startsWith('/') ? clean : `/${clean}`;
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function matchRoute(path) {
  const segments = path.split('/').filter(Boolean);
  for (const definition of routeDefinitions) {
    const patternSegments = definition.pattern.split('/').filter(Boolean);
    if (patternSegments.length !== segments.length) continue;

    const params = {};
    let matched = true;
    for (let index = 0; index < patternSegments.length; index += 1) {
      const pattern = patternSegments[index];
      const segment = segments[index];
      if (pattern.startsWith(':')) {
        params[pattern.slice(1)] = safeDecode(segment);
      } else if (pattern !== segment) {
        matched = false;
        break;
      }
    }
    if (matched) return { screen: definition.screen, params };
  }
  return null;
}

function buildErrorScreen({ path, error, retry }) {
  console.error(`Falha ao renderizar ${path}:`, error);
  const element = document.createElement('main');
  element.className = 'screen screen--error';
  element.dataset.screen = 'error';
  element.innerHTML = `
    <div class="page-shell">
      ${topbar({ backHref: '#/menu', backLabel: 'Menu', meta: 'Erro de carregamento' })}
      <div class="state-panel state-panel--wide state-panel--error" role="alert">
        <span class="state-panel__icon">${icon('refresh')}</span>
        <p class="eyebrow">Algo saiu do caminho</p>
        <h1 tabindex="-1" data-autofocus>Não foi possível carregar esta tela.</h1>
        <p>O conteúdo encontrou um problema inesperado. Você pode tentar novamente ou voltar ao menu.</p>
        <div class="state-panel__actions">
          <button class="btn btn--primary" type="button" data-retry>${icon('refresh')} Tentar novamente</button>
          <a class="btn btn--quiet" href="#/menu">Voltar ao menu</a>
        </div>
      </div>
    </div>`;

  element.querySelector('[data-retry]').addEventListener('click', retry);
  return {
    element,
    title: 'Erro de carregamento',
    cleanup() {},
  };
}

export function createRouter({ root, onNavigate }) {
  let token = 0;
  let current = null;
  let firstRender = true;
  let started = false;

  const liveRegion = document.createElement('p');
  liveRegion.className = 'sr-only';
  liveRegion.id = 'route-live';
  liveRegion.setAttribute('aria-live', 'polite');
  document.body.append(liveRegion);

  const progress = document.createElement('div');
  progress.className = 'route-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);

  function announce(label) {
    liveRegion.textContent = '';
    window.setTimeout(() => {
      liveRegion.textContent = label;
    }, 80);
  }

  function focusHeading(element) {
    const target =
      element.querySelector('[data-autofocus]') ??
      element.querySelector('h1');
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  async function render() {
    const path = parseHash();
    const id = ++token;
    const matched = matchRoute(path);

    root.setAttribute('aria-busy', 'true');
    const progressTimer = window.setTimeout(() => {
      if (id === token) progress.classList.add('is-active');
    }, 160);

    try {
      const result = matched
        ? await matched.screen({ params: matched.params, path })
        : await notFoundScreen({ path });

      if (id !== token) return;
      window.clearTimeout(progressTimer);
      progress.classList.remove('is-active');

      const reduced = document.documentElement.dataset.motion === 'reduced';
      const oldElement = root.firstElementChild;
      const shouldAnimate = Boolean(oldElement) && !firstRender && !reduced;

      if (shouldAnimate) {
        oldElement.classList.add('is-leaving');
        root.classList.add('is-transitioning');
        await wait(240);
        if (id !== token) return;
      }

      current?.cleanup?.();
      root.replaceChildren(result.element);
      root.classList.remove('is-transitioning');
      root.setAttribute('aria-busy', 'false');
      result.element.classList.add('screen--enter');

      setDocumentTitle(result.title);
      announce(result.title ?? 'Tela inicial');
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      current = result;

      if (!firstRender) {
        window.setTimeout(() => {
          if (id === token) focusHeading(result.element);
        }, reduced ? 0 : 90);
      } else {
        firstRender = false;
      }

      onNavigate?.(result, path);
    } catch (error) {
      if (id !== token) return;
      window.clearTimeout(progressTimer);
      progress.classList.remove('is-active');
      root.setAttribute('aria-busy', 'false');

      const retry = () => render();
      const errorScreen = buildErrorScreen({ path, error, retry });
      const oldElement = root.firstElementChild;
      const reduced = document.documentElement.dataset.motion === 'reduced';

      if (oldElement && !reduced) {
        oldElement.classList.add('is-leaving');
        await wait(240);
        if (id !== token) return;
      }

      current?.cleanup?.();
      root.replaceChildren(errorScreen.element);
      errorScreen.element.classList.add('screen--enter');
      setDocumentTitle(errorScreen.title);
      announce(errorScreen.title);
      current = errorScreen;
      focusHeading(errorScreen.element);
      onNavigate?.(errorScreen, path);
    }
  }

  function start() {
    if (started) return Promise.resolve();
    started = true;
    window.addEventListener('hashchange', () => {
      render();
    });
    return render();
  }

  function navigate(path, { replace = false } = {}) {
    const target = path.startsWith('#') ? path : `#${path}`;
    if (window.location.hash === target) {
      render();
      return;
    }
    if (replace) {
      window.history.replaceState(null, '', target);
      render();
    } else {
      window.location.hash = target;
    }
  }

  return {
    start,
    render,
    navigate,
    refresh: render,
    get currentPath() {
      return parseHash();
    },
  };
}
