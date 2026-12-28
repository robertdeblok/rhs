import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const meta: Meta = {
  title: 'Templates/Document (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const DocumentPagina: StoryObj = {
  name: 'Document — Formulier reizen met minderjarige',
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Rijksoverheid"
        home-href="#top"
        skip-target="#hoofdinhoud"
      ></rhs-header>

      <rhs-nav-bar page-title="Documenten" subtitle="Smal raster (768 px)">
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
            <li><a href="#documenten">Documenten</a></li>
            <li aria-current="page">Formulier toestemming reizen met minderjarige</li>
          </ol>
        </rhs-breadcrumbs>

        <rhs-heading level="1" appearance="1">
          Formulier toestemming reizen met minderjarige naar het buitenland
        </rhs-heading>

        <rhs-meta-data
          type="Formulier"
          date="15 oktober 2026"
          format="PDF"
          size="184 kB"
        ></rhs-meta-data>

        <rhs-rich-text size="large">
          <p>
            Reist u alleen met een minderjarig kind naar het buitenland? Dan moet u kunnen aantonen
            dat de andere ouder met gezag toestemming geeft. Vul dit formulier voor elk kind apart in.
          </p>
        </rhs-rich-text>

        <rhs-download
          href="#download-pdf"
          title="Toestemming reizen met minderjarige naar het buitenland (Nederlands)"
          type="Formulier"
          date="15 oktober 2026"
          format="PDF"
          size="184 kB"
          pages="3"
        ></rhs-download>

        <rhs-download
          href="#download-en-pdf"
          title="Consent letter for minors travelling abroad (Engels)"
          type="Formulier"
          date="15 oktober 2026"
          format="PDF"
          size="179 kB"
          pages="3"
        ></rhs-download>

        <rhs-notification type="information" heading="Ook meenemen bij grenscontrole">
          Neem naast het ondertekende formulier ook een kopie van het paspoort of de identiteitskaart
          van de toestemminggevende ouder mee.
        </rhs-notification>

        <rhs-related heading="Zie ook" heading-level="2">
          <rhs-links-list>
            <ul>
              <li><a href="#reizen-kinderen">Reizen met kinderen naar het buitenland</a></li>
              <li><a href="#ouderlijk-gezag">Ouderlijk gezag</a></li>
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
