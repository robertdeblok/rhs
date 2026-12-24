import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const PLACEHOLDER_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'><rect width='640' height='400' fill='%23154273'/><rect x='48' y='280' width='240' height='16' fill='%23ffffff' opacity='0.85'/><rect x='48' y='312' width='160' height='12' fill='%23ffb612'/></svg>";

interface RhsCardArgs {
  variant: 'default' | 'solid' | 'photo';
  href: string;
  title: string;
  headingLevel: 2 | 3 | 4 | 5 | 6;
  image: string;
  imageAlt: string;
  credits: string;
  date: string;
  external: boolean;
}

const meta: Meta<RhsCardArgs> = {
  title: 'Inhoud/Kaart (rhs-card)',
  component: 'rhs-card',
  argTypes: {
    variant: { control: 'select', options: ['default', 'solid', 'photo'] },
    headingLevel: { control: 'select', options: [2, 3, 4, 5, 6] },
    href: { control: 'text' },
    title: { control: 'text' },
    image: { control: 'text' },
    imageAlt: { control: 'text' },
    credits: { control: 'text' },
    date: { control: 'text' },
    external: { control: 'boolean' },
  },
  args: {
    variant: 'default',
    href: '#minimumloon',
    title: 'Bedragen minimumloon 2027',
    headingLevel: 3,
    image: PLACEHOLDER_SVG,
    imageAlt: 'Illustratie bij minimumloon',
    credits: 'Beeld: illustratie stijlgids',
    date: '1 januari 2027',
    external: false,
  },
  render: (args) => html`
    <div style="max-width: 360px;">
      <rhs-card
        variant=${args.variant}
        href=${args.href}
        title=${args.title}
        heading-level=${args.headingLevel}
        image=${args.image}
        image-alt=${args.imageAlt}
        credits=${args.credits}
        date=${args.date}
        ?external=${args.external}
      >
        <p>Bekijk de wettelijke minimumuurlonen per leeftijd per 1 januari 2027.</p>
      </rhs-card>
    </div>
  `,
};

export default meta;
type Story = StoryObj<RhsCardArgs>;

export const Standaard: Story = {};

export const Gevuld: Story = {
  args: {
    variant: 'solid',
    image: '',
    imageAlt: '',
    credits: '',
    date: '',
    title: 'Belangrijke wijzigingen per 1 januari',
  },
};

export const Fotokaart: Story = {
  args: {
    variant: 'photo',
    title: 'Minister-president',
    date: '',
    credits: 'Portret: illustratie stijlgids',
  },
};
