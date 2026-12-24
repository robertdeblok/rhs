import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const DEMO_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420">' +
      '<rect width="800" height="420" fill="#e6f2f9"/>' +
      '<rect x="48" y="48" width="704" height="324" fill="#ffffff" stroke="#154273" stroke-width="4"/>' +
      '<rect x="88" y="250" width="90" height="90" fill="#154273"/>' +
      '<rect x="218" y="190" width="90" height="150" fill="#01689b"/>' +
      '<rect x="348" y="140" width="90" height="200" fill="#39870c"/>' +
      '<rect x="478" y="100" width="90" height="240" fill="#154273"/>' +
      '<text x="88" y="96" font-family="Calibri, Verdana, Arial, sans-serif" font-size="24" font-weight="600" fill="#154273">Voorbeeldgrafiek (schematisch)</text>' +
      '</svg>'
  );

interface RhsImageArgs {
  src: string;
  alt: string;
  caption: string;
  credits: string;
  enlargeable: boolean;
  fullWidth: boolean;
}

const meta: Meta<RhsImageArgs> = {
  title: 'Inhoud/Afbeelding (rhs-image)',
  component: 'rhs-image',
  argTypes: {
    src: { control: 'text' },
    alt: { control: 'text' },
    caption: { control: 'text' },
    credits: { control: 'text' },
    enlargeable: { control: 'boolean' },
    fullWidth: { name: 'full-width', control: 'boolean' },
  },
  args: {
    src: DEMO_SVG,
    alt: 'Schematische staafgrafiek met vier oplopende kolommen',
    caption: 'Schematische voorbeeldfoto voor de stijlgids (geen officieel Rijksoverheid-beeld).',
    credits: 'RHS Stijlgids (voorbeeld-SVG)',
    enlargeable: true,
    fullWidth: false,
  },
  render: (args) => html`
    <rhs-image
      src=${args.src}
      alt=${args.alt}
      caption=${args.caption}
      credits=${args.credits}
      ?enlargeable=${args.enlargeable}
      ?full-width=${args.fullWidth}
    ></rhs-image>
  `,
};

export default meta;
type Story = StoryObj<RhsImageArgs>;

export const Standaard: Story = {};

export const VolledigeBreedte: Story = {
  args: {
    fullWidth: true,
    enlargeable: false,
  },
};
