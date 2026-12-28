import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const POSTER_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='%23154273'/><circle cx='320' cy='180' r='44' fill='%23ffffff' opacity='0.9'/><polygon points='308,160 344,180 308,200' fill='%23154273'/></svg>";

const CAPTIONS_VTT =
  'data:text/vtt;charset=utf-8,WEBVTT%0A%0A00%3A00.000%20--%3E%2000%3A05.000%0AU%20kunt%20elk%20jaar%20tussen%20half%20november%20en%2031%20december%20overstappen.';

const meta: Meta = {
  title: 'Templates/Vraag en antwoord (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const VraagEnAntwoord: StoryObj = {
  name: 'Vraag en antwoord — Overstappen zorgverzekeraar',
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Rijksoverheid"
        home-href="#top"
        skip-target="#hoofdinhoud"
      ></rhs-header>

      <rhs-nav-bar page-title="Zorgverzekering" subtitle="Vraag en antwoord (smal raster 768 px)">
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
            <li><a href="#onderwerpen">Onderwerpen</a></li>
            <li><a href="#zorgverzekering">Zorgverzekering</a></li>
            <li aria-current="page">Overstappen van zorgverzekeraar</li>
          </ol>
        </rhs-breadcrumbs>

        <rhs-heading level="1" appearance="1">
          Wanneer kan ik overstappen van zorgverzekeraar?
        </rhs-heading>

        <rhs-rich-text variant="important" size="large">
          <p>
            U kunt elk jaar aan het einde van het jaar overstappen naar een andere zorgverzekeraar.
            Zeg uw oude zorgverzekering uiterlijk 31 december op en sluit vóór 1 februari een nieuwe af.
          </p>
        </rhs-rich-text>

        <rhs-timeline
          title="Belangrijke data bij overstappen"
          introduction="Volg deze stappen om zonder onderbreking verzekerd te blijven."
          toggle-all
        >
          <rhs-timeline-item title="Uiterlijk 12 november" subtitle="Premies bekend" open>
            Alle zorgverzekeraars maken de premie en polisvoorwaarden voor het nieuwe jaar bekend.
          </rhs-timeline-item>
          <rhs-timeline-item title="Uiterlijk 31 december" subtitle="Oude verzekering opzeggen">
            Sluit u vóór 1 januari een nieuwe basisverzekering af, dan zegt de nieuwe verzekeraar uw
            oude verzekering automatisch op.
          </rhs-timeline-item>
          <rhs-timeline-item title="Uiterlijk 31 januari" subtitle="Nieuwe verzekering kiezen">
            Heeft u zelf vóór 1 januari opgezegd? Dan heeft u tot en met 31 januari om een nieuwe
            zorgverzekering te kiezen met terugwerkende kracht vanaf 1 januari.
          </rhs-timeline-item>
        </rhs-timeline>

        <rhs-accordion heading="Veelgestelde vragen over overstappen" heading-level="2">
          <rhs-accordion-item title="Mag een zorgverzekeraar mij weigeren voor de basisverzekering?">
            <p>
              Nee. Voor de basisverzekering geldt een acceptatieplicht. Voor een aanvullende
              verzekering mag een verzekeraar wel voorwaarden stellen.
            </p>
          </rhs-accordion-item>
          <rhs-accordion-item title="Kan ik tussentijds overstappen bij een betalingsachterstand?">
            <p>
              Bij een betalingsachterstand bij uw huidige zorgverzekeraar kunt u pas overstappen
              nadat u de achterstand heeft ingelopen.
            </p>
          </rhs-accordion-item>
        </rhs-accordion>

        <rhs-video
          poster=${POSTER_SVG}
          title="Uitleg: zo werkt overstappen van zorgverzekeraar"
          captions=${CAPTIONS_VTT}
          transcript="Voice-over: Vergelijk vanaf half november uw huidige polis met het nieuwe aanbod en zeg uiterlijk 31 december op."
        ></rhs-video>

        <rhs-related heading="Zie ook" heading-level="2">
          <rhs-links-list>
            <ul>
              <li><a href="#eigen-risico">Eigen risico zorgverzekering</a></li>
              <li><a href="#zorgtoeslag">Zorgtoeslag aanvragen</a></li>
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
