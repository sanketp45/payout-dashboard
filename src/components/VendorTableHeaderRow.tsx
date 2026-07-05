import styles from './VendorTableHeaderRow.module.css';

export function VendorTableHeaderRow() {
  return (
    <div className={styles.row}>
      <span className={[styles.cell, styles.vendor].join(' ')}>Vendor</span>
      <span className={[styles.cell, styles.bankStatus].join(' ')}>Bank status</span>
      <span className={[styles.cell, styles.lastPayout].join(' ')}>Last payout</span>
      <span className={[styles.cell, styles.thisMonth].join(' ')}>This month</span>
      <span className={[styles.cell, styles.pending].join(' ')}>Pending</span>
      <span className={styles.actions} aria-hidden="true" />
    </div>
  );
}
