import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsMenuArgs {
  prominent: boolean;
  label: string;
}

const meta: Meta<RhsMenuArgs> = {
  title: 'Navigatie/Menu (rhs-menu)',
  component: 'rhs-menu',
  argTypes: {
    prominent: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: {
    prominent: false,
    label: 'Subnavigatie Werk',
  },
  render: (args) => html`
    <rhs-menu ?prominent=${args.prominent} label=${args.label}>
      <rhs-menu-item
        href="#minimumloon"
        title="Minimumloon"
        description="Bedragen, uurloon en regels voor werkgevers en werknemers."
        icon="arrow-right"
        current
      ></rhs-menu-item>
      <rhs-menu-item
        href="#arbeidsovereenkomst"
        title="Arbeidsovereenkomst en cao"
        description="Tijdelijk en vast contract, proeftijd en opzegtermijn."
        icon="arrow-right"
      ></rhs-menu-item>
      <rhs-menu-item
        href="#vakantiedagen"
        title="Vakantiedagen en vakantiegeld"
        description="Wettelijk aantal dagen en uitbetaling van vakantietoeslag."
        icon="arrow-right"
      ></rhs-menu-item>
    </rhs-menu>
  `,
};

export default meta;
type Story = StoryObj<RhsMenuArgs>;

export const Standaard: Story = {};

export const Prominent: Story = {
  args: {
    prominent: true,
    label: 'Themamenu Werk',
  },
};
