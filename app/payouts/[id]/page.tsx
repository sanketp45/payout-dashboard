import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { DashboardLayout } from '@/src/components/DashboardLayout';
import { Button } from '@/src/components/Button';
import { StatusBadge } from '@/src/components/StatusBadge';
import type { BadgeStatus } from '@/src/components/StatusBadge';
import styles from './page.module.css';

// ── Static mock data ──────────────────────────────────────────────────────────

interface PayoutDetail {
  id: string;
  batchName: string;
  vendorName: string;
  vendorId: string;
  bankAccount: string;
  ifsc: string;
  email: string;
  amount: string;
  dueDate: string;
  createdOn: string;
  initiatedBy: string;
  reference: string;
  status: BadgeStatus;
  lastUpdated: string;
}

const MOCK_PAYOUTS: Record<string, PayoutDetail> = {
  '1': {
    id: '1',
    batchName: 'June Vendor Payouts',
    vendorName: 'Infosys Ltd',
    vendorId: 'VND-1001',
    bankAccount: 'XXXX XXXX 4821',
    ifsc: 'INFY0001234',
    email: 'accounts@infosys.com',
    amount: '₹1,80,000',
    dueDate: '15 Jun 2026',
    createdOn: '10 Jun 2026',
    initiatedBy: 'John Doe',
    reference: 'PAY-2026-0001',
    status: 'paid',
    lastUpdated: '15 Jun 2026',
  },
  '2': {
    id: '2',
    batchName: 'June Vendor Payouts',
    vendorName: 'TechCorp India',
    vendorId: 'VND-1002',
    bankAccount: 'XXXX XXXX 7743',
    ifsc: 'HDFC0002345',
    email: 'finance@techcorp.in',
    amount: '₹45,000',
    dueDate: '28 Jun 2026',
    createdOn: '12 Jun 2026',
    initiatedBy: 'John Doe',
    reference: 'PAY-2026-0002',
    status: 'pending',
    lastUpdated: '21 Jun 2026',
  },
};

const FALLBACK: PayoutDetail = {
  id: '?',
  batchName: 'Unknown Batch',
  vendorName: 'Unknown Vendor',
  vendorId: '—',
  bankAccount: '—',
  ifsc: '—',
  email: '—',
  amount: '—',
  dueDate: '—',
  createdOn: '—',
  initiatedBy: '—',
  reference: '—',
  status: 'pending',
  lastUpdated: '—',
};

// ── Timeline step config ──────────────────────────────────────────────────────

type StepState = 'done' | 'active' | 'upcoming';

interface TimelineStep {
  label: string;
  date: string;
  state: StepState;
}

function buildTimeline(status: BadgeStatus): TimelineStep[] {
  const steps: { label: string; date: string }[] = [
    { label: 'Batch Created',       date: '10 Jun 2026' },
    { label: 'Payment Initiated',   date: '12 Jun 2026' },
    { label: 'Bank Processing',     date: '14 Jun 2026' },
    { label: 'Payment Settled',     date: '15 Jun 2026' },
  ];

  const doneCount: Record<BadgeStatus, number> = {
    paid:        4,
    processing:  3,
    pending:     1,
    failed:      2,
    verified:    4,
    unverified:  1,
  };

  const done = doneCount[status];

  return steps.map((s, i) => ({
    ...s,
    state: i < done ? 'done' : i === done ? 'active' : 'upcoming',
  }));
}

// ── Sub-components ────────────────────────────────────────────────────────────

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.detailRow}>
      <span className={styles.detailLabel}>{label}</span>
      <span className={styles.detailValue}>{value}</span>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.cardTitle}>{title}</h2>
      {children}
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function PayoutDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const payout = MOCK_PAYOUTS[id] ?? { ...FALLBACK, id };
  const timeline = buildTimeline(payout.status);

  return (
    <DashboardLayout activeItem="Payouts">
      <div className={styles.page}>

        {/* ── Top row: back link + action buttons ─────────────── */}
        <div className={styles.topRow}>
          <Link href="/payouts" className={styles.backLink}>
            <ChevronLeft size={16} />
            Back to Payouts
          </Link>
          <div className={styles.actionGroup}>
            <Button variant="destructive" size="md">Cancel Payout</Button>
            <Button variant="primary"     size="md">Retry Payout</Button>
          </div>
        </div>

        {/* ── Two-column layout ────────────────────────────────── */}
        <div className={styles.columns}>

          {/* Left column */}
          <div className={styles.leftCol}>

            {/* Card 1 – Payout Details */}
            <Card title="Payout Details">
              <div className={styles.detailGrid}>
                <DetailRow label="Batch Name"   value={payout.batchName}   />
                <DetailRow label="Reference ID" value={payout.reference}   />
                <DetailRow label="Amount"       value={payout.amount}      />
                <DetailRow label="Due Date"     value={payout.dueDate}     />
                <DetailRow label="Created On"   value={payout.createdOn}   />
                <DetailRow label="Initiated By" value={payout.initiatedBy} />
              </div>
            </Card>

            {/* Card 2 – Status Timeline */}
            <Card title="Status Timeline">
              <ol className={styles.timeline}>
                {timeline.map((step, idx) => (
                  <li key={step.label} className={styles.timelineStep}>
                    {/* Connector line above (skip first) */}
                    {idx > 0 && (
                      <span
                        className={[
                          styles.connector,
                          timeline[idx - 1].state === 'done' ? styles.connectorDone : styles.connectorUpcoming,
                        ].join(' ')}
                      />
                    )}
                    <span className={[styles.dot, styles[`dot_${step.state}`]].join(' ')} />
                    <div className={styles.stepText}>
                      <span className={styles.stepLabel}>{step.label}</span>
                      {step.state !== 'upcoming' && (
                        <span className={styles.stepDate}>{step.date}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

          </div>

          {/* Right column */}
          <div className={styles.rightCol}>

            {/* Card 3 – Vendor Details */}
            <Card title="Vendor Details">
              <div className={styles.detailGrid}>
                <DetailRow label="Vendor Name"    value={payout.vendorName}   />
                <DetailRow label="Vendor ID"      value={payout.vendorId}     />
                <DetailRow label="Bank Account"   value={payout.bankAccount}  />
                <DetailRow label="IFSC Code"      value={payout.ifsc}         />
                <DetailRow label="Email"          value={payout.email}        />
              </div>
            </Card>

            {/* Card 4 – Status */}
            <Card title="Status">
              <div className={styles.statusCard}>
                <StatusBadge status={payout.status} />
                <span className={styles.lastUpdated}>
                  Last updated {payout.lastUpdated}
                </span>
              </div>
            </Card>

          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
