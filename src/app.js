import { applySettings } from './store/settings-store.js';
import { createRouter } from './router/router.js';

export function createApp() {
  applySettings();

  const root = document.getElementById('app');
  const boot = document.getElementById('boot');

  if (!root) {
    throw new Error('Elemento #app não encontrado.');
  }

  const router = createRouter({
    root,
    onNavigate: () => {
      if (!boot || boot.classList.contains('is-hidden')) return;
      window.setTimeout(() => {
        boot.classList.add('is-hidden');
        document.body.classList.add('is-ready');
        window.setTimeout(() => boot.remove(), 760);
      }, 320);
    },
  });

  router.start();

  return router;
}
