'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/src/components/DashboardLayout';
import { Button } from '@/src/components/Button';
import { VendorStatCard } from '@/src/components/VendorStatCard';
import { TableToolbar } from '@/src/components/TableToolbar';
import { VendorTableHeaderRow } from '@/src/components/VendorTableHeaderRow';
import { VendorTableRow } from '@/src/components/VendorTableRow';
import type { VendorTableRowProps } from '@/src/components/VendorTableRow';
import { Pagination } from '@/src/components/Pagination';
import styles from './page.module.css';

// ── Stat card data ─────────────────────────────────────────────────────────────

const STAT_CARDS = [
  {
    title: 'Active vendors',
    value: '41',
    change: { value: '+8%', direction: 'up' as const },
    benchmarks: { avgPlatform: '38', top10: '47' },
    insight: { type: 'success' as const, title: 'Above average', description: '3 vendors inactive this month. Consider follow-up outreach.' },
  },
  {
    title: 'Bank verified',
    value: '43',
    suffix: 'of 48 total',
    benchmarks: { avgPlatform: '40 of 48', top10: '48 of 48' },
    insight: { type: 'warning' as const, title: '5 unverified', description: 'Payouts are blocked until bank details are confirmed.' },
  },
  {
    title: 'Total paid this month',
    value: '₹18.7L',
    change: { value: '+21%', direction: 'up' as const },
    benchmarks: { avgPlatform: '₹12L', top10: '₹45L' },
    insight: { type: 'success' as const, title: 'You\'re doing great', description: '56% above platform average. Highest month this quarter.' },
  },
  {
    title: 'Avg payout per vendor',
    value: '₹55K',
    change: { value: '-5%', direction: 'down' as const },
    benchmarks: { avgPlatform: '₹38K', top10: '₹1.2L' },
    insight: { type: 'neutral' as const, title: 'Slight dip this month', description: 'Still 44% above platform average.' },
  },
];

// ── Vendor row data ────────────────────────────────────────────────────────────

const ALL_VENDORS: VendorTableRowProps[] = [
  { vendorName: 'Sharma Traders',   vendorInitials: 'ST', vendorEmail: 'sharma.traders@gmail.com',   bankStatus: 'verified',   lastPayout: '3 Jul 2026',  thisMonth: '₹2,10,000', pending: '₹45,000',   hasPay: true },
  { vendorName: 'Mehta Exports',    vendorInitials: 'ME', vendorEmail: 'mehta.exports@gmail.com',    bankStatus: 'unverified', lastPayout: '—',           thisMonth: '₹0',        pending: '₹1,75,000', hasPay: true },
  { vendorName: 'Ravi Wholesale',   vendorInitials: 'RW', vendorEmail: 'ravi.wholesale@gmail.com',   bankStatus: 'verified',   lastPayout: '18 Jun 2026', thisMonth: '₹95,000',   pending: '₹0',        hasPay: false },
  { vendorName: 'Kapoor Supplies',  vendorInitials: 'KS', vendorEmail: 'kapoor.supplies@gmail.com',  bankStatus: 'verified',   lastPayout: '4 Jul 2026',  thisMonth: '₹3,40,000', pending: '₹20,000',   hasPay: true },
  { vendorName: 'Singh Electronics',vendorInitials: 'SE', vendorEmail: 'singh.electronics@gmail.com',bankStatus: 'verified',   lastPayout: '1 Jul 2026',  thisMonth: '₹1,20,000', pending: '₹0',        hasPay: false },
  { vendorName: 'Gupta Traders',    vendorInitials: 'GT', vendorEmail: 'gupta.traders@gmail.com',    bankStatus: 'verified',   lastPayout: '2 Jul 2026',  thisMonth: '₹78,000',   pending: '₹15,000',   hasPay: true },
  { vendorName: 'Patel Industries', vendorInitials: 'PI', vendorEmail: 'patel.industries@gmail.com', bankStatus: 'unverified', lastPayout: '—',           thisMonth: '₹0',        pending: '₹60,000',   hasPay: true },
  { vendorName: 'Kumar Logistics',  vendorInitials: 'KL', vendorEmail: 'kumar.logistics@gmail.com',  bankStatus: 'verified',   lastPayout: '29 Jun 2026', thisMonth: '₹1,85,000', pending: '₹0',        hasPay: false },
  { vendorName: 'Verma Tech',       vendorInitials: 'VT', vendorEmail: 'verma.tech@gmail.com',       bankStatus: 'verified',   lastPayout: '5 Jul 2026',  thisMonth: '₹2,50,000', pending: '₹35,000',   hasPay: true },
  { vendorName: 'Joshi Supplies',   vendorInitials: 'JS', vendorEmail: 'joshi.supplies@gmail.com',   bankStatus: 'verified',   lastPayout: '30 Jun 2026', thisMonth: '₹55,000',   pending: '₹0',        hasPay: false },
  { vendorName: 'Reddy Exports',    vendorInitials: 'RE', vendorEmail: 'reddy.exports@gmail.com',    bankStatus: 'verified',   lastPayout: '3 Jul 2026',  thisMonth: '₹4,20,000', pending: '₹90,000',   hasPay: true },
  { vendorName: 'Bose Traders',     vendorInitials: 'BT', vendorEmail: 'bose.traders@gmail.com',     bankStatus: 'unverified', lastPayout: '—',           thisMonth: '₹0',        pending: '₹1,10,000', hasPay: true },
];

const PAGE_SIZE = 5;

// ── Page ──────────────────────────────────────────────────────────────────────

export default function VendorsPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = ALL_VENDORS.filter((v) =>
    v.vendorName.toLowerCase().includes(search.toLowerCase()) ||
    v.vendorEmail.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageVendors = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <DashboardLayout activeItem="Vendors">
      <div className={styles.page}>

        {/* Heading row */}
        <div className={styles.headingRow}>
          <h1 className={styles.heading}>Vendors</h1>
          <Button variant="primary">+ Add Vendor</Button>
        </div>

        {/* Stat cards */}
        <div className={styles.statCards}>
          {STAT_CARDS.map((card) => (
            <VendorStatCard key={card.title} {...card} />
          ))}
        </div>

        {/* Table */}
        <div className={styles.table}>
          <TableToolbar
            searchValue={search}
            onSearchChange={handleSearch}
            searchPlaceholder="Search vendors..."
          />
          <VendorTableHeaderRow />
          {pageVendors.map((vendor) => (
            <VendorTableRow
              key={vendor.vendorEmail}
              {...vendor}
              onPay={() => {}}
              onActionClick={() => {}}
            />
          ))}
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            totalItems={filtered.length}
            itemsPerPage={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>

      </div>
    </DashboardLayout>
  );
}
