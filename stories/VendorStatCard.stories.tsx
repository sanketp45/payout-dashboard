import type { Meta, StoryObj } from '@storybook/react';
import { VendorStatCard } from '../src/components/VendorStatCard';

const meta = {
  title: 'Components/VendorStatCard',
  component: VendorStatCard,
  tags: ['autodocs'],
} satisfies Meta<typeof VendorStatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    title: 'Active vendors',
    value: '41',
    change: { value: '+8%', direction: 'up' },
    benchmarks: { avgPlatform: '38', top10: '47' },
    insight: {
      type: 'success',
      title: 'Above average',
      description: '3 vendors inactive this month. Consider follow-up outreach.',
    },
  },
};

export const Warning: Story = {
  args: {
    title: 'Bank verified',
    value: '43',
    suffix: 'of 48 total',
    benchmarks: { avgPlatform: '40 of 48', top10: '48 of 48' },
    insight: {
      type: 'warning',
      title: '5 unverified',
      description: 'Payouts are blocked until bank details are confirmed.',
    },
  },
};

export const Neutral: Story = {
  args: {
    title: 'Avg payout per vendor',
    value: '₹55K',
    change: { value: '-5%', direction: 'down' },
    benchmarks: { avgPlatform: '₹38K', top10: '₹1.2L' },
    insight: {
      type: 'neutral',
      title: 'Slight dip this month',
      description: 'Still 44% above platform average.',
    },
  },
};

export const AllFour: Story = {
  name: 'All Four Cards',
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <VendorStatCard
        title="Active vendors" value="41"
        change={{ value: '+8%', direction: 'up' }}
        benchmarks={{ avgPlatform: '38', top10: '47' }}
        insight={{ type: 'success', title: 'Above average', description: '3 vendors inactive this month.' }}
      />
      <VendorStatCard
        title="Bank verified" value="43" suffix="of 48 total"
        benchmarks={{ avgPlatform: '40 of 48', top10: '48 of 48' }}
        insight={{ type: 'warning', title: '5 unverified', description: 'Payouts are blocked until bank details are confirmed.' }}
      />
      <VendorStatCard
        title="Total paid this month" value="₹18.7L"
        change={{ value: '+21%', direction: 'up' }}
        benchmarks={{ avgPlatform: '₹12L', top10: '₹45L' }}
        insight={{ type: 'success', title: "You're doing great", description: '56% above platform average.' }}
      />
      <VendorStatCard
        title="Avg payout per vendor" value="₹55K"
        change={{ value: '-5%', direction: 'down' }}
        benchmarks={{ avgPlatform: '₹38K', top10: '₹1.2L' }}
        insight={{ type: 'neutral', title: 'Slight dip this month', description: 'Still 44% above platform average.' }}
      />
    </div>
  ),
};
