import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import {
  RHS_HEADING_APPEARANCES,
  RHS_HEADING_LEVELS,
  type RhsHeadingAppearance,
  type RhsHeadingLevel,
} from '@rhs/components';

interface RhsHeadingArgs {
  text: string;
  level: RhsHeadingLevel;
  appearance: RhsHeadingAppearance;
}

const meta: Meta<RhsHeadingArgs> = {
  title: 'Basis/Kop (rhs-heading)',
  component: 'rhs-heading',
  argTypes: {
    text: {
      name: 'Tekst (slot)',
      control: 'text',
      description: 'Koptekst tussen de `<rhs-heading>`-tags.',
    },
    level: {
      control: 'select',
      options: [...RHS_HEADING_LEVELS],
    },
    appearance: {
      control: 'select',
      options: ['', ...RHS_HEADING_APPEARANCES],
    },
  },
  args: {
    text: 'Bedragen minimumloon 2027',
    level: 1,
    appearance: '',
  },
  render: (args) => html`
    <rhs-heading level=${args.level} appearance=${args.appearance || ''}>
      ${args.text}
    </rhs-heading>
  `,
};

export default meta;
type Story = StoryObj<RhsHeadingArgs>;

export const Standaard: Story = {};

export const AlleNiveaus: Story = {
  render: () => html`
    <div>
      <rhs-heading level="1">Kopniveau 1 — Paginatitel (40/45 px)</rhs-heading>
      <rhs-heading level="2">Kopniveau 2 — Sectiekop (32/37 px)</rhs-heading>
      <rhs-heading level="3">Kopniveau 3 — Subkop (24/30 px)</rhs-heading>
      <rhs-heading level="4">Kopniveau 4 — Tussenkop (20/26 px)</rhs-heading>
      <rhs-heading level="5">Kopniveau 5 — Kleine kop (18/24 px)</rhs-heading>
      <rhs-heading level="6">Kopniveau 6 — Detailkop (16/22 px)</rhs-heading>
    </div>
  `,
};

export const LosKoppelenNiveauEnOpmaak: Story = {
  args: {
    text: 'Semantisch een h2, visueel opgemaakt als kop 3',
    level: 2,
    appearance: '3',
  },
};
