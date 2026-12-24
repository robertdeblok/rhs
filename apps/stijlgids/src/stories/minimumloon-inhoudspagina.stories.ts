import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Templates/Inhoudspagina minimumloon (Fase 1)',
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj;

export const MinimumloonInhoudspagina: Story = {
  render: () => html`
    <article style="max-width: var(--rhs-size-content-narrow); display: flex; flex-direction: column; gap: var(--rhs-space-lg);">
      <header>
        <rhs-heading level="1">Bedragen minimumloon 2027</rhs-heading>
        <rhs-meta-data type="Onderwerp" date="23 december 2026"></rhs-meta-data>
      </header>

      <rhs-rich-text size="large" variant="important">
        <p>
          Vanaf 1 januari 2027 geldt het wettelijk minimumuurloon voor alle werknemers van 15 jaar en
          ouder. Voor werknemers van 21 jaar en ouder geldt een vast brutominimumuurloon; voor
          jongeren gelden vaste jeugdlonen.
        </p>
      </rhs-rich-text>

      <rhs-notification type="information" heading="Let op: voorbeeldtabel voor de stijlgids">
        <p style="margin: 0;">
          Deze pagina is samengesteld met uitsluitend Fase 0- en Fase 1-componenten uit de RHS-bibliotheek
          (zonder paginakader en feedbackvraag).
        </p>
      </rhs-notification>

      <section>
        <rhs-heading level="2">Minimumuurloon per leeftijd</rhs-heading>
        <rhs-table row-headers numeric-columns="2">
          <table>
            <caption>Brutominimumloon per uur vanaf 1 januari 2027</caption>
            <thead>
              <tr>
                <th scope="col">Leeftijd</th>
                <th scope="col">Per uur</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">21 jaar en ouder</th><td>€ 15,29</td></tr>
              <tr><th scope="row">20 jaar</th><td>€ 13,38</td></tr>
              <tr><th scope="row">19 jaar</th><td>€ 11,47</td></tr>
              <tr><th scope="row">18 jaar</th><td>€ 9,56</td></tr>
              <tr><th scope="row">17 jaar</th><td>€ 7,65</td></tr>
              <tr><th scope="row">16 jaar</th><td>€ 6,88</td></tr>
              <tr><th scope="row">15 jaar</th><td>€ 6,12</td></tr>
            </tbody>
          </table>
        </rhs-table>
      </section>

      <rhs-accordion heading="Veelgestelde vragen" heading-level="2" single>
        <rhs-accordion-item title="Geldt dit bedrag bruto of netto?" open>
          <p>De bedragen in de tabel zijn brutobedragen. Uw werkgever houdt hierop loonheffing in.</p>
        </rhs-accordion-item>
        <rhs-accordion-item title="Waar vind ik de wettelijke regeling?">
          <p>
            De volledige wettekst staat op
            <rhs-link href="https://wetten.overheid.nl" external>wetten.overheid.nl</rhs-link>.
          </p>
        </rhs-accordion-item>
      </rhs-accordion>

      <section>
        <rhs-heading level="2">Documenten</rhs-heading>
        <rhs-download
          href="data:text/plain;charset=utf-8,Overzicht%20minimumloon%202027"
          title="Overzicht bedragen minimumloon 2027"
          type="Publicatie"
          date="23 december 2026"
          format="PDF"
          size="240 kB"
          pages="4 pagina's"
        ></rhs-download>
      </section>

      <rhs-links-list heading="Zie ook" heading-level="2" columns="2">
        <ul>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/minimumloon">Onderwerp: Minimumloon</a></li>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/vakantiedagen-en-vakantiegeld">Vakantiedagen en vakantiegeld</a></li>
        </ul>
      </rhs-links-list>
    </article>
  `,
};
