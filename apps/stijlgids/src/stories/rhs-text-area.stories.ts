import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

interface RhsTextAreaArgs {
  label: string;
  name: string;
  rows: number;
  value: string;
  helpText: string;
  error: string;
  required: boolean;
  maxlength: number;
}

const meta: Meta<RhsTextAreaArgs> = {
  title: 'Formulieren/Tekstvak (rhs-text-area)',
  component: 'rhs-text-area',
  argTypes: {
    label: { control: 'text' },
    name: { control: 'text' },
    rows: { control: 'number' },
    value: { control: 'text' },
    helpText: { control: 'text' },
    error: { control: 'text' },
    required: { control: 'boolean' },
    maxlength: { control: 'number' },
  },
  args: {
    label: 'Uw vraag',
    name: 'vraag',
    rows: 5,
    value: '',
    helpText: 'Vermeld geen burgerservicenummer (BSN) of andere vertrouwelijke gegevens.',
    error: '',
    required: true,
    maxlength: 1000,
  },
  render: (args) => html`
    <div style="max-width: 560px;">
      <rhs-text-area
        label=${args.label}
        name=${args.name}
        rows=${args.rows}
        value=${args.value}
        help-text=${args.helpText}
        error=${args.error}
        ?required=${args.required}
        maxlength=${args.maxlength}
      ></rhs-text-area>
    </div>
  `,
};

export default meta;
type Story = StoryObj<RhsTextAreaArgs>;

export const Standaard: Story = {};

export const MetFoutmelding: Story = {
  args: {
    error: 'Vul uw vraag in voordat u het formulier verstuurt.',
  },
};
