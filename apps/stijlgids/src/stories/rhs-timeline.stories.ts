import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

interface RhsTimelineArgs {
  title: string;
  introduction: string;
  headingLevel: 2 | 3 | 4 | 5 | 6;
  toggleAll: boolean;
}

const meta: Meta<RhsTimelineArgs> = {
  title: 'Inhoud/Tijdlijn (rhs-timeline)',
  component: 'rhs-timeline',
  argTypes: {
    title: { control: 'text' },
    introduction: { control: 'text' },
    headingLevel: { control: 'select', options: [2, 3, 4, 5, 6] },
    toggleAll: { control: 'boolean' },
  },
  args: {
    title: 'Belangrijke data bij overstappen zorgverzekering',
    introduction: 'Bekijk per datum wat u moet regelen als u wilt overstappen naar een andere zorgverzekeraar.',
    headingLevel: 2,
    toggleAll: true,
  },
  render: (args) => html`
    <rhs-timeline
      title=${args.title}
      introduction=${args.introduction}
      heading-level=${args.headingLevel}
      ?toggle-all=${args.toggleAll}
    >
      <rhs-timeline-item title="Uiterlijk 12 november" subtitle="Premies en voorwaarden bekend" open>
        <p>Zorgverzekeraars maken uiterlijk 12 november de premie en polisvoorwaarden voor het nieuwe jaar bekend.</p>
      </rhs-timeline-item>
      <rhs-timeline-item title="Uiterlijk 31 december" subtitle="Oude verzekering opzeggen">
        <p>Zeg uw huidige zorgverzekering vóór 1 januari op. Meestal regelt uw nieuwe verzekeraar dit automatisch.</p>
      </rhs-timeline-item>
      <rhs-timeline-item title="Uiterlijk 31 januari" subtitle="Nieuwe verzekering kiezen">
        <p>Hebt u vóór 1 januari opgezegd, dan hebt u tot en met 31 januari de tijd om een nieuwe verzekering af te sluiten.</p>
      </rhs-timeline-item>
    </rhs-timeline>
  `,
};

export default meta;
type Story = StoryObj<RhsTimelineArgs>;

export const Standaard: Story = {};
