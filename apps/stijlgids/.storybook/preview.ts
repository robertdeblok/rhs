import { setCustomElementsManifest, type Preview } from '@storybook/web-components';
import { html } from 'lit';
import '@rijkshuisstijl-community/font/dist/index.css';
import '@rhs/tokens/tokens.css';
import '@rhs/components';
import customElements from '../../../packages/components/dist/custom-elements.json';

setCustomElementsManifest(customElements);

const preview: Preview = {
  decorators: [
    (story, context) => {
      // Toon zichtbare disclaimer op elke story-pagina (niet op inline docs-subblokken om herhaling te voorkomen)
      if (context.viewMode === 'story') {
        return html`
          <div role="note" class="rhs-disclaimer">
            <strong>Geen officiële Rijksoverheid-website:</strong> deze stijlgids is een technische
            componentenbibliotheek voor ontwikkelaars en ontwerpers.
          </div>
          ${story()}
        `;
      }
      return story();
    },
  ],
  parameters: {
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          'Aan de slag',
          'Vormgeving',
          'Basis',
          'Navigatie',
          'Inhoud',
          'Formulieren',
          'Templates',
        ],
      },
    },
    viewport: {
      viewports: {
        mobiel375: {
          name: 'Mobiel (375 px)',
          styles: { width: '375px', height: '812px' },
        },
        tablet768: {
          name: 'Tablet (768 px)',
          styles: { width: '768px', height: '1024px' },
        },
        desktop1280: {
          name: 'Desktop (1280 px)',
          styles: { width: '1280px', height: '900px' },
        },
      },
    },
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },
};

export default preview;
