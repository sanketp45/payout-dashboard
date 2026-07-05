import type { Meta, StoryObj } from '@storybook/react';
import { PayoutTableHeaderRow } from '../src/components/PayoutTableHeaderRow';
import { PayoutTableRow } from '../src/components/PayoutTableRow';
import type { PayoutTableRowProps } from '../src/components/PayoutTableRow';

const meta = {
  title: 'Components/PayoutTableRow',
  component: PayoutTableRow,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: ['paid', 'pending', 'failed', 'processing'],
    },
    action: {
      control: 'select',
      options: ['pay', 'retry', null],
    },
  },
} satisfies Meta<typeof PayoutTableRow>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Individual row ────────────────────────────────────────────

export const Default: Story = {
  args: {
    vendorName: 'Sharma Traders',
    vendorInitials: 'ST',
    batch: 'Batch #B-2024-041',
    amount: '₹45,000',
    status: 'pending',
    dueDate: '5 Jul 2026',
    created: '3 Jul 2026',
    action: 'pay',
    onAction: () => {},
  },
  decorators: [
    (Story) => (
      <div
        style={{
          border: '1px solid var(--pd-color-border-default)',
          borderRadius: 'var(--pd-radius-md)',
          overflow: 'hidden',
          background: 'var(--pd-color-surface-default)',
        }}
      >
        <PayoutTableHeaderRow />
        <Story />
      </div>
    ),
  ],
};

export const Failed: Story = {
  args: {
    vendorName: 'Ravi Wholesale',
    vendorInitials: 'RW',
    batch: 'Batch #B-2024-039',
    amount: '₹78,000',
    status: 'failed',
    dueDate: '2 Jul 2026',
    created: '29 Jun 2026',
    note: 'Bank timeout. Retry when available.',
    action: 'retry',
    onAction: () => {},
  },
  decorators: [
    (Story) => (
      <div
        style={{
          border: '1px solid var(--pd-color-border-default)',
          borderRadius: 'var(--pd-radius-md)',
          overflow: 'hidden',
          background: 'var(--pd-color-surface-default)',
        }}
      >
        <PayoutTableHeaderRow />
        <Story />
      </div>
    ),
  ],
};

// ── Full table preview ────────────────────────────────────────

const ROWS: PayoutTableRowProps[] = [
  {
    vendorName: 'Sharma Traders',
    vendorInitials: 'ST',
    batch: 'Batch #B-2024-041',
    amount: '₹45,000',
    status: 'pending',
    dueDate: '5 Jul 2026',
    created: '3 Jul 2026',
    action: 'pay',
    onAction: () => {},
  },
  {
    vendorName: 'Mehta Exports',
    vendorInitials: 'ME',
    batch: 'Batch #B-2024-040',
    amount: '₹1,20,000',
    status: 'paid',
    dueDate: '3 Jul 2026',
    created: '1 Jul 2026',
    action: null,
  },
  {
    vendorName: 'Ravi Wholesale',
    vendorInitials: 'RW',
    batch: 'Batch #B-2024-039',
    amount: '₹78,000',
    status: 'failed',
    dueDate: '2 Jul 2026',
    created: '29 Jun 2026',
    note: 'Bank timeout. Retry when available.',
    action: 'retry',
    onAction: () => {},
  },
  {
    vendorName: 'Kapoor Supplies',
    vendorInitials: 'KS',
    batch: 'Batch #B-2024-038',
    amount: '₹3,40,000',
    status: 'processing',
    dueDate: '5 Jul 2026',
    created: '4 Jul 2026',
    note: 'Awaiting bank clearance.',
    action: null,
  },
  {
    vendorName: 'Naik Logistics',
    vendorInitials: 'NL',
    batch: 'Batch #B-2024-037',
    amount: '₹92,000',
    status: 'failed',
    dueDate: '1 Jul 2026',
    created: '28 Jun 2026',
    note: 'Invalid account number.',
    action: 'retry',
    onAction: () => {},
  },
];

export const TablePreview: Story = {
  name: 'Full Table Preview',
  render: () => (
    <div
      style={{
        border: '1px solid var(--pd-color-border-default)',
        borderRadius: 'var(--pd-radius-md)',
        overflow: 'hidden',
        background: 'var(--pd-color-surface-default)',
      }}
    >
      <PayoutTableHeaderRow />
      {ROWS.map((row) => (
        <PayoutTableRow key={row.batch} {...row} />
      ))}
    </div>
  ),
};
