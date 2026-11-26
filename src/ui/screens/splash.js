import { sceneBlock } from '../art/scene.js';
import { icon } from '../components/icons.js';

export async function splashScreen() {
  const element = document.createElement('main');
  element.className = 'screen screen--splash';
  element.dataset.screen = 'splash';

  element.innerHTML = `
    ${sceneBlock({
      kind: 'stadium',
      variant: 'splash',
      idPrefix: 'splash',
      seed: 12,
      veil: 'left',
      className: 'scene--splash',
    })}

    <div class="splash__content">
      <p class="eyebrow reveal" style="--delay:120ms">
        <span class="eyebrow__line"></span>
        Uma história interativa
      </p>

      <h1 class="splash__title reveal" style="--delay:260ms" tabindex="-1" data-autofocus>
        <span class="splash__title-main">LIFE</span><span class="splash__title-punct">:</span>
        <span class="splash__title-sub">YOUR STORY</span>
      </h1>

      <p class="splash__subtitle reveal" style="--delay:420ms">Every choice writes a story.</p>

      <div class="splash__actions reveal" style="--delay:580ms">
        <a class="btn btn--primary btn--large" href="#/menu">
          <span>Iniciar</span>
          ${icon('arrowRight')}
        </a>
        <p class="splash__note">Uma escolha por vez. Uma vida inteira.</p>
      </div>
    </div>

    <div class="splash__footer reveal" style="--delay:760ms">
      <div class="splash__footer-left">
        <span class="splash__footer-dot"></span>
        <span>Primeira jornada disponível</span>
      </div>
      <span class="splash__edition">Edição de abertura · v0.1</span>
    </div>
  `;

  return {
    element,
    title: null,
    cleanup() {},
  };
}
