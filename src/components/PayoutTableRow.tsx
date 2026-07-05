'use client';

import { StatusBadge } from './StatusBadge';
import type { BadgeStatus } from './StatusBadge';
import styles from './PayoutTableRow.module.css';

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

export type PayoutAction = 'pay' | 'retry' | null;

export interface PayoutTableRowProps {
  vendorName: string;
  vendorInitials: string;
  batch: string;
  amount: string;
  status: BadgeStatus;
  dueDate: string;
  created: string;
  note?: string;
  action?: PayoutAction;
  onAction?: () => void;
}

export function PayoutTableRow({
  vendorName,
  vendorInitials,
  batch,
  amount,
  status,
  dueDate,
  created,
  note,
  action,
  onAction,
}: PayoutTableRowProps) {
  const { bg, text } = avatarStyle(vendorInitials);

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

      {/* Status */}
      <div className={[styles.cell, styles.status].join(' ')}>
        <StatusBadge status={status} />
      </div>

      {/* Due Date */}
      <span className={[styles.cell, styles.dueDate].join(' ')}>{dueDate}</span>

      {/* Created */}
      <span className={[styles.cell, styles.created].join(' ')}>{created}</span>

      {/* Note / Reason */}
      <span className={[styles.cell, styles.note].join(' ')} title={note}>
        {note || '—'}
      </span>

      {/* Actions */}
      <div className={[styles.cell, styles.actions].join(' ')}>
        {action === 'pay' && (
          <button className={[styles.actionBtn, styles.payBtn].join(' ')} onClick={onAction}>
            Pay
          </button>
        )}
        {action === 'retry' && (
          <button className={[styles.actionBtn, styles.retryBtn].join(' ')} onClick={onAction}>
            Retry
          </button>
        )}
        {!action && <span className={styles.dash}>—</span>}
      </div>
    </div>
  );
}
