import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsBreadcrumbsArgs {
  label: string;
}

const meta: Meta<RhsBreadcrumbsArgs> = {
  title: 'Navigatie/Kruimelpad (rhs-breadcrumbs)',
  component: 'rhs-breadcrumbs',
  argTypes: {
    label: { control: 'text' },
  },
  args: {
    label: 'Kruimelpad',
  },
  render: (args) => html`
    <rhs-breadcrumbs label=${args.label}>
      <ol>
        <li><a href="#home">Home</a></li>
        <li><a href="#onderwerpen">Onderwerpen</a></li>
        <li><a href="#werk">Werk</a></li>
        <li><span>Minimumloon</span></li>
      </ol>
    </rhs-breadcrumbs>
  `,
};

export default meta;
type Story = StoryObj<RhsBreadcrumbsArgs>;

export const Standaard: Story = {};

export const DirecteItems: Story = {
  args: {
    label: 'Navigatiepad',
  },
  render: (args) => html`
    <rhs-breadcrumbs label=${args.label}>
      <ol>
        <li><a href="#home">Home</a></li>
        <li><a href="#werk">Werk</a></li>
        <li><span>Bedragen minimumloon 2027</span></li>
      </ol>
    </rhs-breadcrumbs>
  `,
};
