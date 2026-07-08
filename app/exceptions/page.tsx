'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/src/components/DashboardLayout';
import { Button } from '@/src/components/Button';
import { VendorStatCard } from '@/src/components/VendorStatCard';
import type { VendorStatCardProps } from '@/src/components/VendorStatCard';
import { TableToolbar } from '@/src/components/TableToolbar';
import { ExceptionTableHeaderRow } from '@/src/components/ExceptionTableHeaderRow';
import { ExceptionTableRow } from '@/src/components/ExceptionTableRow';
import type { ExceptionTableRowProps } from '@/src/components/ExceptionTableRow';
import { Pagination } from '@/src/components/Pagination';
import styles from './page.module.css';

// ── Stat cards ──────────────────────────────────────────────────────────────

const STAT_CARDS: VendorStatCardProps[] = [
  {
    title: 'Failed today',
    value: '3',
    suffix: '+2',
    benchmarks: { avgPlatform: '1.2', top10: '0' },
    insight: {
      type: 'error',
      title: 'Needs attention',
      description: '3 failed payouts need retry or cancellation before EOD.',
    },
  },
  {
    title: 'Pending review',
    value: '7',
    suffix: 'unresolved',
    benchmarks: { avgPlatform: '4', top10: '1' },
    insight: {
      type: 'warning',
      title: 'Above average failures',
      description: 'Review and resolve before next payout cycle.',
    },
  },
  {
    title: 'Total failed this month',
    value: '₹2,34,000',
    change: { value: '+18%', direction: 'up' },
    benchmarks: { avgPlatform: '₹80,000', top10: '₹0' },
    insight: {
      type: 'error',
      title: 'High failure rate',
      description: 'Coordinate with vendors to fix bank account issues.',
    },
  },
];

// ── Row data ──────────────────────────────────────────────────────────────────

const ALL_EXCEPTIONS: ExceptionTableRowProps[] = [
  { vendorName: 'Sharma Traders',  vendorInitials: 'ST', batch: 'Batch #B-2024-039', amount: '₹45,000',    failureReason: 'Bank timeout',         severity: 'transient', failedOnDate: '3 Jul 2026',  failedOnTime: '10:41 AM', retries: 1 },
  { vendorName: 'Naik Logistics',  vendorInitials: 'NL', batch: 'Batch #B-2024-037', amount: '₹92,000',    failureReason: 'Invalid account number', severity: 'blocked',  failedOnDate: '2 Jul 2026',  failedOnTime: '09:15 AM', retries: 3 },
  { vendorName: 'Ravi Wholesale',  vendorInitials: 'RW', batch: 'Batch #B-2024-033', amount: '₹78,000',    failureReason: 'Insufficient funds',   severity: 'blocked',    failedOnDate: '1 Jul 2026',  failedOnTime: '03:22 PM', retries: 2 },
  { vendorName: 'Kapoor Supplies', vendorInitials: 'KS', batch: 'Batch #B-2024-031', amount: '₹1,20,000',  failureReason: 'Duplicate transaction', severity: 'transient', failedOnDate: '30 Jun 2026', failedOnTime: '11:05 AM', retries: 1 },
  { vendorName: 'Mehta Traders',   vendorInitials: 'MT', batch: 'Batch #B-2024-029', amount: '₹67,000',    failureReason: 'Account frozen',       severity: 'blocked',    failedOnDate: '28 Jun 2026', failedOnTime: '02:18 PM', retries: 2 },
  { vendorName: 'Patel Logistics', vendorInitials: 'PL', batch: 'Batch #B-2024-027', amount: '₹32,000',    failureReason: 'Bank timeout',         severity: 'transient', failedOnDate: '27 Jun 2026', failedOnTime: '08:45 AM', retries: 0 },
  { vendorName: 'Verma Tech',      vendorInitials: 'VT', batch: 'Batch #B-2024-025', amount: '₹58,000',    failureReason: 'Bank timeout',         severity: 'transient', failedOnDate: '25 Jun 2026', failedOnTime: '01:30 PM', retries: 1 },
  { vendorName: 'Bose Traders',    vendorInitials: 'BT', batch: 'Batch #B-2024-022', amount: '₹1,05,000',  failureReason: 'Invalid account number', severity: 'blocked',  failedOnDate: '23 Jun 2026', failedOnTime: '04:52 PM', retries: 4 },
];

const ITEMS_PER_PAGE = 6;

// ── Page ───────────────────────────────────────────────────────────────────────

export default function ExceptionsPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = ALL_EXCEPTIONS.filter((ex) =>
    ex.vendorName.toLowerCase().includes(search.toLowerCase()) ||
    ex.batch.toLowerCase().includes(search.toLowerCase()) ||
    ex.failureReason.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const visible = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <DashboardLayout activeItem="Exceptions">
      <div className={styles.page}>

        {/* Heading row */}
        <div className={styles.headingRow}>
          <h1 className={styles.heading}>Exceptions</h1>
          <Button variant="secondary" size="sm">Export CSV</Button>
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
            searchPlaceholder="Search exceptions..."
          />
          <ExceptionTableHeaderRow />
          {visible.map((ex) => (
            <ExceptionTableRow key={ex.batch} {...ex} />
          ))}
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            totalItems={filtered.length}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={setPage}
            itemLabel="exceptions"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
