import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const PORTRAIT_A =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='%23dbeafe'/><circle cx='200' cy='115' r='48' fill='%23154273' opacity='0.35'/><path d='M110 270 C110 205 290 205 290 270' fill='%23154273' opacity='0.35'/></svg>";

const PORTRAIT_B =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='%23e5f0f9'/><circle cx='200' cy='115' r='48' fill='%2301689b' opacity='0.35'/><path d='M110 270 C110 205 290 205 290 270' fill='%2301689b' opacity='0.35'/></svg>";

const meta: Meta = {
  title: 'Templates/Foto-overzicht (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const FotoOverzichtBewindspersonen: StoryObj = {
  name: 'Foto-overzicht — Bewindspersonen',
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Rijksoverheid"
        home-href="#top"
        skip-target="#hoofdinhoud"
      ></rhs-header>

      <rhs-nav-bar page-title="Regering" subtitle="Foto-overzicht (breed raster 1168 px)">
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
        style="max-width: var(--rhs-size-content-wide); margin: 0 auto; padding: var(--rhs-space-lg) var(--rhs-space-md) var(--rhs-space-2xl); display: flex; flex-direction: column; gap: var(--rhs-space-xl);"
      >
        <rhs-breadcrumbs label="Kruimelpad">
          <ol>
            <li><a href="#home">Home</a></li>
            <li><a href="#regering">Regering</a></li>
            <li aria-current="page">Bewindspersonen</li>
          </ol>
        </rhs-breadcrumbs>

        <rhs-heading level="1" appearance="1">Bewindspersonen</rhs-heading>

        <rhs-rich-text size="large">
          <p>
            Overzicht van ministers en staatssecretarissen per ministerie, opgebouwd met
            <code>&lt;rhs-card-grid&gt;</code> en fotokaarten (<code>variant="photo"</code>).
          </p>
        </rhs-rich-text>

        <rhs-card-grid column-width="small">
          <rhs-card
            variant="photo"
            title="Minister-president (voorbeeld)"
            href="#profiel-1"
            image=${PORTRAIT_A}
            image-alt="Illustratief portret minister-president"
            credits="Beeld: voorbeeld"
          >
            Minister van Algemene Zaken
          </rhs-card>
          <rhs-card
            variant="photo"
            title="Minister van Financiën (voorbeeld)"
            href="#profiel-2"
            image=${PORTRAIT_B}
            image-alt="Illustratief portret minister van Financiën"
            credits="Beeld: voorbeeld"
          >
            Ministerie van Financiën
          </rhs-card>
          <rhs-card
            variant="photo"
            title="Minister van Sociale Zaken (voorbeeld)"
            href="#profiel-3"
            image=${PORTRAIT_A}
            image-alt="Illustratief portret minister van Sociale Zaken"
            credits="Beeld: voorbeeld"
          >
            Ministerie van Sociale Zaken en Werkgelegenheid
          </rhs-card>
          <rhs-card
            variant="photo"
            title="Staatssecretaris Digitalisering (voorbeeld)"
            href="#profiel-4"
            image=${PORTRAIT_B}
            image-alt="Illustratief portret staatssecretaris Digitalisering"
            credits="Beeld: voorbeeld"
          >
            Ministerie van Binnenlandse Zaken en Koninkrijksrelaties
          </rhs-card>
        </rhs-card-grid>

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
