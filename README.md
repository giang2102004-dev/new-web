# GreenCompute Indonesia website

A static website (plain HTML, CSS and JavaScript, no build step) for the GreenCompute research project: Indonesia AI data-centre sustainability, Net Zero 2060.

## Pages

| File | What it is |
|---|---|
| `index.html` | Landing page with the interactive A/B/C scenario landscape |
| `simulator.html` | Pipeline simulator: capacity, Jakarta–Batam split, load factor, charts and scenario table |
| `scorer.html` | Facility scorer: five pillars, score ring, tips, policy brief (copy or print to PDF), comparison table |
| `registry.html` | Disclosure registry: hub map, filters and the 9 facility cards |
| `methodology.html` | Formulas, scoring rules, sources and model limitations |

## Shared files

- `assets/site.css`: colours, type and components. The palette at the top (`--g-900` … `--g-50`) is taken from the GreenCompute logo.
- `assets/app.js`: header, footer, mobile menu and the EN / VI / ID language switch (remembered in the browser).
- `assets/i18n.js`: Vietnamese and Indonesian translations. Each key is the English text. To translate new text, add `data-t` to its HTML element and add a line for the same English text in both `vi` and `id`.
- `assets/logo-mark.png`, `assets/logo-full.png`, `assets/favicon.png`: logo files.

## Open it

Double-click `index.html`, or serve the folder locally, for example `npx serve .` or `python3 -m http.server`.

## Publish it

- **Vercel**: create a new project, import this folder (or a GitHub repo containing it). Framework preset: "Other". No build command, output directory `.`.
- **GitHub Pages / Netlify**: upload the folder as is.

Fonts (Unbounded and Figtree) load from Google Fonts, so they need an internet connection.

Figures come from the group's Net Zero 2060 report (Savills 2026, ESDM, JCM Indonesia, PLN RUPTL 2025–2034, LBNL, IMDA, Uptime Institute). This is an independent academic proposal, not an official certification.
