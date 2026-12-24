import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { RHS_NOTIFICATION_TYPES, type RhsNotificationType } from '@rhs/components';

interface RhsNotificationArgs {
  type: RhsNotificationType;
  heading: string;
  body: string;
}

const meta: Meta<RhsNotificationArgs> = {
  title: 'Inhoud/Melding (rhs-notification)',
  component: 'rhs-notification',
  argTypes: {
    type: {
      control: 'select',
      options: [...RHS_NOTIFICATION_TYPES],
    },
    heading: { control: 'text' },
    body: {
      name: 'Tekst (slot)',
      control: 'text',
    },
  },
  args: {
    type: 'information',
    heading: 'Nieuwe bedragen vanaf 1 januari 2027',
    body: 'De onderstaande brutobedragen gelden per uur voor werknemers van 15 jaar en ouder.',
  },
  render: (args) => html`
    <rhs-notification type=${args.type} heading=${args.heading}>
      <p style="margin: 0;">${args.body}</p>
    </rhs-notification>
  `,
};

export default meta;
type Story = StoryObj<RhsNotificationArgs>;

export const Standaard: Story = {};

export const AlleTypen: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <rhs-notification type="information" heading="Informatie">
        <p style="margin: 0;">De nieuwe bedragen gaan in op 1 januari 2027.</p>
      </rhs-notification>
      <rhs-notification type="confirmation" heading="Opgeslagen">
        <p style="margin: 0;">Uw gegevens zijn succesvol opgeslagen.</p>
      </rhs-notification>
      <rhs-notification type="warning" heading="Let op">
        <p style="margin: 0;">Controleer of uw cao afwijkende afspraken bevat.</p>
      </rhs-notification>
      <rhs-notification type="error" heading="Er is iets misgegaan">
        <p style="margin: 0;">Vul alle verplichte velden in om verder te gaan.</p>
      </rhs-notification>
    </div>
  `,
};
