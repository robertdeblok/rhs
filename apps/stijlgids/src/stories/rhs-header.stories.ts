import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsHeaderArgs {
  organisation: string;
  'sub-organisation': string;
  'home-href': string;
  'skip-target': string;
  subOrganisation?: string;
  homeHref?: string;
  skipTarget?: string;
}

const meta: Meta<RhsHeaderArgs> = {
  title: 'Navigatie/Header met logo (rhs-header)',
  component: 'rhs-header',
  argTypes: {
    organisation: { control: 'text' },
    'sub-organisation': { control: 'text' },
    'home-href': { control: 'text' },
    'skip-target': { control: 'text' },
    subOrganisation: { table: { disable: true } },
    homeHref: { table: { disable: true } },
    skipTarget: { table: { disable: true } },
  },
  args: {
    organisation: 'Rijksoverheid',
    'sub-organisation': '',
    'home-href': '#home',
    'skip-target': '#main-content',
  },
  render: (args) => html`
    <rhs-header
      organisation=${args.organisation}
      sub-organisation=${args['sub-organisation']}
      home-href=${args['home-href']}
      skip-target=${args['skip-target']}
    ></rhs-header>
    <div id="main-content" tabindex="-1" style="padding: var(--rhs-space-lg);">
      Hoofdinhoud (doel van de skiplink).
    </div>
  `,
};

export default meta;
type Story = StoryObj<RhsHeaderArgs>;

export const Standaard: Story = {};

export const MetMinisterie: Story = {
  args: {
    organisation: 'Rijksoverheid',
    'sub-organisation': 'Ministerie van Sociale Zaken en Werkgelegenheid',
    'home-href': '#home',
    'skip-target': '#main-content',
  },
};
