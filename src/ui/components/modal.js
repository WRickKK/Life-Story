import { escapeHtml } from '../../utils/dom.js';
import { icon } from './icons.js';

let activeModal = null;
let modalCounter = 0;

function focusables(root) {
  return [
    ...root.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((element) => element.offsetParent !== null || element === document.activeElement);
}

export function openModal({
  title,
  eyebrow = '',
  body = '',
  actions = [],
  dismissible = true,
  onClose = null,
  tone = 'default',
} = {}) {
  activeModal?.close({ silent: true });

  const root = document.getElementById('overlay-root');
  const previousFocus = document.activeElement;
  const modalId = `modal-${++modalCounter}`;
  const titleId = `${modalId}-title`;
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.dataset.modalBackdrop = '';

  const actionsMarkup = actions
    .map(
      (action, index) => `
      <button
        class="btn ${action.variant === 'primary' ? 'btn--primary' : action.variant === 'danger' ? 'btn--danger' : 'btn--ghost'}"
        type="button"
        data-modal-action="${index}"
      >${action.icon ? icon(action.icon) : ''}${escapeHtml(action.label)}</button>`,
    )
    .join('');

  backdrop.innerHTML = `
    <div class="modal modal--${tone}" role="dialog" aria-modal="true" aria-labelledby="${titleId}" tabindex="-1">
      <button class="modal__close" type="button" data-modal-close aria-label="Fechar">${icon('close')}</button>
      ${eyebrow ? `<p class="eyebrow">${escapeHtml(eyebrow)}</p>` : ''}
      <h2 id="${titleId}">${escapeHtml(title)}</h2>
      <div class="modal__body">${body}</div>
      ${actionsMarkup ? `<div class="modal__actions">${actionsMarkup}</div>` : ''}
    </div>`;

  root.append(backdrop);
  document.body.classList.add('has-modal');

  const dialog = backdrop.querySelector('.modal');
  const closeButton = backdrop.querySelector('[data-modal-close]');
  let closed = false;

  function finish() {
    if (closed) return;
    closed = true;
    backdrop.classList.remove('is-visible');
    document.body.classList.remove('has-modal');
    window.removeEventListener('keydown', onKeyDown);
    window.setTimeout(() => {
      backdrop.remove();
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus({ preventScroll: true });
      }
    }, 200);
  }

  function close({ silent = false } = {}) {
    if (closed) return;
    if (activeModal?.element === backdrop) activeModal = null;
    finish();
    if (!silent) onClose?.();
  }

  function onKeyDown(event) {
    if (event.key === 'Escape' && dismissible) {
      event.preventDefault();
      close();
      return;
    }

    if (event.key !== 'Tab') return;
    const items = focusables(dialog);
    if (!items.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const first = items[0];
    const last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop && dismissible) close();
  });

  closeButton.addEventListener('click', () => close());
  closeButton.hidden = !dismissible;

  backdrop.querySelectorAll('[data-modal-action]').forEach((button) => {
    button.addEventListener('click', () => {
      const action = actions[Number(button.dataset.modalAction)];
      const shouldClose = action?.onClick?.() !== false;
      if (shouldClose) close();
    });
  });

  window.addEventListener('keydown', onKeyDown);
  activeModal = { element: backdrop, close };

  requestAnimationFrame(() => {
    backdrop.classList.add('is-visible');
    const primary = backdrop.querySelector('.btn--primary');
    (primary ?? closeButton ?? dialog).focus({ preventScroll: true });
  });

  return { close };
}

export function closeActiveModal() {
  activeModal?.close({ silent: true });
}
