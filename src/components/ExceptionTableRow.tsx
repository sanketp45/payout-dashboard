'use client';

import { StatusBadge } from './StatusBadge';
import { Button } from './Button';
import styles from './ExceptionTableRow.module.css';

const AVATAR_COLORS = [
  { bg: 'rgba(47,  84, 235, 0.12)', text: '#2f54eb' },
  { bg: 'rgba(23, 179, 136, 0.12)', text: '#0d9488' },
  { bg: 'rgba(217,119,   6, 0.12)', text: '#d97706' },
  { bg: 'rgba(220,  38,  38, 0.12)',text: '#dc2626' },
  { bg: 'rgba(100,  74, 238, 0.12)',text: '#6366f1' },
];

function avatarStyle(initials: string) {
  const idx = (initials.toUpperCase().charCodeAt(0) - 65) % AVATAR_COLORS.length;
  return AVATAR_COLORS[Math.max(0, idx)];
}

/** transient failures can be retried automatically; blocked ones need the vendor to fix something first */
export type ExceptionSeverity = 'transient' | 'blocked';

export interface ExceptionTableRowProps {
  vendorName: string;
  vendorInitials: string;
  batch: string;
  amount: string;
  failureReason: string;
  severity: ExceptionSeverity;
  failedOnDate: string;
  failedOnTime: string;
  retries: number;
  onRetry?: () => void;
  onCancel?: () => void;
}

export function ExceptionTableRow({
  vendorName,
  vendorInitials,
  batch,
  amount,
  failureReason,
  severity,
  failedOnDate,
  failedOnTime,
  retries,
  onRetry,
  onCancel,
}: ExceptionTableRowProps) {
  const { bg, text } = avatarStyle(vendorInitials);
  const retryable = severity === 'transient';

  return (
    <div className={styles.row}>
      {/* Vendor + batch */}
      <div className={[styles.cell, styles.vendor].join(' ')}>
        <span
          className={styles.avatar}
          style={{ backgroundColor: bg, color: text }}
          aria-hidden="true"
        >
          {vendorInitials.slice(0, 2).toUpperCase()}
        </span>
        <div className={styles.vendorInfo}>
          <span className={styles.vendorName}>{vendorName}</span>
          <span className={styles.batch}>{batch}</span>
        </div>
      </div>

      {/* Amount */}
      <span className={[styles.cell, styles.amount].join(' ')}>{amount}</span>

      {/* Failure Reason */}
      <span
        className={[
          styles.cell,
          styles.reason,
          severity === 'blocked' ? styles.reasonBlocked : styles.reasonTransient,
        ].join(' ')}
      >
        {failureReason}
      </span>

      {/* Failed On */}
      <div className={[styles.cell, styles.failedOn].join(' ')}>
        <div className={styles.failedOnInner}>
          <span className={styles.failedOnDate}>{failedOnDate}</span>
          <span className={styles.failedOnTime}>{failedOnTime}</span>
        </div>
      </div>

      {/* Retries */}
      <span className={[styles.cell, styles.retries].join(' ')}>{retries}</span>

      {/* Status + actions */}
      <div className={[styles.cell, styles.status].join(' ')}>
        <StatusBadge status="failed" />
        <Button
          variant="primary"
          size="sm"
          disabled={!retryable}
          onClick={onRetry}
        >
          Retry
        </Button>
        <Button variant="ghost" size="sm" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
