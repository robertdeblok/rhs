import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

interface RhsTextInputArgs {
  label: string;
  name: string;
  type: 'text' | 'email' | 'tel' | 'url' | 'number' | 'password' | 'search';
  value: string;
  helpText: string;
  error: string;
  required: boolean;
  autocomplete: string;
  maxlength: number;
}

const meta: Meta<RhsTextInputArgs> = {
  title: 'Formulieren/Tekstveld (rhs-text-input)',
  component: 'rhs-text-input',
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'tel', 'url', 'number', 'password', 'search'] },
    label: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    helpText: { control: 'text' },
    error: { control: 'text' },
    required: { control: 'boolean' },
    autocomplete: { control: 'text' },
    maxlength: { control: 'number' },
  },
  args: {
    label: 'E-mailadres',
    name: 'email',
    type: 'email',
    value: '',
    helpText: 'We gebruiken uw e-mailadres alleen om uw vraag te beantwoorden.',
    error: '',
    required: true,
    autocomplete: 'email',
    maxlength: 120,
  },
  render: (args) => html`
    <div style="max-width: 520px;">
      <rhs-text-input
        label=${args.label}
        name=${args.name}
        type=${args.type}
        value=${args.value}
        help-text=${args.helpText}
        error=${args.error}
        ?required=${args.required}
        autocomplete=${args.autocomplete}
        maxlength=${args.maxlength}
      ></rhs-text-input>
    </div>
  `,
};

export default meta;
type Story = StoryObj<RhsTextInputArgs>;

export const Standaard: Story = {};

export const MetFoutmelding: Story = {
  args: {
    value: 'ongeldig-adres',
    error: 'Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.',
  },
};
