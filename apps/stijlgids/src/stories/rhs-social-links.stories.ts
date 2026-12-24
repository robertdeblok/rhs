import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

interface RhsSocialLinksArgs {
  heading: string;
  headingLevel: 2 | 3 | 4 | 5 | 6;
}

const meta: Meta<RhsSocialLinksArgs> = {
  title: 'Navigatie/Sociale media (rhs-social-links)',
  component: 'rhs-social-links',
  argTypes: {
    heading: { control: 'text' },
    headingLevel: { control: 'select', options: [2, 3, 4, 5, 6] },
  },
  args: {
    heading: 'Volg de Rijksoverheid op sociale media',
    headingLevel: 2,
  },
  render: (args) => html`
    <rhs-social-links heading=${args.heading} heading-level=${args.headingLevel}>
      <rhs-social-link network="linkedin" href="https://www.linkedin.com"></rhs-social-link>
      <rhs-social-link network="instagram" href="https://www.instagram.com"></rhs-social-link>
      <rhs-social-link network="youtube" href="https://www.youtube.com"></rhs-social-link>
      <rhs-social-link network="x" href="https://x.com"></rhs-social-link>
      <rhs-social-link network="rss" href="#rss">RSS-feed nieuws</rhs-social-link>
    </rhs-social-links>
  `,
};

export default meta;
type Story = StoryObj<RhsSocialLinksArgs>;

export const Standaard: Story = {};
