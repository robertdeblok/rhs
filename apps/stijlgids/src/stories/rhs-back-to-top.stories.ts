import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsBackToTopArgs {
  target: string;
  label: string;
}

const meta: Meta<RhsBackToTopArgs> = {
  title: 'Navigatie/Terug naar boven (rhs-back-to-top)',
  component: 'rhs-back-to-top',
  argTypes: {
    target: { control: 'text' },
    label: { control: 'text' },
  },
  args: {
    target: '#top',
    label: 'Terug naar boven',
  },
  render: (args) => html`
    <div id="top">
      <rhs-back-to-top target=${args.target} label=${args.label}></rhs-back-to-top>
    </div>
  `,
};

export default meta;
type Story = StoryObj<RhsBackToTopArgs>;

export const Standaard: Story = {};

export const AangepastLabel: Story = {
  args: {
    target: '#top',
    label: 'Naar begin van overzicht',
  },
};
