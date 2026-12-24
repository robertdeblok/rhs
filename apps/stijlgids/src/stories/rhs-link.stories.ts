import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { RHS_ICONS } from '@rhs/components';

interface RhsLinkArgs {
  label: string;
  href: string;
  external: boolean;
  icon: string;
}

const meta: Meta<RhsLinkArgs> = {
  title: 'Basis/Link (rhs-link)',
  component: 'rhs-link',
  argTypes: {
    label: {
      name: 'Label (slot)',
      control: 'text',
      description: 'Zichtbare linktekst tussen de `<rhs-link>`-tags.',
    },
    href: {
      control: 'text',
    },
    external: {
      control: 'boolean',
    },
    icon: {
      control: 'select',
      options: ['', ...RHS_ICONS],
    },
  },
  args: {
    label: 'Bekijk de bedragen van het minimumloon',
    href: '/onderwerpen/minimumloon/bedragen-minimumloon',
    external: false,
    icon: '',
  },
  render: (args) => html`
    <rhs-link href=${args.href} ?external=${args.external} icon=${args.icon || ''}>
      ${args.label}
    </rhs-link>
  `,
};

export default meta;
type Story = StoryObj<RhsLinkArgs>;

export const Standaard: Story = {};

export const ExterneLink: Story = {
  args: {
    label: 'Wettenbank op overheid.nl',
    href: 'https://wetten.overheid.nl',
    external: true,
    icon: '',
  },
};

export const AlleVarianten: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 12px;">
      <rhs-link href="/onderwerpen/minimumloon">Interne link naar onderwerp</rhs-link>
      <rhs-link href="https://wetten.overheid.nl" external>Externe link naar overheid.nl</rhs-link>
      <rhs-link href="/documenten/brochure.pdf" icon="download">Direct naar document</rhs-link>
      <rhs-link href="/volgende" icon="arrow-right">Ga verder</rhs-link>
    </div>
  `,
};
