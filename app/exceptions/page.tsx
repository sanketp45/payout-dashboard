import { DashboardLayout } from '@/src/components/DashboardLayout';
import { Button } from '@/src/components/Button';
import styles from './page.module.css';

// ── Types ──────────────────────────────────────────────────────────────────────

type FailureReason =
  | 'Insufficient Funds'
  | 'Invalid Account'
  | 'Bank Timeout'
  | 'Daily Limit Exceeded';

interface ExceptionRow {
  initial: string;
  vendorName: string;
  amount: string;
  failureReason: FailureReason;
  failedOn: string;
  retryCount: number;
}

// ── Mock data ──────────────────────────────────────────────────────────────────

const EXCEPTIONS: ExceptionRow[] = [
  { initial: 'I', vendorName: 'Infosys Ltd',    amount: '₹1,80,000', failureReason: 'Insufficient Funds',  failedOn: '10 Jun, 2:34 PM',  retryCount: 2 },
  { initial: 'T', vendorName: 'TechCorp India', amount: '₹45,000',   failureReason: 'Bank Timeout',         failedOn: '12 Jun, 11:15 AM', retryCount: 1 },
  { initial: 'W', vendorName: 'Wipro Services', amount: '₹92,500',   failureReason: 'Invalid Account',      failedOn: '08 Jun, 4:50 PM',  retryCount: 0 },
  { initial: 'H', vendorName: 'HCL Solutions',  amount: '₹2,10,000', failureReason: 'Daily Limit Exceeded', failedOn: '15 Jun, 9:20 AM',  retryCount: 3 },
  { initial: 'C', vendorName: 'Cognizant Corp', amount: '₹88,000',   failureReason: 'Insufficient Funds',  failedOn: '18 Jun, 1:45 PM',  retryCount: 1 },
  { initial: 'M', vendorName: 'Mphasis Ltd',    amount: '₹62,000',   failureReason: 'Bank Timeout',         failedOn: '20 Jun, 3:30 PM',  retryCount: 2 },
];

// ── Avatar color (deterministic from initial) ──────────────────────────────────

const AVATAR_COLORS = [
  { bg: 'rgba(47,84,235,0.12)',  text: '#2f54eb' },
  { bg: 'rgba(23,179,136,0.12)', text: '#0d9488' },
  { bg: 'rgba(217,119,6,0.12)',  text: '#d97706' },
  { bg: 'rgba(220,38,38,0.12)',  text: '#dc2626' },
  { bg: 'rgba(100,74,238,0.12)', text: '#6366f1' },
];

function avatarStyle(initial: string) {
  const idx = (initial.toUpperCase().charCodeAt(0) - 65) % AVATAR_COLORS.length;
  return AVATAR_COLORS[Math.max(0, idx)];
}

// ── Summary stats ──────────────────────────────────────────────────────────────

const SUMMARY = [
  { label: 'Failed Today',            value: '3'         },
  { label: 'Pending Review',          value: '7'         },
  { label: 'Total Failed This Month', value: '₹2,34,000' },
];

// ── Page ───────────────────────────────────────────────────────────────────────

export default function ExceptionsPage() {
  return (
    <DashboardLayout>
      <div className={styles.page}>

        {/* ── Heading row ──────────────────────────────────────── */}
        <div className={styles.headingRow}>
          <h1 className={styles.heading}>Exceptions</h1>
          <Button variant="secondary" size="sm">Export CSV</Button>
        </div>

        {/* ── Summary bar ──────────────────────────────────────── */}
        <div className={styles.summaryBar}>
          {SUMMARY.map((s, i) => (
            <div key={s.label} className={styles.summaryCell}>
              <div className={styles.summaryContent}>
                <span className={styles.summaryLabel}>{s.label}</span>
                <span className={styles.summaryValue}>{s.value}</span>
              </div>
              {i < SUMMARY.length - 1 && <span className={styles.summaryDivider} />}
            </div>
          ))}
        </div>

        {/* ── Table ────────────────────────────────────────────── */}
        <div className={styles.table}>

          {/* Header */}
          <div className={styles.headerRow}>
            <span className={[styles.col, styles.colVendor].join(' ')}>Vendor</span>
            <span className={[styles.col, styles.colAmount].join(' ')}>Amount</span>
            <span className={[styles.col, styles.colReason].join(' ')}>Failure Reason</span>
            <span className={[styles.col, styles.colDate].join(' ')}>Failed On</span>
            <span className={[styles.col, styles.colRetry].join(' ')}>Retry Count</span>
            <span className={[styles.col, styles.colActions].join(' ')}>Actions</span>
          </div>

          {/* Data rows */}
          {EXCEPTIONS.map((ex) => {
            const { bg, text } = avatarStyle(ex.initial);
            return (
              <div key={ex.vendorName} className={styles.row}>

                {/* Vendor */}
                <div className={[styles.cell, styles.colVendor].join(' ')}>
                  <span
                    className={styles.avatar}
                    style={{ backgroundColor: bg, color: text }}
                    aria-hidden="true"
                  >
                    {ex.initial}
                  </span>
                  <span className={styles.vendorName}>{ex.vendorName}</span>
                </div>

                {/* Amount */}
                <div className={[styles.cell, styles.colAmount].join(' ')}>
                  <span className={styles.amount}>{ex.amount}</span>
                </div>

                {/* Failure Reason */}
                <div className={[styles.cell, styles.colReason].join(' ')}>
                  {ex.failureReason}
                </div>

                {/* Failed On */}
                <div className={[styles.cell, styles.colDate].join(' ')}>
                  {ex.failedOn}
                </div>

                {/* Retry Count */}
                <div className={[styles.cell, styles.colRetry].join(' ')}>
                  {ex.retryCount}
                </div>

                {/* Actions */}
                <div className={[styles.cell, styles.colActions].join(' ')}>
                  <Button variant="primary" size="sm">Retry</Button>
                  <Button variant="ghost" size="sm">Cancel</Button>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
