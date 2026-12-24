import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsPaginationArgs {
  current: number;
  total: number;
  label: string;
  hrefTemplate: string;
}

const meta: Meta<RhsPaginationArgs> = {
  title: 'Navigatie/Paginering (rhs-pagination)',
  component: 'rhs-pagination',
  argTypes: {
    current: { control: { type: 'number', min: 1, max: 20 } },
    total: { control: { type: 'number', min: 1, max: 20 } },
    label: { control: 'text' },
    hrefTemplate: { name: 'href-template', control: 'text' },
  },
  args: {
    current: 3,
    total: 12,
    label: 'Paginering zoekresultaten',
    hrefTemplate: '#pagina-{page}',
  },
  render: (args) => html`
    <rhs-pagination
      current=${args.current}
      total=${args.total}
      label=${args.label}
      href-template=${args.hrefTemplate}
    ></rhs-pagination>
  `,
};

export default meta;
type Story = StoryObj<RhsPaginationArgs>;

export const Standaard: Story = {};

export const EerstePagina: Story = {
  args: {
    current: 1,
    total: 5,
  },
};
