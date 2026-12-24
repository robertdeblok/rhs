import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsLinksListArgs {
  heading: string;
  headingLevel: number;
  columns: number;
}

const meta: Meta<RhsLinksListArgs> = {
  title: 'Navigatie/Linklijst (rhs-links-list)',
  component: 'rhs-links-list',
  argTypes: {
    heading: { control: 'text' },
    headingLevel: {
      name: 'heading-level',
      control: 'select',
      options: [2, 3, 4, 5, 6],
    },
    columns: {
      control: 'radio',
      options: [1, 2],
    },
  },
  args: {
    heading: 'Zie ook',
    headingLevel: 2,
    columns: 1,
  },
  render: (args) => html`
    <rhs-links-list
      heading=${args.heading}
      heading-level=${args.headingLevel}
      columns=${args.columns}
    >
      <ul>
        <li><a href="https://www.rijksoverheid.nl/onderwerpen/minimumloon/bedragen-minimumloon">Bedragen minimumloon</a></li>
        <li><a href="https://www.rijksoverheid.nl/onderwerpen/minimumloon/rekenhulp-minimumloon-berekenen">Rekenhulp minimumloon berekenen</a></li>
        <li><a href="https://www.rijksoverheid.nl/onderwerpen/minimumloon/vraag-en-antwoord">Vraag en antwoord over minimumloon</a></li>
        <li><a href="https://www.rijksoverheid.nl/onderwerpen/vakantiedagen-en-vakantiegeld">Vakantiedagen en vakantiegeld</a></li>
      </ul>
    </rhs-links-list>
  `,
};

export default meta;
type Story = StoryObj<RhsLinksListArgs>;

export const Standaard: Story = {};

export const TweeKolommen: Story = {
  args: {
    heading: 'Gerelateerde onderwerpen',
    headingLevel: 2,
    columns: 2,
  },
};
