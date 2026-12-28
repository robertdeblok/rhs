import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const HERO_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 420'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23154273'/><stop offset='1' stop-color='%2301689b'/></linearGradient></defs><rect width='1200' height='420' fill='url(%23g)'/><circle cx='980' cy='110' r='160' fill='%23ffffff' opacity='0.08'/></svg>";

const CARD_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'><rect width='640' height='400' fill='%23154273'/><rect x='48' y='280' width='240' height='16' fill='%23ffffff' opacity='0.85'/><rect x='48' y='312' width='160' height='12' fill='%23ffb612'/></svg>";

const meta: Meta = {
  title: 'Templates/Homepage (Fase 3)',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const Homepage: Story = {
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Rijksoverheid"
        sub-organisation="Informatie van de Rijksoverheid"
        home-href="#top"
        skip-target="#main-content"
      ></rhs-header>

      <rhs-nav-bar page-title="Home" subtitle="Actuele informatie van de Rijksoverheid">
        <rhs-search-bar
          action="https://www.rijksoverheid.nl/zoeken"
          name="trefwoord"
          label="Zoeken op Rijksoverheid.nl"
          clearable
        ></rhs-search-bar>
      </rhs-nav-bar>

      <main id="main-content" tabindex="-1">
        <rhs-hero
          height="high"
          block="top-tasks"
          image=${HERO_SVG}
          image-alt=""
          credits="Beeld: illustratie stijlgids"
        >
          <rhs-links-list heading="Veelbekeken" heading-level="2">
            <ul>
              <li><a href="#minimumloon">Bedragen minimumloon 2027</a></li>
              <li><a href="#schoolvakanties">Schoolvakanties 2026–2027</a></li>
              <li><a href="#zorg">Overstappen van zorgverzekeraar</a></li>
              <li><a href="#paspoort">Paspoort of identiteitskaart aanvragen</a></li>
            </ul>
          </rhs-links-list>
        </rhs-hero>

        <div
          style="
            max-width: var(--rhs-size-content-wide);
            margin: 0 auto;
            padding: var(--rhs-space-2xl) var(--rhs-space-lg) var(--rhs-space-3xl);
            display: flex;
            flex-direction: column;
            gap: var(--rhs-space-2xl);
          "
        >
          <section aria-labelledby="themas-kop">
            <rhs-heading id="themas-kop" level="2">Onderwerpen</rhs-heading>
            <rhs-menu prominent label="Hoofdonderwerpen">
              <rhs-menu-item
                href="#werk"
                title="Werk"
                description="Minimumloon, arbeidsovereenkomst, verlof en uitkeringen."
              ></rhs-menu-item>
              <rhs-menu-item
                href="#belastingen"
                title="Belastingen, uitkeringen en toeslagen"
                description="Inkomstenbelasting, zorgtoeslag, kinderopvangtoeslag en AOW."
              ></rhs-menu-item>
              <rhs-menu-item
                href="#wonen"
                title="Bouwen en wonen"
                description="Huurwoning, koopwoning, energielabel en verduurzamen."
              ></rhs-menu-item>
              <rhs-menu-item
                href="#onderwijs"
                title="Onderwijs"
                description="Schoolvakanties, studiefinanciering en basis- en voortgezet onderwijs."
              ></rhs-menu-item>
            </rhs-menu>
          </section>

          <section aria-labelledby="uitgelicht-kop">
            <rhs-heading id="uitgelicht-kop" level="2">Uitgelicht</rhs-heading>
            <rhs-card-grid column-width="medium">
              <rhs-card
                href="#minimumloon"
                title="Bedragen minimumloon per 1 januari 2027"
                image=${CARD_SVG}
                image-alt=""
                date="1 januari 2027"
              >
                <p>Het wettelijk minimumuurloon stijgt per 1 januari 2027 voor werknemers vanaf 15 jaar.</p>
              </rhs-card>
              <rhs-card
                href="#zorgverzekering"
                title="Overstappen van zorgverzekering"
                image=${CARD_SVG}
                image-alt=""
                date="20 december 2026"
              >
                <p>Bekijk de belangrijkste data voor het opzeggen en kiezen van een nieuwe zorgpolis.</p>
              </rhs-card>
              <rhs-card
                variant="solid"
                href="#veranderingen"
                title="Wat verandert er per 1 januari 2027?"
              >
                <p>Overzicht van nieuwe wetten en regels voor burgers en ondernemers.</p>
              </rhs-card>
            </rhs-card-grid>
          </section>

          <rhs-social-links heading="Volg de Rijksoverheid" heading-level="2">
            <rhs-social-link network="linkedin" href="https://www.linkedin.com"></rhs-social-link>
            <rhs-social-link network="instagram" href="https://www.instagram.com"></rhs-social-link>
            <rhs-social-link network="youtube" href="https://www.youtube.com"></rhs-social-link>
            <rhs-social-link network="rss" href="#rss">RSS-feed nieuws</rhs-social-link>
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
            <li><a href="#abonneren">Abonneren</a></li>
            <li><a href="#rss">RSS</a></li>
          </ul>
        </div>
        <div>
          <h2>Over deze site</h2>
          <ul>
            <li><a href="#copyright">Copyright</a></li>
            <li><a href="#privacy">Privacy</a></li>
            <li><a href="#toegankelijkheid">Toegankelijkheid</a></li>
          </ul>
        </div>
      </rhs-footer>
    </div>
  `,
};
