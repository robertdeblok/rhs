import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { RHS_ICONS } from '@rhs/components';

interface RhsIconArgs {
  name: string;
  label: string;
}

const meta: Meta<RhsIconArgs> = {
  title: 'Basis/Icoon (rhs-icon)',
  component: 'rhs-icon',
  argTypes: {
    name: {
      control: 'select',
      options: [...RHS_ICONS],
    },
    label: {
      control: 'text',
    },
  },
  args: {
    name: 'info',
    label: '',
  },
  render: (args) => html`
    <rhs-icon name=${args.name} label=${args.label || ''}></rhs-icon>
  `,
};

export default meta;
type Story = StoryObj<RhsIconArgs>;

export const Standaard: Story = {};

export const MetLabel: Story = {
  args: {
    name: 'warning',
    label: 'Waarschuwing',
  },
};

export const AlleIconen: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px;">
      ${RHS_ICONS.map(
        (iconName) => html`
          <div style="display: flex; align-items: center; gap: 8px; padding: 8px; border: 1px solid var(--rhs-color-border-subtle); border-radius: 4px;">
            <rhs-icon name=${iconName}></rhs-icon>
            <code style="font-size: 13px;">${iconName}</code>
          </div>
        `
      )}
    </div>
  `,
};
