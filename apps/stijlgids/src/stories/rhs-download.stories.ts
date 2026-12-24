import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsDownloadArgs {
  href: string;
  title: string;
  type: string;
  date: string;
  format: string;
  size: string;
  pages: string;
}

const meta: Meta<RhsDownloadArgs> = {
  title: 'Inhoud/Download (rhs-download)',
  component: 'rhs-download',
  argTypes: {
    href: { control: 'text' },
    title: { control: 'text' },
    type: { control: 'text' },
    date: { control: 'text' },
    format: { control: 'text' },
    size: { control: 'text' },
    pages: { control: 'text' },
  },
  args: {
    href: 'data:text/plain;charset=utf-8,Voorbeelddocument%20RHS%20Stijlgids',
    title: 'Overzicht bedragen wettelijk minimumloon 2027',
    type: 'Publicatie',
    date: '23 december 2026',
    format: 'PDF',
    size: '240 kB',
    pages: "4 pagina's",
  },
  render: (args) => html`
    <rhs-download
      href=${args.href}
      title=${args.title}
      type=${args.type}
      date=${args.date}
      format=${args.format}
      size=${args.size}
      pages=${args.pages}
    ></rhs-download>
  `,
};

export default meta;
type Story = StoryObj<RhsDownloadArgs>;

export const Standaard: Story = {};
