'use client';

import { ChevronDown } from 'lucide-react';
import styles from './FilterBar.module.css';

export interface FilterBarProps {
  activePeriod?: string;
  compareLabel?: string;
  granularity?: string;
  onAdd?: () => void;
  onEdit?: () => void;
}

export function FilterBar({
  activePeriod = 'Last 7 days',
  compareLabel = 'Previous period',
  granularity = 'Daily',
  onAdd,
  onEdit,
}: FilterBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.left}>
        <button type="button" className={`${styles.pill} ${styles.pillActive}`}>
          {activePeriod}
        </button>
        <span className={styles.sep}>compared to</span>
        <button type="button" className={styles.pill}>
          {compareLabel} <ChevronDown size={11} />
        </button>
        <button type="button" className={styles.pill}>
          {granularity} <ChevronDown size={11} />
        </button>
      </div>

      <div className={styles.right}>
        <button type="button" className={styles.btnSecondary} onClick={onAdd}>
          + Add
        </button>
        <button type="button" className={styles.btnGhost} onClick={onEdit}>
          Edit
        </button>
      </div>
    </div>
  );
}
