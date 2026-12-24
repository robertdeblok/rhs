import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsFooterArgs {
  payoff: string;
}

const meta: Meta<RhsFooterArgs> = {
  title: 'Navigatie/Footer (rhs-footer)',
  component: 'rhs-footer',
  argTypes: {
    payoff: { control: 'text' },
  },
  args: {
    payoff: 'De Rijksoverheid. Voor Nederland',
  },
  render: (args) => html`
    <rhs-footer payoff=${args.payoff}>
      <section>
        <h2>Service</h2>
        <ul>
          <li><a href="https://www.rijksoverheid.nl/contact">Contact</a></li>
          <li><a href="https://www.rijksoverheid.nl/abonneren">Abonneren</a></li>
          <li><a href="https://www.rijksoverheid.nl/rss">RSS</a></li>
          <li><a href="https://www.rijksoverheid.nl/sitemap">Sitemap</a></li>
        </ul>
      </section>
      <section>
        <h2>Over deze site</h2>
        <ul>
          <li><a href="https://www.rijksoverheid.nl/copyright">Copyright</a></li>
          <li><a href="https://www.rijksoverheid.nl/privacy">Privacy</a></li>
          <li><a href="https://www.rijksoverheid.nl/cookies">Cookies</a></li>
          <li><a href="https://www.rijksoverheid.nl/toegankelijkheid">Toegankelijkheid</a></li>
        </ul>
      </section>
    </rhs-footer>
  `,
};

export default meta;
type Story = StoryObj<RhsFooterArgs>;

export const Standaard: Story = {};
