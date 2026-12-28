import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const meta: Meta = {
  title: 'Templates/Zoeken en lijsten (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const NieuwsOverzicht: StoryObj = {
  name: 'Zoeken en lijsten — Nieuws',
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Rijksoverheid"
        home-href="#top"
        skip-target="#hoofdinhoud"
      ></rhs-header>

      <rhs-nav-bar page-title="Nieuws" subtitle="Smal raster (768 px)">
        <rhs-search-bar
          action="https://www.rijksoverheid.nl/zoeken"
          name="trefwoord"
          label="Zoeken op Rijksoverheid.nl"
          clearable
        ></rhs-search-bar>
      </rhs-nav-bar>

      <main
        id="hoofdinhoud"
        tabindex="-1"
        style="max-width: var(--rhs-size-content-narrow); margin: 0 auto; padding: var(--rhs-space-lg) var(--rhs-space-md) var(--rhs-space-2xl); display: flex; flex-direction: column; gap: var(--rhs-space-lg);"
      >
        <rhs-breadcrumbs label="Kruimelpad">
          <ol>
            <li><a href="#home">Home</a></li>
            <li><a href="#actueel">Actueel</a></li>
            <li aria-current="page">Nieuws</li>
          </ol>
        </rhs-breadcrumbs>

        <rhs-heading level="1" appearance="1">Nieuws</rhs-heading>

        <rhs-search-bar
          action="https://www.rijksoverheid.nl/actueel/nieuws"
          name="trefwoord"
          label="Zoek in nieuwsberichten"
          value="minimumloon"
          clearable
        ></rhs-search-bar>

        <rhs-checkbox-group legend="Filter op onderwerp" name="onderwerp">
          <label><input type="checkbox" value="werk" checked /> Werk en inkomen</label>
          <label><input type="checkbox" value="economie" /> Economie</label>
          <label><input type="checkbox" value="zorg" /> Zorg en gezondheid</label>
        </rhs-checkbox-group>

        <section aria-labelledby="resultaten-kop" style="display: flex; flex-direction: column; gap: var(--rhs-space-md);">
          <rhs-heading id="resultaten-kop" level="2" appearance="3">3 resultaten gevonden</rhs-heading>

          <article style="border-bottom: var(--rhs-border-width-thin) solid var(--rhs-color-border); padding-bottom: var(--rhs-space-md);">
            <rhs-heading level="3" appearance="4">
              <rhs-link href="#bericht-1">Wettelijk minimumuurloon stijgt per 1 januari 2027</rhs-link>
            </rhs-heading>
            <rhs-meta-data type="Nieuwsbericht" date="18 december 2026"></rhs-meta-data>
            <rhs-rich-text size="small">
              <p>De nieuwe bedragen van het wettelijk minimumuurloon gaan per 1 januari 2027 in.</p>
            </rhs-rich-text>
          </article>

          <article style="border-bottom: var(--rhs-border-width-thin) solid var(--rhs-color-border); padding-bottom: var(--rhs-space-md);">
            <rhs-heading level="3" appearance="4">
              <rhs-link href="#bericht-2">Extra ondersteuning voor werkgevers bij scholing</rhs-link>
            </rhs-heading>
            <rhs-meta-data type="Nieuwsbericht" date="12 december 2026"></rhs-meta-data>
            <rhs-rich-text size="small">
              <p>Het kabinet maakt nieuwe middelen vrij voor om- en bijscholing op de arbeidsmarkt.</p>
            </rhs-rich-text>
          </article>

          <article style="border-bottom: var(--rhs-border-width-thin) solid var(--rhs-color-border); padding-bottom: var(--rhs-space-md);">
            <rhs-heading level="3" appearance="4">
              <rhs-link href="#bericht-3">Kamerbrief over koopkrachtontwikkeling 2027</rhs-link>
            </rhs-heading>
            <rhs-meta-data type="Nieuwsbericht" date="4 december 2026"></rhs-meta-data>
            <rhs-rich-text size="small">
              <p>Overzicht van de verwachte koopkrachteffecten voor werkenden en gepensioneerden.</p>
            </rhs-rich-text>
          </article>
        </section>

        <rhs-pagination current="1" total="8" label="Paginering nieuwsberichten" href-template="#pagina-{page}"></rhs-pagination>

        <div style="display: flex; justify-content: flex-end;">
          <rhs-back-to-top target="#top"></rhs-back-to-top>
        </div>
      </main>

      <rhs-footer payoff="De Rijksoverheid. Voor Nederland">
        <div>
          <h2>Service</h2>
          <ul>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#rss">RSS</a></li>
          </ul>
        </div>
        <div>
          <h2>Over deze site</h2>
          <ul>
            <li><a href="#toegankelijkheid">Toegankelijkheid</a></li>
            <li><a href="#privacy">Privacy</a></li>
          </ul>
        </div>
      </rhs-footer>
    </div>
  `,
};
