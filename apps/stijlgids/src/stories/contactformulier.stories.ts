import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const meta: Meta = {
  title: 'Templates/Contactformulier (Fase 3)',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const Contactformulier: Story = {
  render: () => html`
    <div id="top" style="background: var(--rhs-color-surface);">
      <rhs-header
        organisation="Rijksoverheid"
        sub-organisation="Informatie Rijksoverheid"
        home-href="#top"
        skip-target="#main-content"
      ></rhs-header>

      <rhs-nav-bar page-title="Contact" subtitle="Stel uw vraag aan Informatie Rijksoverheid">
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
        style="
          max-width: var(--rhs-size-content-narrow);
          margin: 0 auto;
          padding: var(--rhs-space-xl) var(--rhs-space-lg) var(--rhs-space-3xl);
          display: flex;
          flex-direction: column;
          gap: var(--rhs-space-xl);
        "
      >
        <rhs-breadcrumbs label="Kruimelpad">
          <ol>
            <li><a href="#home">Home</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><span>Contactformulier</span></li>
          </ol>
        </rhs-breadcrumbs>

        <rhs-heading level="1">Stel uw vraag via het contactformulier</rhs-heading>

        <rhs-rich-text size="large" variant="important">
          <p>
            Hebt u een vraag over wetten, regels of beleid van de Rijksoverheid? Vul het formulier
            in. U ontvangt meestal binnen 2 werkdagen antwoord.
          </p>
        </rhs-rich-text>

        <rhs-notification type="information" heading="Privacy">
          <p>Vermeld geen burgerservicenummer (BSN) of medische gegevens in uw bericht.</p>
        </rhs-notification>

        <form
          @submit=${(e: Event) => {
            e.preventDefault();
          }}
          style="display: flex; flex-direction: column; gap: var(--rhs-space-lg);"
        >
          <rhs-text-input
            label="Uw naam"
            name="naam"
            autocomplete="name"
            required
          ></rhs-text-input>

          <rhs-text-input
            label="Uw e-mailadres"
            name="email"
            type="email"
            autocomplete="email"
            help-text="We gebruiken uw e-mailadres alleen om uw vraag te beantwoorden."
            required
          ></rhs-text-input>

          <rhs-radio-group
            legend="Hoe wilt u antwoord ontvangen?"
            name="kanaal"
            value="email"
            required
            @rhs-change=${(e: CustomEvent<{ value: string }>) => {
              const form = (e.currentTarget as HTMLElement).closest('form');
              const email = form?.querySelector<HTMLElement>('rhs-text-input[name="email"]');
              const tel = form?.querySelector<HTMLElement>('rhs-text-input[name="telefoon"]');
              if (!email || !tel) return;
              const isPhone = e.detail.value === 'telefoon';
              email.toggleAttribute('required', !isPhone);
              tel.toggleAttribute('required', isPhone);
            }}
          >
            <label><input type="radio" value="email" /> Per e-mail</label>
            <label><input type="radio" value="telefoon" /> Telefonisch</label>
          </rhs-radio-group>

          <rhs-text-input
            label="Uw telefoonnummer"
            name="telefoon"
            type="tel"
            autocomplete="tel"
            help-text="Verplicht als u kiest voor telefonisch antwoord."
          ></rhs-text-input>

          <rhs-checkbox-group legend="Onderwerp van uw vraag" name="onderwerp">
            <label><input type="checkbox" value="werk" /> Werk en inkomen</label>
            <label><input type="checkbox" value="belastingen" /> Belastingen en toeslagen</label>
            <label><input type="checkbox" value="overig" /> Overig onderwerp</label>
          </rhs-checkbox-group>

          <rhs-text-area
            label="Uw vraag"
            name="vraag"
            rows="6"
            maxlength="1000"
            help-text="Beschrijf uw vraag zo duidelijk mogelijk."
            required
          ></rhs-text-area>

          <div>
            <rhs-button type="submit" variant="cta" size="large">Vraag versturen</rhs-button>
          </div>
        </form>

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
            <li><a href="#privacy">Privacy</a></li>
            <li><a href="#toegankelijkheid">Toegankelijkheid</a></li>
          </ul>
        </div>
      </rhs-footer>
    </div>
  `,
};
