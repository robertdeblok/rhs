# Hergebruikanalyse Rijkshuisstijl Community & NL Design System

Datum analyse: 23 december 2026  
Bron: npm-register (`@rijkshuisstijl-community/*`, `@utrecht/*`, `@nl-rvo/*`)

## Samenvatting

De **Rijkshuisstijl Community** en het **NL Design System** publiceren waardevolle CSS- en frameworkcomponenten, maar hun **Web Components-aanbod** sluit op dit moment slechts zeer beperkt aan op de eisen uit `docs/briefing.md` (Lit, TypeScript, Custom Elements Manifest, native HTML als basis, vaste `rhs-`-attributen en het Rijksoverheid.nl-uiterlijk van 23 december 2026):

| Pakket | Versie | Licentie | Observatie |
| --- | --- | --- | --- |
| `@rijkshuisstijl-community/web-components` | `6.0.6` | `EUPL-1.2` | Bevat slechts 3 componenten (`alert`, `article`, `accordion`) en gebruikt **Preact** (`preact@10.29.8`), geen Lit. |
| `@rijkshuisstijl-community/web-components-stencil` | `1.0.0-alpha.109` | `EUPL-1.2` | Nog in alpha; gebaseerd op Stencil i.p.v. Lit. |
| `@rijkshuisstijl-community/components-css` | `19.0.0` | `EUPL-1.2` | Stabiele CSS-bouwstenen (EUPL-1.2), maar geen custom elements en gebaseerd op Utrecht/NLDS-klasses en eigen tokennamen (`--rhc-*` / `--utrecht-*`). |
| `@utrecht/web-component-library-stencil` | `5.0.0` | `EUPL-1.2` | Uitgebreide Stencil web components (331 tags, incl. iconen), maar Stencil-runtime, Utrecht-vormgeving en afwijkende HTML-structuur (bijv. 8 losse sub-tags voor een tabel). |
| `@nl-rvo/component-library-css` | `5.2.1` | `CC0-1.0` | RVO-specifieke CSS-componenten (geen web components). |

**Belangrijkste conclusie voor Fase 0:**  
Voor zowel `rhs-button` als `rhs-table` is er geen stabiel Lit-webcomponent van de Rijkshuisstijl Community dat aan de attribuut- en HTML-eisen voldoet. Beide componenten bouwen we daarom zelf in Lit op basis van onze `--rhs-*` design tokens. Waar mogelijk nemen we toegankelijkheidspatronen en semantiek over uit de NL Design System-architectuur. Voor `rhs-notification` en `rhs-accordion` is `@rijkshuisstijl-community/web-components@6.0.6` in Fase 1 opnieuw te wegen (CSS/gedrag hergebruiken vs. consistent in Lit bouwen zonder Preact-dependency).

---

## Beoordeling per tag (alle 36 tags)

### Basis (6 tags)

| # | Tag | NL naam | Bestaand pakket (RHC / NLDS) | Versie | Licentie | Advies | Onderbouwing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `rhs-button` | Knop | `@rijkshuisstijl-community/button-css` / `@utrecht/web-component-library-stencil` (`utrecht-button`) | `2.0.0` / `5.0.0` | `EUPL-1.2` | **Bouwen** | RHC heeft geen web component voor button (alleen CSS). `utrecht-button` is Stencil en mist de 6 Rijksoverheid.nl-varianten (`default`, `cta`, `ghost`, `link`, `white`, `gray`), 3 maten (40/48/56 px), `icon-position`, `icon-only` en polymorfe `<a>`/`<button>` via `href`. |
| 2 | `rhs-link` | Link | `@rijkshuisstijl-community/link-css` / `@utrecht/web-component-library-stencil` (`utrecht-link`) | `1.2.0` / `5.0.0` | `EUPL-1.2` | **Bouwen** | RHC biedt alleen CSS/React; vereist automatische `(externe website)` schermlezertekst + extern icoon en `--rhs-color-link` / `#01689b` op lichte vlakken. |
| 3 | `rhs-icon` | Icoon | `@utrecht/web-component-library-stencil` (`utrecht-icon`) / `@nl-rvo/css-icon` | `5.0.0` / `1.7.2` | `EUPL-1.2` / `CC0-1.0` | **Bouwen** | RHC heeft geen los icon web component; Utrecht bundelt 250+ gemeentelijke iconen. Eigen lichte Lit-tag met `name` en `label` (decoratief wanneer leeg) houdt de bundel klein. |
| 4 | `rhs-heading` | Kop | `@rijkshuisstijl-community/heading-css` / `@utrecht/web-component-library-stencil` (`utrecht-heading`) | `1.1.0` / `5.0.0` | `EUPL-1.2` | **Bouwen** | RHC heeft alleen CSS. Eigen Lit-component koppelt `level` (1–6) los van `appearance` met de exacte Rijksoverheid.nl typografietokens (40/45 px, 32/37 px, gewicht 600). |
| 5 | `rhs-rich-text` | Tekstblok | `@rijkshuisstijl-community/web-components` (`article`) / `@rijkshuisstijl-community/paragraph-css` | `6.0.6` / `2.2.0` | `EUPL-1.2` | **Bouwen** | RHC `web-components` trekt Preact mee en ondersteunt niet de `size` (`small`, `default`, `large`) en `variant` (`default`, `important`) van Rijksoverheid.nl. |
| 6 | `rhs-meta-data` | Metadata | `@rijkshuisstijl-community/data-summary-css` | `1.0.0` | `EUPL-1.2` | **Bouwen** | Geen web component beschikbaar; Rijksoverheid.nl-metadata (type, datum, formaat, grootte) is specifiek voor nieuwsberichten en downloads. |

### Navigatie en paginakader (13 tags)

| # | Tag | NL naam | Bestaand pakket (RHC / NLDS) | Versie | Licentie | Advies | Onderbouwing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7 | `rhs-header` | Header met logo | `@rijkshuisstijl-community/page-header-css`, `@rijkshuisstijl-community/logo-css` | `0.1.0` / `1.2.0` | `EUPL-1.2` | **Bouwen** | Alleen CSS (0.1.0); vereist `organisation`, `sub-organisation`, `home-href`, `skip-target` en neutraal vlak tot officieel rijkslogo is aangeleverd. |
| 8 | `rhs-nav-bar` | Titelbalk | `@rijkshuisstijl-community/navigation-bar-css` / `@utrecht/web-component-library-stencil` (`utrecht-nav-bar`) | `2.0.1` / `5.0.0` | `EUPL-1.2` | **Bouwen** | Geen RHC web component; Rijksoverheid.nl titelbalk heeft kenmerkende 40 px afronding op één hoek en `page-title` + `subtitle`. |
| 9 | `rhs-breadcrumbs` | Kruimelpad | `@rijkshuisstijl-community/breadcrumb-nav-css` / `@utrecht/web-component-library-stencil` (`utrecht-breadcrumb-nav`) | `1.2.0` / `5.0.0` | `EUPL-1.2` | **Bouwen** | RHC alleen CSS; eigen Lit-tag kan native `<a href>`-links als lichte DOM-inhoud accepteren met Nederlandse `aria-label` standaard. |
| 10 | `rhs-search-bar` | Zoekveld | Geen equivalent in RHC (`@nl-rvo/component-library-css` heeft zoekbalk) | `5.2.1` | `CC0-1.0` | **Bouwen** | Geen web component beschikbaar; vereist `action`, `name`, `label`, `value`, `maxlength`, `clearable` op een echt `<form>`/`<input type="search">`. |
| 11 | `rhs-menu` | Menu | `@rijkshuisstijl-community/navigation-list-css`, `side-nav-css` | `1.1.0` | `EUPL-1.2` | **Bouwen** | Alleen CSS; eigen Lit-container met `prominent` ondersteunt Rijksoverheid.nl themamenu en subnavigatie. |
| 12 | `rhs-menu-item` | Menu-item | `@rijkshuisstijl-community/navigation-list-css` | `1.1.0` | `EUPL-1.2` | **Bouwen** | Hoort direct bij `rhs-menu` met `href`, `title`, `description`, `icon`, `current` (`aria-current="page"`). |
| 13 | `rhs-links-list` | Linklijst | `@rijkshuisstijl-community/link-list-css` | `1.2.0` | `EUPL-1.2` | **Bouwen** | Alleen CSS; eigen Lit-component met `heading`, `heading-level`, `columns` op native `<ul>`/`<li>`. |
| 14 | `rhs-link-groups` | Gegroepeerde linklijst | `@rijkshuisstijl-community/link-list-card-css` | `1.1.0` | `EUPL-1.2` | **Bouwen** | Alleen CSS; Rijksoverheid.nl themaoverzichten en A–Z groeperen linklijsten in kolommen met instelbaar `heading-level`. |
| 15 | `rhs-related` | Zie ook | Geen specifiek RHC/NLDS-pakket | — | — | **Bouwen** | Rijksoverheid.nl-specifiek blok voor gerelateerde links (`heading`, `heading-level`). |
| 16 | `rhs-pagination` | Paginering | `@rijkshuisstijl-community/page-number-navigation-css` / `@utrecht/web-component-library-stencil` (`utrecht-pagination`) | `1.1.0` / `5.0.0` | `EUPL-1.2` | **Bouwen** | RHC alleen CSS; `utrecht-pagination` is Stencil en mist `href-template` + Nederlandse labels. |
| 17 | `rhs-social-links` | Sociale media | Geen specifiek RHC/NLDS-pakket | — | — | **Bouwen** | Rijksoverheid.nl organisatiepagina-component met `heading` en links per `network` + `href`. |
| 18 | `rhs-back-to-top` | Terug naar boven | Geen specifiek RHC/NLDS-pakket | — | — | **Bouwen** | Eenvoudig ankercomponent (`target`, `label`) volgens Rijksoverheid.nl paginakader. |
| 19 | `rhs-footer` | Footer | `@rijkshuisstijl-community/footer-css` / `@utrecht/web-component-library-stencil` (`utrecht-page-footer`) | `2.1.1` / `5.0.0` | `EUPL-1.2` | **Bouwen** | RHC alleen CSS; Rijksoverheid.nl footer heeft specifieke logoblauw-opmaak, 40 px afronding op één hoek en `payoff` + kolommen. |

### Inhoud (12 tags)

| # | Tag | NL naam | Bestaand pakket (RHC / NLDS) | Versie | Licentie | Advies | Onderbouwing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 20 | `rhs-table` | Tabel | `@utrecht/table-css` (via `@rijkshuisstijl-community/components-css`) / `@utrecht/web-component-library-stencil` (`utrecht-table`) | `19.0.0` / `5.0.0` | `EUPL-1.2` | **Bouwen** | Geen RHC web component. `utrecht-table` vereist 8 losse Stencil-subtags i.p.v. een native `<table>` in het component, en mist `rows`/`columns` prototype-generator, `row-headers`, `no-column-headers`, `numeric-columns` en mobiele veeghint. |
| 21 | `rhs-accordion` | Uitklapper | `@rijkshuisstijl-community/web-components` (`accordion`) / `@rijkshuisstijl-community/accordion-css` | `6.0.6` / `2.2.0` | `EUPL-1.2` | **Bouwen (CSS/gedrag als referentie)** | Bestaat in RHC `web-components`, maar gebruikt Preact i.p.v. Lit en mist `heading`, `heading-level` en `single`-modus. Native `<details>`/`<summary>` in Lit geeft volledige progressieve verbetering zonder JS. |
| 22 | `rhs-accordion-item` | Uitklapper-item | `@rijkshuisstijl-community/accordion-css` | `2.2.0` | `EUPL-1.2` | **Bouwen** | Hoort direct bij `rhs-accordion` met `title`, `open` en `rhs-toggle`-event. |
| 23 | `rhs-timeline` | Tijdlijn | Geen specifiek RHC/NLDS-pakket | — | — | **Bouwen** | Specifiek Rijksoverheid.nl-component (o.a. Vraag en antwoord) met `title`, `introduction`, `toggle-all`. |
| 24 | `rhs-timeline-item` | Tijdlijn-item | Geen specifiek RHC/NLDS-pakket | — | — | **Bouwen** | Hoort direct bij `rhs-timeline` met `title`, `subtitle`, `open`. |
| 25 | `rhs-card` | Kaart | `@rijkshuisstijl-community/card-css`, `card-as-link-css` | `1.2.0` | `EUPL-1.2` | **Bouwen** | Alleen CSS/React; Rijksoverheid.nl kent `variant` (`default`, `solid`, `photo`), 8 px afronding, `credits`, `date`, `external`. |
| 26 | `rhs-card-grid` | Kaartenraster | `@rijkshuisstijl-community/grid-css` / `@nl-rvo/css-grid` | `0.0.2` / `3.3.1` | `EUPL-1.2` / `CC0-1.0` | **Bouwen** | RHC `grid-css` is `0.0.2` (experimenteel); eigen CSS Grid-wrapper met `column-width` (`small`, `medium`, `large`) is minimaal en exact afgestemd op de breekpunten. |
| 27 | `rhs-hero` | Hero | `@rijkshuisstijl-community/hero-css` / `@nl-rvo/css-hero` | `1.1.0` / `5.2.1` | `EUPL-1.2` / `CC0-1.0` | **Bouwen** | Alleen CSS; Rijksoverheid.nl-hero ondersteunt `height` (`low`, `high`), `credits` en `block` (`top-tasks`, `text`, `attention`). |
| 28 | `rhs-image` | Afbeelding | `@rijkshuisstijl-community/figure-css` | `1.2.0` | `EUPL-1.2` | **Bouwen** | Alleen CSS; eigen Lit-tag op native `<figure>`/`<img>`/`<figcaption>` met `credits`, `enlargeable`, `full-width`. |
| 29 | `rhs-video` | Video | Geen specifiek RHC/NLDS-pakket | — | — | **Bouwen** | Vereist `src`, `poster`, `title`, `captions`, `audio-description` en `transcript` op native `<video>` voor WCAG 2.2 AA. |
| 30 | `rhs-download` | Download | `@rijkshuisstijl-community/file-css` | `1.1.0` | `EUPL-1.2` | **Bouwen** | Alleen CSS; downloadblok met `href`, `title`, `type`, `date`, `format`, `size`, `pages`. |
| 31 | `rhs-notification` | Melding | `@rijkshuisstijl-community/web-components` (`alert`) / `@rijkshuisstijl-community/alert-css` | `6.0.6` / `4.2.0` | `EUPL-1.2` | **Bouwen (CSS/gedrag als referentie)** | Bestaat in RHC `web-components` (Preact), maar afwijkende `type`-namen (`information`, `confirmation`, `warning`, `error`) en `heading`-attribuut. In Lit lichtgewicht en consistent met de rest van de bibliotheek. |

### Formulieren (5 tags)

| # | Tag | NL naam | Bestaand pakket (RHC / NLDS) | Versie | Licentie | Advies | Onderbouwing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 32 | `rhs-text-input` | Tekstveld | `@rijkshuisstijl-community/text-input-css` / `@utrecht/web-component-library-stencil` (`utrecht-form-field-textbox`) | `1.1.0` / `5.0.0` | `EUPL-1.2` | **Bouwen** | RHC alleen CSS; eigen Lit-component met `ElementInternals` (form-associated custom element) of lichte DOM-`<input>` voor volledige native formulierondersteuning, `help-text`, `error`, `autocomplete`, `maxlength`. |
| 33 | `rhs-text-area` | Tekstvak | `@rijkshuisstijl-community/textarea-css` / `@utrecht/web-component-library-stencil` (`utrecht-form-field-textarea`) | `1.1.0` / `5.0.0` | `EUPL-1.2` | **Bouwen** | RHC alleen CSS; zelfde formulierarchitectuur als `rhs-text-input` met `rows` en `maxlength`. |
| 34 | `rhs-radio-group` | Keuzerondjes | `@rijkshuisstijl-community/radio-group-css`, `radio-css` | `1.1.0` | `EUPL-1.2` | **Bouwen** | Alleen CSS; native `<fieldset>`/`<legend>` + `<input type="radio">` met `error` en `required`. |
| 35 | `rhs-checkbox-group` | Aankruisvakken | `@rijkshuisstijl-community/checkbox-group-css`, `checkbox-css` | `1.1.0` | `EUPL-1.2` | **Bouwen** | Alleen CSS; native `<fieldset>`/`<legend>` + `<input type="checkbox">` met `error` en `required`. |
| 36 | `rhs-feedback` | Feedbackvraag | Geen specifiek RHC/NLDS-pakket | — | — | **Bouwen** | Specifiek Rijksoverheid.nl-patroon ("Was deze informatie nuttig? Ja / Nee") met `question`, `yes-label`, `no-label`, `confirmation`. |

---

## Aanbeveling voor hergebruik van architectuur

Hoewel we de web components zelf bouwen in Lit om een uniforme API, Custom Elements Manifest en nul runtime-conflicten (geen mix van Preact + Stencil + Lit) te garanderen, nemen we de **NL Design System-architectuurprincipes** over:
1. **Design tokens als enige bron** (`--rhs-*` CSS custom properties uit JSON).
2. **Semantische HTML als basis** (`<button>`, `<a>`, `<table>`, `<details>`, `<fieldset>`).
3. **Toegankelijkheid ingebouwd** (WCAG 2.2 AA, zichtbare focusrand, Nederlandse schermlezerteksten, `axe-core` in CI).
