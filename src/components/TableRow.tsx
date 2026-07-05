'use client';

import { useRouter } from 'next/navigation';
import { MoreVertical } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import type { BadgeStatus } from './StatusBadge';
import styles from './TableRow.module.css';

// Deterministic avatar color from initial — cycles through a small palette
const AVATAR_COLORS = [
  { bg: 'rgba(47, 84, 235, 0.12)',  text: '#2f54eb' },  // brand-primary
  { bg: 'rgba(23, 179, 136, 0.12)', text: '#0d9488' },  // teal
  { bg: 'rgba(217, 119,  6, 0.12)', text: '#d97706' },  // amber
  { bg: 'rgba(220,  38, 38, 0.12)', text: '#dc2626' },  // red
  { bg: 'rgba(100,  74, 238, 0.12)',text: '#6366f1' },  // indigo
];

function avatarStyle(initial: string) {
  const idx = (initial.toUpperCase().charCodeAt(0) - 65) % AVATAR_COLORS.length;
  return AVATAR_COLORS[Math.max(0, idx)];
}

export interface TableRowProps {
  vendorName: string;
  vendorInitial: string;
  amount: string;
  status: BadgeStatus;
  dueDate: string;
  href?: string;
  onActionClick?: () => void;
}

export function TableRow({
  vendorName,
  vendorInitial,
  amount,
  status,
  dueDate,
  href,
  onActionClick,
}: TableRowProps) {
  const { bg, text } = avatarStyle(vendorInitial);
  const router = useRouter();

  return (
    <div
      className={styles.row}
      onClick={href ? () => router.push(href) : undefined}
      style={href ? { cursor: 'pointer' } : undefined}
    >
      {/* Vendor */}
      <div className={[styles.cell, styles.vendor].join(' ')}>
        <span
          className={styles.avatar}
          style={{ backgroundColor: bg, color: text }}
          aria-hidden="true"
        >
          {vendorInitial.toUpperCase()}
        </span>
        <span className={styles.vendorName}>{vendorName}</span>
      </div>

      {/* Amount */}
      <span className={[styles.cell, styles.amount].join(' ')}>{amount}</span>

      {/* Status */}
      <div className={[styles.cell, styles.status].join(' ')}>
        <StatusBadge status={status} />
      </div>

      {/* Due Date */}
      <span className={[styles.cell, styles.dueDate].join(' ')}>{dueDate}</span>

      {/* Actions */}
      <div className={[styles.cell, styles.actions].join(' ')}>
        <button
          className={styles.actionBtn}
          onClick={(e) => { e.stopPropagation(); onActionClick?.(); }}
          aria-label="Row actions"
        >
          <MoreVertical size={16} />
        </button>
      </div>
    </div>
  );
}
