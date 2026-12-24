import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsNavBarArgs {
  pageTitle: string;
  subtitle: string;
}

const meta: Meta<RhsNavBarArgs> = {
  title: 'Navigatie/Titelbalk (rhs-nav-bar)',
  component: 'rhs-nav-bar',
  argTypes: {
    pageTitle: { name: 'page-title', control: 'text' },
    subtitle: { control: 'text' },
  },
  args: {
    pageTitle: 'Rijksoverheid',
    subtitle: 'Informatie van de Rijksoverheid',
  },
  render: (args) => html`
    <rhs-nav-bar page-title=${args.pageTitle} subtitle=${args.subtitle}>
      <a href="#actueel">Actueel</a>
      <a href="#onderwerpen">Onderwerpen</a>
      <a href="#ministeries">Ministeries</a>
      <a href="#regering">Regering</a>
    </rhs-nav-bar>
  `,
};

export default meta;
type Story = StoryObj<RhsNavBarArgs>;

export const Standaard: Story = {};

export const MetZoekbalk: Story = {
  args: {
    pageTitle: 'Werk',
    subtitle: '',
  },
  render: (args) => html`
    <rhs-nav-bar page-title=${args.pageTitle} subtitle=${args.subtitle}>
      <rhs-search-bar label="Zoeken binnen Werk" clearable></rhs-search-bar>
    </rhs-nav-bar>
  `,
};
