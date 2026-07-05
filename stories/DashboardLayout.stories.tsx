import type { Meta, StoryObj } from '@storybook/react';
import { DashboardLayout } from '../src/components/DashboardLayout';

const meta = {
  title: 'Components/DashboardLayout',
  component: DashboardLayout,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof DashboardLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <DashboardLayout>
      <p
        style={{
          fontFamily: 'var(--pd-font-family)',
          fontSize: 'var(--pd-font-size-sm)',
          color: 'var(--pd-color-text-secondary)',
        }}
      >
        Page content goes here
      </p>
    </DashboardLayout>
  ),
};
