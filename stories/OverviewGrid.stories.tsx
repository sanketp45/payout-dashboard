import type { Meta, StoryObj } from '@storybook/react';
import { OverviewGrid } from '../src/components/OverviewGrid';

const meta = {
  title: 'Components/OverviewGrid',
  component: OverviewGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div
        style={{
          padding: '40px',
          background: 'var(--pd-color-surface-default)',
          minHeight: '100vh',
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof OverviewGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
