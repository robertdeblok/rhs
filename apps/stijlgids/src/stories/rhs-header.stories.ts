import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsHeaderArgs {
  organisation: string;
  subOrganisation: string;
  homeHref: string;
  skipTarget: string;
}

const meta: Meta<RhsHeaderArgs> = {
  title: 'Navigatie/Header met logo (rhs-header)',
  component: 'rhs-header',
  argTypes: {
    organisation: { control: 'text' },
    subOrganisation: { name: 'sub-organisation', control: 'text' },
    homeHref: { name: 'home-href', control: 'text' },
    skipTarget: { name: 'skip-target', control: 'text' },
  },
  args: {
    organisation: 'Rijksoverheid',
    subOrganisation: '',
    homeHref: '#home',
    skipTarget: '#main-content',
  },
  render: (args) => html`
    <rhs-header
      organisation=${args.organisation}
      sub-organisation=${args.subOrganisation}
      home-href=${args.homeHref}
      skip-target=${args.skipTarget}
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
    subOrganisation: 'Ministerie van Sociale Zaken en Werkgelegenheid',
    homeHref: '#home',
    skipTarget: '#main-content',
  },
};
