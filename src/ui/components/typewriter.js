export function mountTypewriter(element, text, { speedMs = 32, onDone } = {}) {
  if (!element) return { stop() {}, restart() {} };

  const characters = Array.from(text);
  let index = 0;
  let timer = null;
  let finished = false;

  element.classList.add('typewriter');
  element.innerHTML = '<span class="typewriter__text"></span><span class="typewriter__caret" aria-hidden="true"></span>';
  const textNode = element.querySelector('.typewriter__text');

  function complete() {
    window.clearTimeout(timer);
    timer = null;
    textNode.textContent = text;
    finished = true;
    element.classList.add('is-complete');
    onDone?.();
  }

  function tick() {
    if (finished) return;
    if (index >= characters.length) {
      complete();
      return;
    }
    textNode.textContent += characters[index];
    const char = characters[index];
    index += 1;
    const pause = '.!?'.includes(char) ? speedMs * 6 : ',;:'.includes(char) ? speedMs * 3 : speedMs;
    timer = window.setTimeout(tick, pause);
  }

  function restart() {
    window.clearTimeout(timer);
    timer = null;
    index = 0;
    finished = false;
    element.classList.remove('is-complete');
    textNode.textContent = '';
    if (!speedMs) {
      complete();
      return;
    }
    timer = window.setTimeout(tick, 240);
  }

  restart();

  return {
    stop() {
      window.clearTimeout(timer);
      timer = null;
      finished = true;
    },
    restart,
    complete,
  };
}
