import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import {
  RHS_BUTTON_ICON_POSITIONS,
  RHS_BUTTON_SIZES,
  RHS_BUTTON_TYPES,
  RHS_BUTTON_VARIANTS,
  RHS_ICONS,
  type RhsButtonIconPosition,
  type RhsButtonSize,
  type RhsButtonType,
  type RhsButtonVariant,
} from '@rhs/components';

interface RhsButtonArgs {
  label: string;
  variant: RhsButtonVariant;
  size: RhsButtonSize;
  icon: string;
  iconPosition: RhsButtonIconPosition;
  iconOnly: boolean;
  href: string;
  type: RhsButtonType;
  disabled: boolean;
}

const meta: Meta<RhsButtonArgs> = {
  title: 'Basis/Knop (rhs-button)',
  component: 'rhs-button',
  argTypes: {
    label: {
      name: 'Label (slot)',
      control: 'text',
      description: 'Tekst tussen de `<rhs-button>`-tags.',
    },
    variant: {
      control: 'select',
      options: [...RHS_BUTTON_VARIANTS],
    },
    size: {
      control: 'select',
      options: [...RHS_BUTTON_SIZES],
    },
    icon: {
      control: 'select',
      options: ['', ...RHS_ICONS],
    },
    iconPosition: {
      name: 'icon-position',
      control: 'radio',
      options: [...RHS_BUTTON_ICON_POSITIONS],
    },
    iconOnly: {
      name: 'icon-only',
      control: 'boolean',
    },
    href: {
      control: 'text',
    },
    type: {
      control: 'select',
      options: [...RHS_BUTTON_TYPES],
    },
    disabled: {
      control: 'boolean',
    },
  },
  args: {
    label: 'Opslaan',
    variant: 'default',
    size: 'medium',
    icon: '',
    iconPosition: 'start',
    iconOnly: false,
    href: '',
    type: 'button',
    disabled: false,
  },
  render: (args) => html`
    <rhs-button
      variant=${args.variant}
      size=${args.size}
      icon=${args.icon || ''}
      icon-position=${args.iconPosition}
      ?icon-only=${args.iconOnly}
      href=${args.href || ''}
      type=${args.type}
      ?disabled=${args.disabled}
    >${args.label}</rhs-button>
  `,
};

export default meta;
type Story = StoryObj<RhsButtonArgs>;

export const Standaard: Story = {};

export const CallToAction: Story = {
  args: {
    label: 'Aanvraag starten',
    variant: 'cta',
    icon: 'arrow-right',
    iconPosition: 'end',
  },
};

export const AlleVarianten: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
      <rhs-button variant="default">Default</rhs-button>
      <rhs-button variant="cta">Call to action</rhs-button>
      <rhs-button variant="ghost">Ghost</rhs-button>
      <rhs-button variant="link">Link-knop</rhs-button>
      <rhs-button variant="white">White</rhs-button>
      <rhs-button variant="gray">Gray</rhs-button>
      <rhs-button variant="default" disabled>Uitgeschakeld</rhs-button>
    </div>
  `,
};

export const AlleMaten: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
      <rhs-button size="small">Small (40 px)</rhs-button>
      <rhs-button size="medium">Medium (48 px)</rhs-button>
      <rhs-button size="large">Large (56 px)</rhs-button>
    </div>
  `,
};

export const MetIcoonEnIconOnly: Story = {
  render: () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
      <rhs-button icon="download" icon-position="start">Download pdf</rhs-button>
      <rhs-button variant="cta" icon="arrow-right" icon-position="end">Volgende stap</rhs-button>
      <rhs-button variant="ghost" icon="search" icon-only>Zoeken</rhs-button>
      <rhs-button variant="white" href="https://www.rijksoverheid.nl" icon="external" icon-position="end">
        Naar Rijksoverheid.nl
      </rhs-button>
    </div>
  `,
};
