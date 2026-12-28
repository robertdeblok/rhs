import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const POSTER_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='%23154273'/><circle cx='320' cy='180' r='44' fill='%23ffffff' opacity='0.9'/><polygon points='308,160 344,180 308,200' fill='%23154273'/></svg>";

const CAPTIONS_VTT =
  'data:text/vtt;charset=utf-8,WEBVTT%0A%0A00%3A00.000%20--%3E%2000%3A05.000%0APersconferentie%20na%20afloop%20van%20de%20ministerraad.';

const meta: Meta = {
  title: 'Templates/Agendapagina — Ministerraad (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const AgendaMinisterraad: StoryObj = {
  name: 'Agendapagina — Ministerraad (variant inhoudspagina)',
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Rijksoverheid"
        home-href="#top"
        skip-target="#hoofdinhoud"
      ></rhs-header>

      <rhs-nav-bar page-title="Agenda" subtitle="Variant inhoudspagina (smal raster 768 px)">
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
            <li><a href="#agenda">Agenda</a></li>
            <li aria-current="page">Ministerraad 18 december 2026</li>
          </ol>
        </rhs-breadcrumbs>

        <rhs-heading level="1" appearance="1">Ministerraad en persconferentie</rhs-heading>

        <rhs-meta-data type="Agenda · Den Haag" date="18 december 2026"></rhs-meta-data>

        <rhs-notification type="information" heading="Livestream met gebarentolk en ondertiteling">
          De persconferentie na afloop van de ministerraad is vanaf 14.30 uur live te volgen met
          Nederlandse ondertiteling en een tolk Nederlandse Gebarentaal.
        </rhs-notification>

        <rhs-rich-text>
          <p>
            De ministerraad vergadert op vrijdag onder voorzitterschap van de minister-president over
            voorstellen van de ministers. Na afloop geeft de minister-president een toelichting op de
            genomen besluiten.
          </p>
        </rhs-rich-text>

        <rhs-video
          poster=${POSTER_SVG}
          title="Persconferentie na afloop van de ministerraad"
          captions=${CAPTIONS_VTT}
          transcript="Minister-president: Goedemiddag, vandaag hebben we in de ministerraad gesproken over de agenda voor het nieuwe jaar."
        ></rhs-video>

        <rhs-related heading="Zie ook" heading-level="2">
          <rhs-links-list>
            <ul>
              <li><a href="#besluitenlijst">Besluitenlijst ministerraad</a></li>
              <li><a href="#werkwijze">Werkwijze van de ministerraad</a></li>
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
