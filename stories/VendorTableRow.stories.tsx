import type { Meta, StoryObj } from '@storybook/react';
import { VendorTableHeaderRow } from '../src/components/VendorTableHeaderRow';
import { VendorTableRow } from '../src/components/VendorTableRow';
import type { VendorTableRowProps } from '../src/components/VendorTableRow';

const meta = {
  title: 'Components/VendorTableRow',
  component: VendorTableRow,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    bankStatus: { control: 'select', options: ['verified', 'unverified'] },
  },
} satisfies Meta<typeof VendorTableRow>;

export default meta;
type Story = StoryObj<typeof meta>;

const wrapper = (Story: React.ComponentType) => (
  <div style={{ border: '1px solid var(--pd-color-border-default)', borderRadius: 8, overflow: 'hidden' }}>
    <VendorTableHeaderRow />
    <Story />
  </div>
);

export const Verified: Story = {
  args: {
    vendorName: 'Sharma Traders',
    vendorInitials: 'ST',
    vendorEmail: 'sharma.traders@gmail.com',
    bankStatus: 'verified',
    lastPayout: '3 Jul 2026',
    thisMonth: '₹2,10,000',
    pending: '₹45,000',
    hasPay: true,
    onPay: () => {},
    onActionClick: () => {},
  },
  decorators: [wrapper],
};

export const Unverified: Story = {
  args: {
    vendorName: 'Mehta Exports',
    vendorInitials: 'ME',
    vendorEmail: 'mehta.exports@gmail.com',
    bankStatus: 'unverified',
    lastPayout: '—',
    thisMonth: '₹0',
    pending: '₹1,75,000',
    hasPay: true,
    onPay: () => {},
    onActionClick: () => {},
  },
  decorators: [wrapper],
};

export const NoPending: Story = {
  args: {
    vendorName: 'Ravi Wholesale',
    vendorInitials: 'RW',
    vendorEmail: 'ravi.wholesale@gmail.com',
    bankStatus: 'verified',
    lastPayout: '18 Jun 2026',
    thisMonth: '₹95,000',
    pending: '₹0',
    hasPay: false,
    onActionClick: () => {},
  },
  decorators: [wrapper],
};

const ROWS: VendorTableRowProps[] = [
  { vendorName: 'Sharma Traders',    vendorInitials: 'ST', vendorEmail: 'sharma.traders@gmail.com',   bankStatus: 'verified',   lastPayout: '3 Jul 2026',  thisMonth: '₹2,10,000', pending: '₹45,000',   hasPay: true },
  { vendorName: 'Mehta Exports',     vendorInitials: 'ME', vendorEmail: 'mehta.exports@gmail.com',    bankStatus: 'unverified', lastPayout: '—',           thisMonth: '₹0',        pending: '₹1,75,000', hasPay: true },
  { vendorName: 'Ravi Wholesale',    vendorInitials: 'RW', vendorEmail: 'ravi.wholesale@gmail.com',   bankStatus: 'verified',   lastPayout: '18 Jun 2026', thisMonth: '₹95,000',   pending: '₹0',        hasPay: false },
  { vendorName: 'Kapoor Supplies',   vendorInitials: 'KS', vendorEmail: 'kapoor.supplies@gmail.com',  bankStatus: 'verified',   lastPayout: '4 Jul 2026',  thisMonth: '₹3,40,000', pending: '₹20,000',   hasPay: true },
  { vendorName: 'Singh Electronics', vendorInitials: 'SE', vendorEmail: 'singh.electronics@gmail.com',bankStatus: 'verified',   lastPayout: '1 Jul 2026',  thisMonth: '₹1,20,000', pending: '₹0',        hasPay: false },
];

export const FullTable: Story = {
  name: 'Full Table Preview',
  render: () => (
    <div style={{ border: '1px solid var(--pd-color-border-default)', borderRadius: 8, overflow: 'hidden' }}>
      <VendorTableHeaderRow />
      {ROWS.map((row) => (
        <VendorTableRow key={row.vendorEmail} {...row} onPay={() => {}} onActionClick={() => {}} />
      ))}
    </div>
  ),
};
