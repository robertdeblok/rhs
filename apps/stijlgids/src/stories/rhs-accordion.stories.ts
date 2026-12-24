import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsAccordionArgs {
  heading: string;
  headingLevel: number;
  single: boolean;
}

const meta: Meta<RhsAccordionArgs> = {
  title: 'Inhoud/Accordeon (rhs-accordion)',
  component: 'rhs-accordion',
  argTypes: {
    heading: { control: 'text' },
    headingLevel: {
      name: 'heading-level',
      control: 'select',
      options: [2, 3, 4, 5, 6],
    },
    single: { control: 'boolean' },
  },
  args: {
    heading: 'Veelgestelde vragen',
    headingLevel: 2,
    single: false,
  },
  render: (args) => html`
    <rhs-accordion
      heading=${args.heading}
      heading-level=${args.headingLevel}
      ?single=${args.single}
    >
      <rhs-accordion-item title="Voor wie geldt het wettelijk minimumuurloon?" open>
        <p>Het wettelijk minimumuurloon geldt voor alle werknemers vanaf 15 jaar in Nederland.</p>
      </rhs-accordion-item>
      <rhs-accordion-item title="Wanneer veranderen de bedragen?">
        <p>De bedragen van het minimumloon worden elk jaar op 1 januari en 1 juli aangepast.</p>
      </rhs-accordion-item>
      <rhs-accordion-item title="Hoe bereken ik mijn maandloon?">
        <p>Het maandloon hangt af van het aantal gewerkte uren in een maand vermenigvuldigd met het minimumuurloon.</p>
      </rhs-accordion-item>
    </rhs-accordion>
  `,
};

export default meta;
type Story = StoryObj<RhsAccordionArgs>;

export const Standaard: Story = {};

export const EnkelItemOpen: Story = {
  args: {
    heading: 'Veelgestelde vragen (één tegelijk)',
    headingLevel: 2,
    single: true,
  },
};
