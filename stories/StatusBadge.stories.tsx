import type { Meta, StoryObj } from '@storybook/react';
import { StatusBadge } from '../src/components/StatusBadge';
import type { BadgeStatus } from '../src/components/StatusBadge';

const ALL_STATUSES: BadgeStatus[] = ['paid', 'pending', 'failed', 'processing'];

const meta = {
  title: 'Components/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: ALL_STATUSES,
    },
  },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Paid: Story = {
  args: { status: 'paid' },
};

export const Pending: Story = {
  args: { status: 'pending' },
};

export const Failed: Story = {
  args: { status: 'failed' },
};

export const Processing: Story = {
  args: { status: 'processing' },
};

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
      {ALL_STATUSES.map((status) => (
        <StatusBadge key={status} status={status} />
      ))}
    </div>
  ),
};
