import type { Meta, StoryObj } from '@storybook/react';
import { FilterBar } from '../src/components/FilterBar';

const meta = {
  title: 'Components/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
  argTypes: {
    activePeriod:  { control: 'text' },
    compareLabel:  { control: 'text' },
    granularity:   { control: 'text' },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '24px', background: 'var(--pd-color-surface-default)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    activePeriod: 'Last 7 days',
    compareLabel: 'Previous period',
    granularity: 'Daily',
  },
};

export const Last30Days: Story = {
  name: 'Last 30 days',
  args: {
    activePeriod: 'Last 30 days',
    compareLabel: 'Same period last month',
    granularity: 'Weekly',
  },
};

export const CustomRange: Story = {
  name: 'Custom date range',
  args: {
    activePeriod: '1 Jun – 30 Jun',
    compareLabel: 'Previous period',
    granularity: 'Monthly',
  },
};
