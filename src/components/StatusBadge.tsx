import styles from './StatusBadge.module.css';

export type BadgeStatus = 'paid' | 'pending' | 'failed' | 'processing' | 'verified' | 'unverified';

const LABELS: Record<BadgeStatus, string> = {
  paid: 'Paid',
  pending: 'Pending',
  failed: 'Failed',
  processing: 'Processing',
  verified: '✓ Verified',
  unverified: '× Unverified',
};

export interface StatusBadgeProps {
  status: BadgeStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={[styles.badge, styles[status]].join(' ')}>
      {LABELS[status]}
    </span>
  );
}
