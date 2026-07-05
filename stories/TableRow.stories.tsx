import type { Meta, StoryObj } from '@storybook/react';
import { TableHeaderRow } from '../src/components/TableHeaderRow';
import { TableRow } from '../src/components/TableRow';
import type { TableRowProps } from '../src/components/TableRow';

const meta = {
  title: 'Components/TableRow',
  component: TableRow,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: ['paid', 'pending', 'failed', 'processing'],
    },
  },
} satisfies Meta<typeof TableRow>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Individual row ───────────────────────────────────────────

export const Default: Story = {
  args: {
    vendorName: 'Acme Corp',
    vendorInitial: 'A',
    amount: '₹45,000',
    status: 'paid',
    dueDate: '23 Jun 2026',
    onActionClick: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ border: '1px solid var(--pd-color-border-default)', borderRadius: 'var(--pd-radius-md)', overflow: 'hidden' }}>
        <TableHeaderRow />
        <Story />
      </div>
    ),
  ],
};

// ── Full table preview ────────────────────────────────────────

const ROWS: TableRowProps[] = [
  { vendorName: 'Acme Corp',    vendorInitial: 'A', amount: '₹45,000',   status: 'paid',       dueDate: '23 Jun 2026', onActionClick: () => {} },
  { vendorName: 'ByteFlow Ltd', vendorInitial: 'B', amount: '₹1,20,000', status: 'pending',    dueDate: '25 Jun 2026', onActionClick: () => {} },
  { vendorName: 'ClearPay',     vendorInitial: 'C', amount: '₹8,500',    status: 'failed',     dueDate: '20 Jun 2026', onActionClick: () => {} },
  { vendorName: 'DataSync Inc', vendorInitial: 'D', amount: '₹32,000',   status: 'processing', dueDate: '28 Jun 2026', onActionClick: () => {} },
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
      <TableHeaderRow />
      {ROWS.map((row) => (
        <TableRow key={row.vendorName} {...row} />
      ))}
    </div>
  ),
};
