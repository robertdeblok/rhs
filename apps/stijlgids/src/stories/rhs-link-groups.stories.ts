import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsLinkGroupsArgs {
  columns: number;
  headingLevel: number;
}

const meta: Meta<RhsLinkGroupsArgs> = {
  title: 'Navigatie/Gegroepeerde linklijst (rhs-link-groups)',
  component: 'rhs-link-groups',
  argTypes: {
    columns: { control: 'radio', options: [1, 2, 3] },
    headingLevel: { name: 'heading-level', control: 'select', options: [2, 3, 4, 5, 6] },
  },
  args: {
    columns: 3,
    headingLevel: 2,
  },
  render: (args) => html`
    <rhs-link-groups columns=${args.columns} heading-level=${args.headingLevel}>
      <rhs-links-list heading="Loon en inkomen">
        <ul>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/minimumloon">Minimumloon</a></li>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/vakantiedagen-en-vakantiegeld">Vakantiegeld</a></li>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/inkomstenbelasting">Loonheffing en belasting</a></li>
        </ul>
      </rhs-links-list>
      <rhs-links-list heading="Contract en ontslag">
        <ul>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/arbeidsovereenkomst-en-cao">Arbeidsovereenkomst</a></li>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/ontslag">Ontslag en transitievergoeding</a></li>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/flexwerk">Flexibel werken</a></li>
        </ul>
      </rhs-links-list>
      <rhs-links-list heading="Verlof en werktijden">
        <ul>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/werktijden">Werktijden en rusttijden</a></li>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/ouderschapsverlof">Ouderschapsverlof</a></li>
          <li><a href="https://www.rijksoverheid.nl/onderwerpen/ziekteverzuim-van-het-werk">Ziekteverzuim</a></li>
        </ul>
      </rhs-links-list>
    </rhs-link-groups>
  `,
};

export default meta;
type Story = StoryObj<RhsLinkGroupsArgs>;

export const Standaard: Story = {};

export const TweeKolommen: Story = {
  args: {
    columns: 2,
    headingLevel: 2,
  },
};
