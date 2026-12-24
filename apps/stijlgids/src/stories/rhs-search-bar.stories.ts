import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsSearchBarArgs {
  action: string;
  name: string;
  label: string;
  value: string;
  maxlength: number;
  clearable: boolean;
}

const meta: Meta<RhsSearchBarArgs> = {
  title: 'Navigatie/Zoekveld (rhs-search-bar)',
  component: 'rhs-search-bar',
  argTypes: {
    action: { control: 'text' },
    name: { control: 'text' },
    label: { control: 'text' },
    value: { control: 'text' },
    maxlength: { control: 'number' },
    clearable: { control: 'boolean' },
  },
  args: {
    action: '',
    name: 'q',
    label: 'Zoeken op Rijksoverheid.nl',
    value: '',
    maxlength: 100,
    clearable: true,
  },
  render: (args) => html`
    <rhs-search-bar
      action=${args.action}
      name=${args.name}
      label=${args.label}
      value=${args.value}
      maxlength=${args.maxlength}
      ?clearable=${args.clearable}
    ></rhs-search-bar>
  `,
};

export default meta;
type Story = StoryObj<RhsSearchBarArgs>;

export const Standaard: Story = {};

export const MetWaardeEnWisknop: Story = {
  args: {
    value: 'minimumloon 2027',
    clearable: true,
  },
};
