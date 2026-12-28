import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const HERO_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 320'><rect width='1200' height='320' fill='%23154273'/><rect x='0' y='210' width='1200' height='110' fill='%2301689b' opacity='0.45'/></svg>";

const meta: Meta = {
  title: 'Templates/Onderwerp — Minimumloon (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const OnderwerpMinimumloon: StoryObj = {
  name: 'Onderwerp — Minimumloon',
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Rijksoverheid"
        home-href="#top"
        skip-target="#hoofdinhoud"
      ></rhs-header>

      <rhs-nav-bar page-title="Minimumloon" subtitle="Breed raster (1168 px)">
        <rhs-search-bar
          action="https://www.rijksoverheid.nl/zoeken"
          name="trefwoord"
          label="Zoeken op Rijksoverheid.nl"
          clearable
        ></rhs-search-bar>
      </rhs-nav-bar>

      <div style="max-width: var(--rhs-size-content-wide); margin: 0 auto; padding: var(--rhs-space-md) var(--rhs-space-md) 0;">
        <rhs-breadcrumbs label="Kruimelpad">
          <ol>
            <li><a href="#home">Home</a></li>
            <li><a href="#onderwerpen">Onderwerpen</a></li>
            <li><a href="#werk">Werk</a></li>
            <li aria-current="page">Minimumloon</li>
          </ol>
        </rhs-breadcrumbs>
      </div>

      <main id="hoofdinhoud" tabindex="-1">
        <rhs-hero
          height="low"
          image=${HERO_SVG}
          image-alt="Illustratief beeld bij het onderwerp minimumloon"
          block="text"
        >
          <rhs-heading level="1" appearance="1">Minimumloon</rhs-heading>
          <rhs-rich-text size="large">
            <p>
              Iedereen van 15 jaar en ouder die werkt heeft recht op ten minste het wettelijk
              minimumuurloon. De overheid past de bedragen elk half jaar aan.
            </p>
          </rhs-rich-text>
        </rhs-hero>

        <div
          style="max-width: var(--rhs-size-content-wide); margin: 0 auto; padding: var(--rhs-space-xl) var(--rhs-space-md); display: flex; flex-direction: column; gap: var(--rhs-space-xl);"
        >
        <section aria-labelledby="subnav-kop">
          <rhs-heading id="subnav-kop" level="2" appearance="2">Direct naar</rhs-heading>
          <rhs-menu prominent>
            <rhs-menu-item
              href="#bedragen"
              title="Bedragen minimumloon 2027"
              description="Bekijk het wettelijk minimumuurloon per leeftijd per 1 januari 2027."
              icon="arrow-right"
            ></rhs-menu-item>
            <rhs-menu-item
              href="#berekenen"
              title="Minimumloon berekenen"
              description="Bereken zelf wat u minimaal per week of maand verdient."
              icon="arrow-right"
            ></rhs-menu-item>
            <rhs-menu-item
              href="#onderbetaald"
              title="Te weinig loon ontvangen"
              description="Wat u kunt doen als uw werkgever minder dan het minimumloon betaalt."
              icon="arrow-right"
            ></rhs-menu-item>
          </rhs-menu>
        </section>

        <section aria-labelledby="uitgelicht-kop">
          <rhs-heading id="uitgelicht-kop" level="2" appearance="2">Uitgelicht</rhs-heading>
          <rhs-card-grid column-width="medium">
            <rhs-card
              title="Bedragen minimumloon per 1 januari 2027"
              href="#bedragen"
              date="1 januari 2027"
            >
              Overzicht van het bruto minimumuurloon voor werknemers van 15 tot en met 21 jaar en ouder.
            </rhs-card>
            <rhs-card
              variant="solid"
              title="Minimumloon bij oproep- en nulurencontract"
              href="#oproep"
            >
              Ook bij een flexibel contract gelden de wettelijke minimumuurlonen en vakantietoeslag.
            </rhs-card>
            <rhs-card
              title="Controle door de Nederlandse Arbeidsinspectie"
              href="#inspectie"
            >
              De Arbeidsinspectie controleert of werkgevers het wettelijk minimumloon naleven.
            </rhs-card>
          </rhs-card-grid>
        </section>

        <rhs-links-list heading="Meer over minimumloon" heading-level="2" columns="2">
          <ul>
            <li><a href="#vakantiegeld">Vakantiegeld en minimumloon</a></li>
            <li><a href="#cao">Afspraken in een cao</a></li>
            <li><a href="#stukloon">Minimumloon bij stukloon</a></li>
            <li><a href="#bol">Minimumloon voor bbl-leerlingen</a></li>
          </ul>
        </rhs-links-list>

          <div style="display: flex; justify-content: flex-end;">
            <rhs-back-to-top target="#top"></rhs-back-to-top>
          </div>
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
