import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const HERO_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 420'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23154273'/><stop offset='1' stop-color='%2301689b'/></linearGradient></defs><rect width='1200' height='420' fill='url(%23g)'/><circle cx='980' cy='110' r='160' fill='%23ffffff' opacity='0.08'/></svg>";

interface RhsHeroArgs {
  height: 'low' | 'high';
  block: 'top-tasks' | 'text' | 'attention';
  image: string;
  imageAlt: string;
  credits: string;
}

const meta: Meta<RhsHeroArgs> = {
  title: 'Inhoud/Hero (rhs-hero)',
  component: 'rhs-hero',
  parameters: { layout: 'fullscreen' },
  argTypes: {
    height: { control: 'select', options: ['low', 'high'] },
    block: { control: 'select', options: ['top-tasks', 'text', 'attention'] },
    image: { control: 'text' },
    imageAlt: { control: 'text' },
    credits: { control: 'text' },
  },
  args: {
    height: 'high',
    block: 'top-tasks',
    image: HERO_SVG,
    imageAlt: '',
    credits: 'Beeld: illustratie stijlgids',
  },
  render: (args) => html`
    <rhs-hero
      height=${args.height}
      block=${args.block}
      image=${args.image}
      image-alt=${args.imageAlt}
      credits=${args.credits}
    >
      <rhs-links-list heading="Veelbekeken" heading-level="2">
        <ul>
          <li><a href="#minimumloon">Bedragen minimumloon 2027</a></li>
          <li><a href="#schoolvakanties">Overzicht schoolvakanties 2026–2027</a></li>
          <li><a href="#paspoort">Paspoort of identiteitskaart aanvragen</a></li>
          <li><a href="#zorg">Overstappen van zorgverzekeraar</a></li>
        </ul>
      </rhs-links-list>
    </rhs-hero>
  `,
};

export default meta;
type Story = StoryObj<RhsHeroArgs>;

export const Toptaken: Story = {};

export const Attentieblok: Story = {
  args: {
    height: 'low',
    block: 'attention',
  },
  render: (args) => html`
    <rhs-hero height=${args.height} block=${args.block} image=${args.image} image-alt=${args.imageAlt}>
      <rhs-heading level="2" appearance="h3">Belangrijke mededeling</rhs-heading>
      <rhs-rich-text>
        <p>Per 1 januari 2027 veranderen meerdere wetten en regelingen voor werk en inkomen.</p>
      </rhs-rich-text>
    </rhs-hero>
  `,
};
