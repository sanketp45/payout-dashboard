import styles from './PayoutTableHeaderRow.module.css';

export function PayoutTableHeaderRow() {
  return (
    <div className={styles.row}>
      <span className={[styles.cell, styles.vendor].join(' ')}>Vendor</span>
      <span className={[styles.cell, styles.amount].join(' ')}>Amount</span>
      <span className={[styles.cell, styles.status].join(' ')}>Status</span>
      <span className={[styles.cell, styles.dueDate].join(' ')}>Due Date</span>
      <span className={[styles.cell, styles.created].join(' ')}>Created</span>
      <span className={[styles.cell, styles.note].join(' ')}>Note / Reason</span>
      <span className={styles.actions} aria-hidden="true" />
    </div>
  );
}
