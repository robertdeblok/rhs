import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

interface RhsCheckboxGroupArgs {
  legend: string;
  name: string;
  error: string;
  required: boolean;
}

const meta: Meta<RhsCheckboxGroupArgs> = {
  title: 'Formulieren/Aankruisvakken (rhs-checkbox-group)',
  component: 'rhs-checkbox-group',
  argTypes: {
    legend: { control: 'text' },
    name: { control: 'text' },
    error: { control: 'text' },
    required: { control: 'boolean' },
  },
  args: {
    legend: 'Waar gaat uw vraag over?',
    name: 'onderwerpen',
    error: '',
    required: false,
  },
  render: (args) => html`
    <rhs-checkbox-group
      legend=${args.legend}
      name=${args.name}
      error=${args.error}
      ?required=${args.required}
    >
      <label><input type="checkbox" value="werk" /> Werk en inkomen</label>
      <label><input type="checkbox" value="belastingen" /> Belastingen en toeslagen</label>
      <label><input type="checkbox" value="wonen" /> Bouwen en wonen</label>
    </rhs-checkbox-group>
  `,
};

export default meta;
type Story = StoryObj<RhsCheckboxGroupArgs>;

export const Standaard: Story = {};

export const MetFoutmelding: Story = {
  args: {
    required: true,
    error: 'Kies minstens één onderwerp.',
  },
};
