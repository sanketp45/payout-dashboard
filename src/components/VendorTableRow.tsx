'use client';

import { MoreVertical } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import styles from './VendorTableRow.module.css';

const AVATAR_COLORS = [
  { bg: 'rgba(47,  84, 235, 0.12)', text: '#2f54eb' },
  { bg: 'rgba(23, 179, 136, 0.12)', text: '#0d9488' },
  { bg: 'rgba(217,119,   6, 0.12)', text: '#d97706' },
  { bg: 'rgba(220,  38,  38, 0.12)', text: '#dc2626' },
  { bg: 'rgba(100,  74, 238, 0.12)', text: '#6366f1' },
];

function avatarStyle(initials: string) {
  const idx = (initials.toUpperCase().charCodeAt(0) - 65) % AVATAR_COLORS.length;
  return AVATAR_COLORS[Math.max(0, idx)];
}

export interface VendorTableRowProps {
  vendorName: string;
  vendorInitials: string;
  vendorEmail: string;
  bankStatus: 'verified' | 'unverified';
  lastPayout: string;
  thisMonth: string;
  pending: string;
  hasPay?: boolean;
  onPay?: () => void;
  onActionClick?: () => void;
}

export function VendorTableRow({
  vendorName,
  vendorInitials,
  vendorEmail,
  bankStatus,
  lastPayout,
  thisMonth,
  pending,
  hasPay = false,
  onPay,
  onActionClick,
}: VendorTableRowProps) {
  const { bg, text } = avatarStyle(vendorInitials);

  return (
    <div className={styles.row}>
      {/* Vendor: avatar + name + email */}
      <div className={[styles.cell, styles.vendor].join(' ')}>
        <span
          className={styles.avatar}
          style={{ backgroundColor: bg, color: text }}
          aria-hidden="true"
        >
          {vendorInitials.slice(0, 2).toUpperCase()}
        </span>
        <div className={styles.nameStack}>
          <span className={styles.vendorName}>{vendorName}</span>
          <span className={styles.vendorEmail}>{vendorEmail}</span>
        </div>
      </div>

      {/* Bank status */}
      <div className={[styles.cell, styles.bankStatus].join(' ')}>
        <StatusBadge status={bankStatus} />
      </div>

      {/* Last payout */}
      <span className={[styles.cell, styles.lastPayout].join(' ')}>{lastPayout}</span>

      {/* This month */}
      <span className={[styles.cell, styles.thisMonth].join(' ')}>{thisMonth}</span>

      {/* Pending */}
      <span
        className={[
          styles.cell,
          styles.pending,
          hasPay ? styles.pendingHighlight : '',
        ].filter(Boolean).join(' ')}
      >
        {pending}
      </span>

      {/* Actions */}
      <div className={[styles.cell, styles.actions].join(' ')}>
        {hasPay && (
          <button
            className={styles.payBtn}
            onClick={onPay}
            aria-label={`Pay ${vendorName}`}
          >
            Pay
          </button>
        )}
        <button
          className={styles.actionBtn}
          onClick={onActionClick}
          aria-label="More actions"
        >
          <MoreVertical size={15} />
        </button>
      </div>
    </div>
  );
}
