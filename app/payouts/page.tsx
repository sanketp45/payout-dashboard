'use client';

import { useState } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/src/components/DashboardLayout';
import { Button } from '@/src/components/Button';
import { VendorStatCard } from '@/src/components/VendorStatCard';
import type { VendorStatCardProps } from '@/src/components/VendorStatCard';
import { TableToolbar } from '@/src/components/TableToolbar';
import { PayoutTableHeaderRow } from '@/src/components/PayoutTableHeaderRow';
import { PayoutTableRow } from '@/src/components/PayoutTableRow';
import type { PayoutTableRowProps } from '@/src/components/PayoutTableRow';
import { Pagination } from '@/src/components/Pagination';
import styles from './page.module.css';

const STAT_CARDS: VendorStatCardProps[] = [
  {
    title: 'TOTAL PAYOUTS',
    value: '₹6,75,000',
    change: { value: '+12%', direction: 'up' },
    benchmarks: { avgPlatform: '₹4,20,000', top10: '₹8,50,000' },
    insight: {
      type: 'success',
      title: 'On track',
      description: 'Your payout volume is within normal range.',
    },
  },
  {
    title: 'PENDING',
    value: '₹3,85,000',
    change: { value: '+5%', direction: 'up' },
    benchmarks: { avgPlatform: '₹2,10,000', top10: '₹1,50,000' },
    insight: {
      type: 'warning',
      title: 'High pending',
      description: '3 payouts are awaiting approval.',
    },
  },
  {
    title: 'PAID THIS MONTH',
    value: '₹1,20,000',
    change: { value: '+8%', direction: 'up' },
    benchmarks: { avgPlatform: '₹2,40,000', top10: '₹5,00,000' },
    insight: {
      type: 'neutral',
      title: 'Below average',
      description: 'Paid volume is below the platform average.',
    },
  },
  {
    title: 'FAILED',
    value: '₹1,70,000',
    change: { value: '-2%', direction: 'down' },
    benchmarks: { avgPlatform: '₹80,000', top10: '₹20,000' },
    insight: {
      type: 'error',
      title: 'Action needed',
      description: '2 failed payouts require a retry.',
    },
  },
];

const ALL_ROWS: PayoutTableRowProps[] = [
  {
    vendorName: 'Sharma Traders',
    vendorInitials: 'ST',
    batch: 'Batch #B-2024-041',
    amount: '₹45,000',
    status: 'pending',
    dueDate: '5 Jul 2026',
    created: '3 Jul 2026',
    action: 'pay',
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
  },
];

const ITEMS_PER_PAGE = 10;

export default function PayoutsPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = ALL_ROWS.filter((r) =>
    r.vendorName.toLowerCase().includes(search.toLowerCase()) ||
    r.batch.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const visible = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <DashboardLayout activeItem="Payouts">
      <div className={styles.page}>
        {/* Heading row */}
        <div className={styles.headingRow}>
          <h1 className={styles.heading}>Payout Queue</h1>
          <Link href="/payouts/create">
            <Button variant="primary">+ New Payout</Button>
          </Link>
        </div>

        {/* Stat cards */}
        <div className={styles.statCards}>
          {STAT_CARDS.map((card) => (
            <VendorStatCard key={card.title} {...card} />
          ))}
        </div>

        {/* Table card */}
        <div className={styles.tableCard}>
          <TableToolbar
            searchValue={search}
            onSearchChange={handleSearch}
            searchPlaceholder="Search payouts…"
          />
          <PayoutTableHeaderRow />
          {visible.map((row) => (
            <PayoutTableRow key={row.batch} {...row} />
          ))}
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            totalItems={filtered.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={setPage}
            itemLabel="payouts"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
