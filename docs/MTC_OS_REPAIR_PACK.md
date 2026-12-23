# Zlecenie naprawcze MTC OS — 5 repozytoriów GitHub Pages

Dokument przygotowany na podstawie audytu wszystkich 9 aplikacji ekosystemu MicroTechCorpo.

## Status wszystkich 9 aplikacji

| Podmiot | URL | Status | Problem |
| --- | --- | --- | --- |
| Ghost Drive VIP | `https://mtcjodgn.github.io/Ghost-Drive/` | OK | Build poprawny, 6/6 grafik 200 OK |
| MK AI Sport | `https://mtcjodgn.github.io/Mka-ai-spor-v01/` | OK | Build poprawny, 3/3 grafiki 200 OK |
| DilloCrocoDillo | `https://dillocrocodillo.ai.studio` | OK | Build poprawny, wszystkie grafiki 200 OK |
| Rec Global Eco | `https://rec-global-eco-hub.ai.studio` | OK | Build poprawny, 7/7 grafik 200 OK |
| **Micro Med Therapeutics** | `https://mtcjodgn.github.io/Micro-Med-Therapeutics/` | **BIAŁA STRONA** | Serwuje surowy `/src/main.tsx` zamiast `dist/` |
| **MK Express** | `https://mtcjodgn.github.io/MK-Express/` | **BIAŁA STRONA** | Serwuje surowy `/src/main.tsx` zamiast `dist/` (tytuł: „Karto…”) |
| **MK AI Fit** | `https://mtcjodgn.github.io/mk-fit.ai.studio/` | **BIAŁA STRONA** | Serwuje surowy `/src/main.tsx` zamiast `dist/` (tytuł: „MTC KROPELKA…”) |
| **MTC OS Hub** | `https://mtcjodgn.github.io/Mtcos/` | **BŁĄD 404 GRAFIK** | 6 obrazków `/src/assets/images/...` zwraca 404 |
| **MTC Work** | `https://mtcjodgn.github.io/MTC-Work/` | **BŁĄD 404 GRAFIK** | `/assets/aistudio/Gemini_Generated_Image_3_0d702e8c.jpeg` zwraca 404 |

---

## Gotowy plik `.github/workflows/deploy.yml` (dla pod-repozytoriów — bez nadpisywania CNAME)

```yaml
name: Deploy App to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "22"
      - name: Install dependencies
        run: npm install --legacy-peer-deps
      - name: Build production bundle with relative paths
        env:
          VITE_BASE_PATH: "./"
        run: npm run build
      - name: Ensure .nojekyll exists in dist
        run: touch dist/.nojekyll
      - name: Upload GitHub Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

W każdym z 3 repozytoriów z białą stroną (`Micro-Med-Therapeutics`, `MK-Express`, `mk-fit.ai.studio`) ustaw dodatkowo na GitHubie:
**Settings → Pages → Source: GitHub Actions**.

---

## Gotowy plik `vite.config.ts` (dla wszystkich 5 repozytoriów — naprawa ścieżek i grafik 404)

```ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => ({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'copy-unbundled-src-assets',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) return;
        const distDir = path.resolve(__dirname, 'dist');
        const srcAssets = path.resolve(__dirname, 'src/assets');
        const distAssets = path.resolve(distDir, 'src/assets');
        if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
          fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
        }
      },
    },
  ],
  resolve: {
    alias: {'@': path.resolve(__dirname, '.')},
  },
}));
```

---

## Gotowe poprawki dla 2 repozytoriów z błędami 404

1. **`Mtcos` (MTC OS Hub):**
   - Zamień wszystkie odwołania `"/src/assets/images/..."` na `"./src/assets/images/..."` albo użyj `import img from './assets/images/...'`.
   - Dodaj plugin `copy-unbundled-src-assets` powyżej i ustaw `base: './'`.
2. **`MTC-Work`:**
   - Sprawdź, czy plik `public/assets/aistudio/Gemini_Generated_Image_3_0d702e8c.jpeg` istnieje w repozytorium.
   - Zamień ścieżkę `"/assets/aistudio/Gemini_Generated_Image_3_0d702e8c.jpeg"` na `"./assets/aistudio/Gemini_Generated_Image_3_0d702e8c.jpeg"` i ustaw `base: './'`.
