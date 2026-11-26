import { escapeHtml } from '../../utils/dom.js';
import { icon } from './icons.js';

let stack = null;

function ensureStack() {
  if (stack) return stack;
  stack = document.createElement('div');
  stack.className = 'toast-stack';
  stack.setAttribute('role', 'status');
  stack.setAttribute('aria-live', 'polite');
  document.getElementById('overlay-root')?.append(stack);
  return stack;
}

export function showToast(message, { tone = 'info', duration = 4200 } = {}) {
  const root = ensureStack();
  const toast = document.createElement('div');
  const iconName = tone === 'success' ? 'check' : tone === 'error' ? 'close' : 'spark';
  toast.className = `toast toast--${tone}`;
  toast.innerHTML = `${icon(iconName)}<span>${escapeHtml(message)}</span>`;
  root.append(toast);

  requestAnimationFrame(() => toast.classList.add('is-visible'));

  const timer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
    window.setTimeout(() => toast.remove(), 320);
  }, duration);

  toast.addEventListener('click', () => {
    window.clearTimeout(timer);
    toast.classList.remove('is-visible');
    window.setTimeout(() => toast.remove(), 320);
  });
}
