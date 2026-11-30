# LIFE: YOUR STORY

Jogo narrativo em JavaScript puro, construído com Vite.

## Requisitos

- Node.js `^20.19.0` ou `>=22.12.0` (conforme `package.json`).
- npm.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra `http://localhost:5173/`.

## Testes e build

```bash
npm test
npm run build
npm run preview
```

O build é gerado em `dist/`. **Não publique o código-fonte diretamente**: `index.html` da raiz usa imports que só o Vite resolve. A versão de produção é sempre o conteúdo de `dist/`.

## GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` instala dependências, roda os testes, gera `dist/` com `VITE_BASE=/<nome-do-repositorio>/` e publica o resultado em GitHub Pages.

No GitHub:

1. Envie este projeto para o repositório, na branch padrão (`main` ou `master`).
2. Em **Settings → Pages → Build and deployment**, selecione **Source: GitHub Actions**.
3. Abra **Actions**, execute o workflow **Deploy LIFE: YOUR STORY to GitHub Pages** (ou faça um push na branch padrão).
4. O site ficará disponível em `https://<usuario>.github.io/<nome-do-repositorio>/`.

O roteamento usa `#`, portanto links internos como `#/journey` funcionam em subpastas sem configuração adicional de fallback.
