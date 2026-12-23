<img width="756" height="1344" alt="6103" src="https://github.com/user-attachments/assets/1a4c39a1-df4e-40ae-aaee-8f1e598d7bf0" />

# MicroTechCorpo — MTC OS Investor & Fleet Hub

Centralna strona inwestorów, ekosystem B2B oraz panel administracyjny MTC OS spinający hosty AI Studio i 7 repozytoriów GitHub.

## Gotowa konfiguracja pod GitHub Pages (bez białych ekranów i brakujących grafik)
- `vite.config.ts` posiada `base: process.env.VITE_BASE_PATH || './'`, dzięki czemu zbudowany plik `dist/index.html` ładuje wszystkie pliki JS/CSS i obrazy ścieżkami względnymi.
- Wszystkie grafiki w `src/assets/images/` są importowane jako moduły ES, więc Vite pakuje je bezpośrednio do `dist/assets/`.
- `public/.nojekyll` oraz `public/CNAME` (`microtechcorpo.pl`) są automatycznie kopiowane do `dist/`.
- `.github/workflows/deploy.yml` buduje i publikuje stronę na GitHub Pages przy każdym pushu do `main`.
- Nawigacja używa hash routingu (`#marketplace`, `#portfolio`, `#work`, `#mmt`, `#dillo`, `#galeria`, `#info`, `#admin`), co eliminuje błędy 404 na stronach statycznych.

## Zmienne środowiskowe (`.env.example`)
- `GEMINI_API_KEY` — używany przez serwerowy endpoint `/api/mtc-analyze` (AI Live).
- `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH` — opcjonalne, pozwalają na bezpośredni zapis zmian licencji i `data/mtc-fleet.json` przez `/api/github/sync`.
