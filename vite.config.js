import { defineConfig } from 'vite';

// GitHub Pages publica projetos em /<nome-do-repositorio>/.
// O workflow de deploy define VITE_BASE; localmente o build continua relativo
// e funciona tanto na raiz quanto em qualquer subpasta.
const base = process.env.VITE_BASE || './';

export default defineConfig({
  base,
  server: {
    host: true,
    port: 5173,
  },
  build: {
    target: 'es2022',
  },
});
