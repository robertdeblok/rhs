import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

interface RhsFeedbackArgs {
  question: string;
  yesLabel: string;
  noLabel: string;
  confirmation: string;
}

const meta: Meta<RhsFeedbackArgs> = {
  title: 'Formulieren/Feedbackvraag (rhs-feedback)',
  component: 'rhs-feedback',
  argTypes: {
    question: { control: 'text' },
    yesLabel: { control: 'text' },
    noLabel: { control: 'text' },
    confirmation: { control: 'text' },
  },
  args: {
    question: 'Helpt deze informatie u verder?',
    yesLabel: 'Ja',
    noLabel: 'Nee',
    confirmation: 'Bedankt voor uw feedback.',
  },
  render: (args) => html`
    <div style="max-width: 768px;">
      <rhs-feedback
        question=${args.question}
        yes-label=${args.yesLabel}
        no-label=${args.noLabel}
        confirmation=${args.confirmation}
      ></rhs-feedback>
    </div>
  `,
};

export default meta;
type Story = StoryObj<RhsFeedbackArgs>;

export const Standaard: Story = {};
