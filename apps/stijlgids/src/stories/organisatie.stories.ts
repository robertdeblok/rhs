import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const ORG_HERO =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 400'><rect width='1200' height='400' fill='%23154273'/><rect x='0' y='260' width='1200' height='140' fill='%2301689b' opacity='0.5'/></svg>";

const meta: Meta = {
  title: 'Templates/Organisatie (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const OrganisatieAlgemeneZaken: StoryObj = {
  name: 'Organisatie — Ministerie van Algemene Zaken',
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Ministerie van Algemene Zaken"
        sub-organisation="Rijksoverheid"
        home-href="#top"
        skip-target="#hoofdinhoud"
      ></rhs-header>

      <rhs-nav-bar page-title="Ministerie van Algemene Zaken" subtitle="Breed raster (1168 px)">
        <rhs-search-bar
          action="https://www.rijksoverheid.nl/zoeken"
          name="trefwoord"
          label="Zoeken op Rijksoverheid.nl"
          clearable
        ></rhs-search-bar>
      </rhs-nav-bar>

      <main id="hoofdinhoud" tabindex="-1">
        <rhs-hero
          height="high"
          image=${ORG_HERO}
          image-alt="Illustratief beeld bij het Ministerie van Algemene Zaken"
          block="text"
        >
          <rhs-heading level="1" appearance="1">Ministerie van Algemene Zaken</rhs-heading>
          <rhs-rich-text size="large">
            <p>
              Het ministerie van Algemene Zaken ondersteunt de minister-president bij het algemeen
              regeringsbeleid en verzorgt de overheidscommunicatie.
            </p>
          </rhs-rich-text>
        </rhs-hero>

        <div
          style="max-width: var(--rhs-size-content-wide); margin: 0 auto; padding: var(--rhs-space-xl) var(--rhs-space-md); display: flex; flex-direction: column; gap: var(--rhs-space-xl);"
        >
        <rhs-breadcrumbs label="Kruimelpad">
          <ol>
            <li><a href="#home">Home</a></li>
            <li><a href="#ministeries">Ministeries</a></li>
            <li aria-current="page">Ministerie van Algemene Zaken</li>
          </ol>
        </rhs-breadcrumbs>

        <rhs-menu prominent>
          <rhs-menu-item
            href="#bewindspersonen"
            title="Bewindspersonen"
            description="Minister-president en samenstelling van de leiding."
            icon="arrow-right"
          ></rhs-menu-item>
          <rhs-menu-item
            href="#organisatie"
            title="Organisatie en diensten"
            description="Kabinet Minister-President, Rijksvoorlichtingsdienst en DPC."
            icon="arrow-right"
          ></rhs-menu-item>
          <rhs-menu-item
            href="#contact"
            title="Contact met Algemene Zaken"
            description="Bezoekadres, postadres en persvoorlichting."
            icon="arrow-right"
          ></rhs-menu-item>
        </rhs-menu>

        <section aria-labelledby="actueel-az">
          <rhs-heading id="actueel-az" level="2" appearance="2">Actueel bij Algemene Zaken</rhs-heading>
          <rhs-card-grid column-width="medium">
            <rhs-card
              title="Agenda ministerraad en persconferentie"
              href="#ministerraad"
              date="20 december 2026"
            >
              Wekelijkse agenda en terugkijklink van de persconferentie na afloop van de ministerraad.
            </rhs-card>
            <rhs-card
              title="Rijksoverheid.nl toegankelijkheidsverklaring"
              href="#toegankelijkheid"
              date="10 december 2026"
            >
              Overzicht van de WCAG 2.2 AA-status van alle publieke rijksoverheidswebsites.
            </rhs-card>
            <rhs-card
              variant="solid"
              title="Werken bij het ministerie van Algemene Zaken"
              href="#vacatures"
            >
              Bekijk actuele vacatures en stageplaatsen binnen het departement.
            </rhs-card>
          </rhs-card-grid>
        </section>

        <rhs-social-links heading="Volg Algemene Zaken">
          <rhs-social-link network="linkedin" href="https://www.linkedin.com/company/ministerie-van-algemene-zaken"></rhs-social-link>
          <rhs-social-link network="x" href="https://x.com/MinPres"></rhs-social-link>
          <rhs-social-link network="youtube" href="https://www.youtube.com/rijksoverheid"></rhs-social-link>
          <rhs-social-link network="rss" href="https://www.rijksoverheid.nl/rss"></rhs-social-link>
        </rhs-social-links>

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
