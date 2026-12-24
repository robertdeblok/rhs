import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsRelatedArgs {
  heading: string;
  headingLevel: number;
}

const meta: Meta<RhsRelatedArgs> = {
  title: 'Navigatie/Zie ook (rhs-related)',
  component: 'rhs-related',
  argTypes: {
    heading: { control: 'text' },
    headingLevel: { name: 'heading-level', control: 'select', options: [2, 3, 4, 5, 6] },
  },
  args: {
    heading: 'Zie ook',
    headingLevel: 2,
  },
  render: (args) => html`
    <rhs-related heading=${args.heading} heading-level=${args.headingLevel}>
      <rhs-links-list>
        <ul>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/minimumloon/bedragen-minimumloon">Bedragen minimumloon 2027</a></li>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/vakantiedagen-en-vakantiegeld">Vakantiedagen en vakantiegeld</a></li>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/uitkering-bij-werkloosheid">Uitkering bij werkloosheid (WW)</a></li>
        </ul>
      </rhs-links-list>
    </rhs-related>
  `,
};

export default meta;
type Story = StoryObj<RhsRelatedArgs>;

export const Standaard: Story = {};
