import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const PLACEHOLDER_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'><rect width='640' height='400' fill='%23154273'/><circle cx='540' cy='90' r='44' fill='%23ffb612' opacity='0.9'/></svg>";

interface RhsCardGridArgs {
  columnWidth: 'small' | 'medium' | 'large';
}

const meta: Meta<RhsCardGridArgs> = {
  title: 'Inhoud/Kaartenraster (rhs-card-grid)',
  component: 'rhs-card-grid',
  argTypes: {
    columnWidth: { control: 'select', options: ['small', 'medium', 'large'] },
  },
  args: {
    columnWidth: 'medium',
  },
  render: (args) => html`
    <rhs-card-grid column-width=${args.columnWidth}>
      <rhs-card
        href="#minimumloon"
        title="Minimumloon 2027"
        image=${PLACEHOLDER_SVG}
        image-alt=""
        date="1 januari 2027"
      >
        <p>Nieuwe bedragen voor het wettelijk minimumuurloon.</p>
      </rhs-card>
      <rhs-card
        href="#zorgverzekering"
        title="Overstappen zorgverzekering"
        image=${PLACEHOLDER_SVG}
        image-alt=""
        date="20 december 2026"
      >
        <p>Belangrijke data voor het kiezen van een zorgpolis.</p>
      </rhs-card>
      <rhs-card
        variant="solid"
        href="#belasting"
        title="Belastingplan 2027"
      >
        <p>Overzicht van maatregelen voor burgers en ondernemers.</p>
      </rhs-card>
    </rhs-card-grid>
  `,
};

export default meta;
type Story = StoryObj<RhsCardGridArgs>;

export const Standaard: Story = {};
