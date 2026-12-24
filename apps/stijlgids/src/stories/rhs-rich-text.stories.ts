import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import {
  RHS_RICH_TEXT_SIZES,
  RHS_RICH_TEXT_VARIANTS,
  type RhsRichTextSize,
  type RhsRichTextVariant,
} from '@rhs/components';

interface RhsRichTextArgs {
  size: RhsRichTextSize;
  variant: RhsRichTextVariant;
}

const meta: Meta<RhsRichTextArgs> = {
  title: 'Basis/Tekstblok (rhs-rich-text)',
  component: 'rhs-rich-text',
  argTypes: {
    size: {
      control: 'select',
      options: [...RHS_RICH_TEXT_SIZES],
    },
    variant: {
      control: 'select',
      options: [...RHS_RICH_TEXT_VARIANTS],
    },
  },
  args: {
    size: 'default',
    variant: 'default',
  },
  render: (args) => html`
    <rhs-rich-text size=${args.size} variant=${args.variant}>
      <p>
        Vanaf 1 januari 2027 geldt het wettelijk minimumuurloon voor alle werknemers van 15 jaar en
        ouder. De hoogte hangt af van uw leeftijd.
      </p>
      <ul>
        <li>Brutobedragen gelden per gewerkt uur.</li>
        <li>Voor jongeren onder de 21 jaar gelden vaste jeugdlonen.</li>
      </ul>
      <p>
        Bekijk ook de <a href="https://www.rijksoverheid.nl/onderwerpen/minimumloon">uitleg over het minimumloon</a>.
      </p>
    </rhs-rich-text>
  `,
};

export default meta;
type Story = StoryObj<RhsRichTextArgs>;

export const Standaard: Story = {};

export const BelangrijkeInleiding: Story = {
  args: {
    size: 'large',
    variant: 'important',
  },
};

export const KleinTekstblok: Story = {
  args: {
    size: 'small',
    variant: 'default',
  },
};
