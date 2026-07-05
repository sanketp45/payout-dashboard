'use client';

import Link from 'next/link';
import { LineChart } from './LineChart';
import type { LineChartDataPoint } from './LineChart';
import styles from './OverviewGrid.module.css';

/* ── Shared sub-components ──────────────────────────────────────────────── */

function PanelHead({
  title,
  right,
}: {
  title: string;
  right?: React.ReactNode;
}) {
  return (
    <div className={styles.head}>
      <div className={styles.headLeft}>
        <span className={styles.headTitle}>{title}</span>
        <span className={styles.infoIcon}>ⓘ</span>
      </div>
      {right && <span className={styles.headRight}>{right}</span>}
    </div>
  );
}

function PanelFoot({ href, updated }: { href: string; updated: string }) {
  return (
    <div className={styles.foot}>
      <Link href={href} className={styles.viewMore}>
        View more
      </Link>
      <span className={styles.updated}>{updated}</span>
    </div>
  );
}

/* ── Panel 1: Payouts breakdown ─────────────────────────────────────────── */

const BREAKDOWN = [
  { label: 'Completed',  amount: '₹2,10,000', color: 'var(--pd-color-brand-primary)', pct: 46.7 },
  { label: 'Pending',    amount: '₹1,40,000', color: '#D97706', pct: 31.1 },
  { label: 'Failed',     amount: '₹45,000',   color: '#DC2626', pct: 10.0 },
  { label: 'Processing', amount: '₹55,000',   color: '#64748B', pct: 12.2 },
];

function PayoutsPanel() {
  return (
    <div className={styles.colInner}>
      <PanelHead title="Payouts" />
      <div className={styles.stackedBar}>
        {BREAKDOWN.map((seg) => (
          <div
            key={seg.label}
            className={styles.barSeg}
            style={{ width: `${seg.pct}%`, background: seg.color }}
          />
        ))}
      </div>
      <div className={styles.legend}>
        {BREAKDOWN.map((seg) => (
          <div key={seg.label} className={styles.legendRow}>
            <span className={styles.dot} style={{ background: seg.color }} />
            <span className={styles.legendLabel}>{seg.label}</span>
            <span className={styles.legendAmt}>{seg.amount}</span>
          </div>
        ))}
      </div>
      <PanelFoot href="/payouts" updated="Updated just now" />
    </div>
  );
}

/* ── Panel 2 & 3: Metric + sparkline ────────────────────────────────────── */

function MetricPanel({
  title,
  value,
  prevPeriod,
  chartData,
  updated,
  href,
}: {
  title: string;
  value: string;
  prevPeriod: string;
  chartData: LineChartDataPoint[];
  updated: string;
  href: string;
}) {
  return (
    <div className={styles.colInner}>
      <PanelHead title={title} />
      <div className={styles.metricRow}>
        <span className={styles.metricVal}>{value}</span>
        <span className={styles.metricSub}>{prevPeriod}</span>
      </div>
      <div className={styles.chartWrap}>
        <LineChart data={chartData} height={120} />
      </div>
      <PanelFoot href={href} updated={updated} />
    </div>
  );
}

/* ── Panel 4: Failed payouts list ───────────────────────────────────────── */

const FAILED_ITEMS = [
  { amount: '₹2,00,000', meta: '6 Jul, 00:41 · sharma.traders@gmail.com' },
  { amount: '₹1,75,000', meta: '5 Jul, 22:10 · mehta.exports@gmail.com' },
  { amount: '₹95,000',   meta: '5 Jul, 18:33 · ravi.wholesale@gmail.com' },
];

function FailedPanel() {
  return (
    <div className={styles.colInner}>
      <PanelHead title="Failed Payouts" />
      <div className={styles.failedList}>
        {FAILED_ITEMS.map((it) => (
          <div key={it.meta} className={styles.failedRow}>
            <div className={styles.failedInfo}>
              <span className={styles.failedAmt}>{it.amount}</span>
              <span className={styles.failedMeta}>{it.meta}</span>
            </div>
            <span className={styles.failedBadge}>Failed</span>
          </div>
        ))}
      </div>
      <div className={styles.foot}>
        <span className={styles.updated}>
          3 of{' '}
          <Link href="/exceptions" className={styles.viewMore}>
            3 results
          </Link>
        </span>
        <span className={styles.updated}>Updated 06:23</span>
      </div>
    </div>
  );
}

/* ── Panel 5: New vendors ────────────────────────────────────────────────── */

const NEW_VENDORS_DATA: LineChartDataPoint[] = [
  { date: 'Mon', value: 1 },
  { date: 'Tue', value: 2 },
  { date: 'Wed', value: 1 },
  { date: 'Thu', value: 3 },
  { date: 'Fri', value: 2 },
  { date: 'Sat', value: 3 },
  { date: 'Today', value: 4 },
];

function NewVendorsPanel() {
  return (
    <div className={styles.colInner}>
      <PanelHead title="New Vendors" />
      <div className={styles.bigCountRow}>
        <span className={styles.bigCount}>4</span>
        <span className={styles.bigCountSub}>2 previous period</span>
      </div>
      <div className={styles.chartWrap}>
        <LineChart data={NEW_VENDORS_DATA} height={80} hideAxes />
      </div>
      <PanelFoot href="/vendors" updated="Updated 06:23" />
    </div>
  );
}

/* ── Panel 6: Top vendors ────────────────────────────────────────────────── */

const TOP_VENDORS = [
  { name: 'Sharma Traders', email: 'sharma.traders@gmail.com', amount: '₹2,10,000' },
  { name: 'Mehta Exports',  email: 'mehta.exports@gmail.com',  amount: '₹1,75,000' },
  { name: 'Ravi Wholesale', email: 'ravi.wholesale@gmail.com', amount: '₹95,000'   },
];

function TopVendorsPanel() {
  return (
    <div className={styles.colInner}>
      <PanelHead title="Top Vendors by Payout" right="All time" />
      <div className={styles.vendorList}>
        {TOP_VENDORS.map((v) => (
          <div key={v.email} className={styles.vendorRow}>
            <div className={styles.vendorInfo}>
              <span className={styles.vendorName}>{v.name}</span>
              <span className={styles.vendorEmail}>{v.email}</span>
            </div>
            <span className={styles.vendorAmt}>{v.amount}</span>
          </div>
        ))}
      </div>
      <PanelFoot href="/vendors" updated="Updated 03:00" />
    </div>
  );
}

/* ── Chart data ──────────────────────────────────────────────────────────── */

const TOTAL_DISBURSED_DATA: LineChartDataPoint[] = [
  { date: '27 Jun', value: 200000 },
  { date: '28 Jun', value: 450000 },
  { date: '29 Jun', value: 380000 },
  { date: '30 Jun', value: 620000 },
  { date: '1 Jul',  value: 890000 },
  { date: '2 Jul',  value: 1200000 },
  { date: '3 Jul',  value: 1560000 },
  { date: 'Today',  value: 1875000 },
];

const SUCCESSFUL_PAYOUTS_DATA: LineChartDataPoint[] = [
  { date: '27 Jun', value: 180000 },
  { date: '28 Jun', value: 390000 },
  { date: '29 Jun', value: 340000 },
  { date: '30 Jun', value: 580000 },
  { date: '1 Jul',  value: 820000 },
  { date: '2 Jul',  value: 1100000 },
  { date: '3 Jul',  value: 1420000 },
  { date: 'Today',  value: 1640000 },
];

/* ── Main export ─────────────────────────────────────────────────────────── */

export function OverviewGrid() {
  return (
    <div className={styles.grid}>
      {/* Row 1 */}
      <div className={styles.row}>
        <div className={styles.col}>
          <PayoutsPanel />
        </div>
        <div className={styles.col}>
          <MetricPanel
            title="Total Disbursed"
            value="₹18,75,000"
            prevPeriod="₹15,20,000 prev period"
            chartData={TOTAL_DISBURSED_DATA}
            updated="Updated 06:23"
            href="/payouts"
          />
        </div>
        <div className={styles.col}>
          <MetricPanel
            title="Successful Payouts"
            value="₹16,40,000"
            prevPeriod="₹13,80,000 prev period"
            chartData={SUCCESSFUL_PAYOUTS_DATA}
            updated="Updated 06:23"
            href="/payouts"
          />
        </div>
      </div>

      <div className={styles.hdiv} />

      {/* Row 2 */}
      <div className={styles.row}>
        <div className={styles.col}>
          <FailedPanel />
        </div>
        <div className={styles.col}>
          <NewVendorsPanel />
        </div>
        <div className={styles.col}>
          <TopVendorsPanel />
        </div>
      </div>
    </div>
  );
}
