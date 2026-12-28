import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const meta: Meta = {
  title: 'Templates/A tot Z en sitemap (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const OnderwerpenATotZ: StoryObj = {
  name: 'A tot Z — Onderwerpen',
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Rijksoverheid"
        home-href="#top"
        skip-target="#hoofdinhoud"
      ></rhs-header>

      <rhs-nav-bar page-title="Onderwerpen A-Z" subtitle="Breed raster (1168 px)">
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
            <li aria-current="page">Onderwerpen A-Z</li>
          </ol>
        </rhs-breadcrumbs>

        <rhs-heading level="1" appearance="1">Onderwerpen A tot Z</rhs-heading>

        <nav aria-label="Spring naar beginletter" style="display: flex; flex-wrap: wrap; gap: var(--rhs-space-xs);">
          <rhs-button variant="gray" size="small" href="#letter-a">A</rhs-button>
          <rhs-button variant="gray" size="small" href="#letter-b">B</rhs-button>
          <rhs-button variant="gray" size="small" href="#letter-m">M</rhs-button>
          <rhs-button variant="gray" size="small" href="#letter-w">W</rhs-button>
          <rhs-button variant="gray" size="small" href="#letter-z">Z</rhs-button>
        </nav>

        <rhs-link-groups columns="2" heading-level="2">
          <rhs-links-list id="letter-a" heading="A">
            <ul>
              <li><a href="#aow">AOW</a></li>
              <li><a href="#arbeidsomstandigheden">Arbeidsomstandigheden</a></li>
              <li><a href="#asielbeleid">Asielbeleid</a></li>
            </ul>
          </rhs-links-list>

          <rhs-links-list id="letter-b" heading="B">
            <ul>
              <li><a href="#belasting">Belastingen en toeslagen</a></li>
              <li><a href="#bouwen">Bouwen en wonen</a></li>
              <li><a href="#bsn">Burgerservicenummer (BSN)</a></li>
            </ul>
          </rhs-links-list>

          <rhs-links-list id="letter-m" heading="M">
            <ul>
              <li><a href="#minimumloon">Minimumloon</a></li>
              <li><a href="#milieu">Milieu en klimaat</a></li>
              <li><a href="#mobiliteit">Mobiliteit en vervoer</a></li>
            </ul>
          </rhs-links-list>

          <rhs-links-list id="letter-w" heading="W">
            <ul>
              <li><a href="#werk">Werk en inkomen</a></li>
              <li><a href="#woningmarkt">Woningmarkt</a></li>
              <li><a href="#wettelijk-verlof">Wettelijk verlof</a></li>
            </ul>
          </rhs-links-list>

          <rhs-links-list id="letter-z" heading="Z">
            <ul>
              <li><a href="#zorgverzekering">Zorgverzekering</a></li>
              <li><a href="#zwangerschapsverlof">Zwangerschapsverlof</a></li>
            </ul>
          </rhs-links-list>
        </rhs-link-groups>

        <div style="display: flex; justify-content: flex-end;">
          <rhs-back-to-top target="#top"></rhs-back-to-top>
        </div>
      </main>

      <rhs-footer payoff="De Rijksoverheid. Voor Nederland">
        <div>
          <h2>Service</h2>
          <ul>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#sitemap">Sitemap</a></li>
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
