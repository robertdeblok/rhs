import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Templates/Themaoverzicht Werk (Fase 2)',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

/**
 * Volledig themaoverzicht ("Werk") opgebouwd uit uitsluitend RHS-componenten uit Fase 0, 1 en 2,
 * in het brede raster (`1168px`).
 */
export const ThemaoverzichtWerk: Story = {
  render: () => html`
    <div id="top">
      <rhs-header
        organisation="Rijksoverheid"
        home-href="#top"
        skip-target="#main-content"
      ></rhs-header>

      <rhs-nav-bar page-title="Werk" subtitle="Informatie over werk, inkomen, verlof en ondernemen">
        <rhs-search-bar
          action="https://www.rijksoverheid.nl/zoeken"
          name="trefwoord"
          label="Zoeken op Rijksoverheid.nl"
          clearable
        ></rhs-search-bar>
      </rhs-nav-bar>

      <main
        id="main-content"
        tabindex="-1"
        style="max-width: var(--rhs-size-content-wide); margin: 0 auto; padding: var(--rhs-space-xl) var(--rhs-space-lg); display: grid; gap: var(--rhs-space-2xl);"
      >
        <rhs-breadcrumbs label="Kruimelpad">
          <ol>
            <li><a href="#top">Home</a></li>
            <li><a href="#onderwerpen">Onderwerpen</a></li>
            <li><span>Werk</span></li>
          </ol>
        </rhs-breadcrumbs>

        <section style="display: grid; gap: var(--rhs-space-md);">
          <rhs-heading level="1">Werk</rhs-heading>
          <rhs-rich-text size="large" variant="important">
            <p>
              Bekijk de regels rond minimumloon, arbeidsovereenkomsten, ontslag, verlof,
              werktijden en veilig werken.
            </p>
          </rhs-rich-text>
        </section>

        <section aria-labelledby="toptaken-heading" style="display: grid; gap: var(--rhs-space-md);">
          <rhs-heading id="toptaken-heading" level="2">Veelgezocht binnen Werk</rhs-heading>
          <rhs-menu prominent label="Veelgezochte onderwerpen binnen Werk">
            <rhs-menu-item
              href="https://www.rijksoverheid.nl/onderwerpen/minimumloon"
              title="Minimumloon"
              description="Wettelijk minimumuurloon, bedragen per leeftijd en rekenhulp."
              icon="arrow-right"
            ></rhs-menu-item>
            <rhs-menu-item
              href="https://www.rijksoverheid.nl/onderwerpen/vakantiedagen-en-vakantiegeld"
              title="Vakantiedagen en vakantiegeld"
              description="Opbouw van wettelijke en bovenwettelijke vakantiedagen."
              icon="arrow-right"
            ></rhs-menu-item>
            <rhs-menu-item
              href="https://www.rijksoverheid.nl/onderwerpen/ontslag"
              title="Ontslag en transitievergoeding"
              description="Regels bij ontslag, opzegtermijn en hoogte van de vergoeding."
              icon="arrow-right"
            ></rhs-menu-item>
          </rhs-menu>
        </section>

        <section id="onderwerpen" style="display: grid; gap: var(--rhs-space-lg);">
          <rhs-heading level="2">Alle onderwerpen over werk</rhs-heading>
          <rhs-link-groups columns="3" heading-level="3">
            <rhs-links-list heading="Loon en inkomen">
              <ul>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/minimumloon">Minimumloon</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/vakantiedagen-en-vakantiegeld">Vakantiegeld</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/inkomstenbelasting">Loonbelasting</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/pensioen">Pensioen en AOW</a></li>
              </ul>
            </rhs-links-list>

            <rhs-links-list heading="Contract en ontslag">
              <ul>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/arbeidsovereenkomst-en-cao">Arbeidsovereenkomst en cao</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/ontslag">Ontslag</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/flexwerk">Flexwerk en uitzendwerk</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/reorganisatie">Reorganisatie</a></li>
              </ul>
            </rhs-links-list>

            <rhs-links-list heading="Verlof en werktijden">
              <ul>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/werktijden">Werktijden en pauzes</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/ouderschapsverlof">Ouderschapsverlof</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/zwangerschapsverlof-en-bevallingsverlof">Zwangerschapsverlof</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/ziekteverzuim-van-het-werk">Ziekteverzuim</a></li>
              </ul>
            </rhs-links-list>

            <rhs-links-list heading="Veilig en gezond werken">
              <ul>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/arbeidsomstandigheden">Arbeidsomstandigheden</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/gelijke-behandeling-op-het-werk">Gelijke behandeling</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/werken-met-jongeren">Werken door jongeren</a></li>
              </ul>
            </rhs-links-list>

            <rhs-links-list heading="Uitkeringen en re-integratie">
              <ul>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/uitkering-bij-werkloosheid">WW-uitkering</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/bijstand">Bijstand</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/arbeidsongeschiktheid">WIA en arbeidsongeschiktheid</a></li>
              </ul>
            </rhs-links-list>

            <rhs-links-list heading="Zelfstandig ondernemen">
              <ul>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/zelfstandigen-zonder-personeel-zzp">Zelfstandigen zonder personeel (zzp)</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/ondernemen-en-innovatie">Ondernemen en innovatie</a></li>
                <li><a href="https://www.rijksoverheid.nl/onderwerpen/buitenlandse-werknemers">Werken in of vanuit het buitenland</a></li>
              </ul>
            </rhs-links-list>
          </rhs-link-groups>
        </section>

        <rhs-related heading="Zie ook" heading-level="2">
          <rhs-links-list>
            <ul>
              <li><a href="https://www.rijksoverheid.nl/ministeries/ministerie-van-sociale-zaken-en-werkgelegenheid">Ministerie van Sociale Zaken en Werkgelegenheid</a></li>
              <li><a href="https://www.rijksoverheid.nl/onderwerpen/minimumloon/rekenhulp-minimumloon-berekenen">Rekenhulp minimumloon berekenen</a></li>
            </ul>
          </rhs-links-list>
        </rhs-related>

        <div>
          <rhs-back-to-top target="#top" label="Terug naar boven"></rhs-back-to-top>
        </div>
      </main>

      <rhs-footer payoff="De Rijksoverheid. Voor Nederland">
        <section>
          <h2>Service</h2>
          <ul>
            <li><a href="https://www.rijksoverheid.nl/contact">Contact</a></li>
            <li><a href="https://www.rijksoverheid.nl/abonneren">Abonneren</a></li>
            <li><a href="https://www.rijksoverheid.nl/sitemap">Sitemap</a></li>
          </ul>
        </section>
        <section>
          <h2>Over deze site</h2>
          <ul>
            <li><a href="https://www.rijksoverheid.nl/privacy">Privacy</a></li>
            <li><a href="https://www.rijksoverheid.nl/cookies">Cookies</a></li>
            <li><a href="https://www.rijksoverheid.nl/toegankelijkheid">Toegankelijkheid</a></li>
          </ul>
        </section>
      </rhs-footer>
    </div>
  `,
};
