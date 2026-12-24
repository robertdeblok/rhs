import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsMetaDataArgs {
  type: string;
  date: string;
  format: string;
  size: string;
}

const meta: Meta<RhsMetaDataArgs> = {
  title: 'Basis/Metadata (rhs-meta-data)',
  component: 'rhs-meta-data',
  argTypes: {
    type: { control: 'text' },
    date: { control: 'text' },
    format: { control: 'text' },
    size: { control: 'text' },
  },
  args: {
    type: 'Publicatie',
    date: '23 december 2026',
    format: 'PDF',
    size: '240 kB',
  },
  render: (args) => html`
    <rhs-meta-data
      type=${args.type}
      date=${args.date}
      format=${args.format}
      size=${args.size}
    ></rhs-meta-data>
  `,
};

export default meta;
type Story = StoryObj<RhsMetaDataArgs>;

export const Standaard: Story = {};

export const Nieuwsbericht: Story = {
  args: {
    type: 'Nieuwsbericht',
    date: '14 december 2026',
    format: '',
    size: '',
  },
};
