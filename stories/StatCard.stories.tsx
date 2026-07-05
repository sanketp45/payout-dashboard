import type { Meta, StoryObj } from '@storybook/react';
import { StatCard } from '../src/components/StatCard';
import styles from '../src/components/StatCard.module.css';

const meta = {
  title: 'Components/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  argTypes: {
    trend: { control: { type: 'number' } },
    sparkColor: { control: 'color' },
  },
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Individual stories ────────────────────────────────────────

export const PendingPayouts: Story = {
  args: {
    label: 'Pending Payouts',
    value: '₹4,50,000',
    trend: 12,
  },
};

export const ProcessedToday: Story = {
  args: {
    label: 'Processed Today',
    value: '₹2,10,000',
    trend: -3,
    sparkColor: '#17b388',
  },
};

export const FailedPayouts: Story = {
  args: {
    label: 'Failed Payouts',
    value: '3',
    trend: 8,
    sparkColor: '#dc3630',
  },
};

// ── Row (matches Figma design) ────────────────────────────────

export const StatCardRow: Story = {
  name: 'Row — three cards with dividers',
  render: () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        background: 'var(--pd-color-surface-default)',
        border: '1px solid var(--pd-color-border-default)',
        borderRadius: 'var(--pd-radius-md)',
        padding: '24px 28px',
        gap: 0,
      }}
    >
      <div style={{ flex: 1 }}>
        <StatCard label="Pending Payouts" value="₹4,50,000" trend={12} />
      </div>

      <div
        style={{
          width: 1,
          alignSelf: 'stretch',
          background: 'var(--pd-color-border-default)',
          margin: '0 24px',
          flexShrink: 0,
        }}
      />

      <div style={{ flex: 1 }}>
        <StatCard
          label="Processed Today"
          value="₹2,10,000"
          trend={-3}
          sparkColor="#17b388"
        />
      </div>

      <div
        style={{
          width: 1,
          alignSelf: 'stretch',
          background: 'var(--pd-color-border-default)',
          margin: '0 24px',
          flexShrink: 0,
        }}
      />

      <div style={{ flex: 1 }}>
        <StatCard
          label="Failed Payouts"
          value="3"
          trend={8}
          sparkColor="#dc3630"
        />
      </div>
    </div>
  ),
};
