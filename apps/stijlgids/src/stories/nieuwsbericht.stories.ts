import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const NEWS_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'><rect width='800' height='450' fill='%23e5f0f9'/><rect x='60' y='80' width='680' height='290' fill='%23154273' opacity='0.14'/></svg>";

const meta: Meta = {
  title: 'Templates/Nieuwsbericht (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const Nieuwsbericht: StoryObj = {
  name: 'Nieuwsbericht — Staatsbezoek Vietnam',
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
            <li><a href="#nieuws">Nieuws</a></li>
            <li aria-current="page">Staatsbezoek aan Vietnam</li>
          </ol>
        </rhs-breadcrumbs>

        <rhs-heading level="1" appearance="1">
          Staatsbezoek aan Vietnam in het teken van waterbeheer en duurzame handel
        </rhs-heading>

        <rhs-meta-data type="Nieuwsbericht" date="19 december 2026"></rhs-meta-data>

        <rhs-rich-text variant="important" size="large">
          <p>
            Nederland en Vietnam versterken hun samenwerking op het gebied van klimaatadaptatie,
            waterbeheer en duurzame landbouw. Tijdens het bezoek worden meerdere overeenkomsten
            ondertekend.
          </p>
        </rhs-rich-text>

        <rhs-image
          src=${NEWS_IMG}
          alt="Illustratieve afbeelding bij het nieuwsbericht over het staatsbezoek aan Vietnam"
          caption="Samenwerking op het gebied van waterbeheer en duurzame handel."
          credits="Beeld: illustratief voorbeeld"
          enlargeable
        ></rhs-image>

        <rhs-rich-text>
          <p>
            Beide landen werken al ruim een decennium samen in de Mekongdelta. Nederlandse
            kennisinstellingen en bedrijven delen ervaring op het gebied van kustbescherming en
            zoetwatervoorziening.
          </p>
          <p>
            Daarnaast wordt gesproken over verduurzaming van handelsketens en samenwerking in het
            hoger onderwijs.
          </p>
        </rhs-rich-text>

        <rhs-related heading="Zie ook" heading-level="2">
          <rhs-links-list>
            <ul>
              <li><a href="#buitenlandse-handel">Buitenlandse handel en ontwikkelingssamenwerking</a></li>
              <li><a href="#waterbeheer">Internationaal waterbeheer</a></li>
            </ul>
          </rhs-links-list>
        </rhs-related>

        <rhs-feedback></rhs-feedback>

        <div style="display: flex; justify-content: flex-end;">
          <rhs-back-to-top target="#top"></rhs-back-to-top>
        </div>
      </main>

      <rhs-footer payoff="De Rijksoverheid. Voor Nederland">
        <div>
          <h2>Service</h2>
          <ul>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#abonneren">Abonneren</a></li>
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
