import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

interface RhsRadioGroupArgs {
  legend: string;
  name: string;
  value: string;
  error: string;
  required: boolean;
}

const meta: Meta<RhsRadioGroupArgs> = {
  title: 'Formulieren/Keuzerondjes (rhs-radio-group)',
  component: 'rhs-radio-group',
  argTypes: {
    legend: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    error: { control: 'text' },
    required: { control: 'boolean' },
  },
  args: {
    legend: 'Hoe wilt u antwoord ontvangen?',
    name: 'antwoordkanaal',
    value: 'email',
    error: '',
    required: true,
  },
  render: (args) => html`
    <rhs-radio-group
      legend=${args.legend}
      name=${args.name}
      value=${args.value}
      error=${args.error}
      ?required=${args.required}
    >
      <label><input type="radio" value="email" /> Per e-mail</label>
      <label><input type="radio" value="telefoon" /> Telefonisch</label>
      <label><input type="radio" value="post" /> Per post</label>
    </rhs-radio-group>
  `,
};

export default meta;
type Story = StoryObj<RhsRadioGroupArgs>;

export const Standaard: Story = {};

export const MetFoutmelding: Story = {
  args: {
    value: '',
    error: 'Kies hoe u antwoord wilt ontvangen.',
  },
};
