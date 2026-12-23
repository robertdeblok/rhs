# AGENTS.md — Componentenbibliotheek Rijksoverheid.nl (RHS)

Werkinstructies voor ontwikkelaars en AI-agents in deze monorepo.

## Structuur

- `packages/tokens` — Design tokens in JSON (`src/tokens.json`), gecompileerd naar `dist/tokens.css` (`--rhs-*`).
- `packages/components` — Lit Web Components (`<rhs-*>`) + automatisch Custom Elements Manifest (`dist/custom-elements.json`).
- `packages/react` — React-wrappers via `@lit/react`.
- `apps/stijlgids` — Storybook stijlgids (Nederlandse documentatie, live controls, HTML/React codevoorbeelden, CEM-attributentabel).
- `docs/briefing.md` — Volledige projectbriefing en fasering.
- `docs/hergebruik.md` — Hergebruikanalyse Rijkshuisstijl Community & NL Design System voor alle 36 tags.

## Commando's

```bash
# Installeren
pnpm install

# Alles bouwen (tokens -> components + CEM -> react -> stijlgids)
pnpm build

# Stijlgids lokaal starten (poort 6006)
pnpm dev

# Typecheck & lint (inclusief token-controle op losse kleuren/px)
pnpm typecheck
pnpm lint

# Unit tests (Vitest)
pnpm test:unit

# End-to-end & toegankelijkheidstests (Playwright + axe-core)
pnpm test:e2e

# Alle tests
pnpm test
```

## Naamgeving en spelregels

1. **Tagnamen en attributen zijn Engels**, documentatie en foutmeldingen zijn Nederlands.
2. **Prefix:** elke tag begint met `rhs-` (bijv. `<rhs-button>`, `<rhs-table>`); elk custom event begint met `rhs-` (bijv. `rhs-click`, `rhs-toggle`).
3. **Native HTML als basis:** gebruik echte `<button>`, `<a>`, `<table>`, `<details>`, `<fieldset>`. Inhoud moet zonder JavaScript leesbaar blijven.
4. **Alleen design tokens:** geen losse hex-kleuren of pixelmaten in component-CSS. `scripts/check-tokens.mjs` controleert dit in `pnpm lint`.
5. **Ongeldige attribuutwaarden:** vallen terug op de standaardwaarde en loggen een ontwikkelwaarschuwing via `warnDev()` (`packages/components/src/utils/warn.ts`).
6. **Geen gekopieerde Rijksoverheid-assets:** nooit CSS, JS, RijksSans-lettertypen, foto's of officiële logo's van Rijksoverheid.nl kopiëren.
7. **Stijlgids:** blijft uitgesloten van zoekmachines (`noindex, nofollow`) en toont zichtbaar dat het geen officiële Rijksoverheid-website is.
