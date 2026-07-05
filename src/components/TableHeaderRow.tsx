import styles from './TableHeaderRow.module.css';

export function TableHeaderRow() {
  return (
    <div className={styles.row}>
      <span className={[styles.cell, styles.vendor].join(' ')}>Vendor</span>
      <span className={[styles.cell, styles.amount].join(' ')}>Amount</span>
      <span className={[styles.cell, styles.status].join(' ')}>Status</span>
      <span className={[styles.cell, styles.dueDate].join(' ')}>Due Date</span>
      <span className={styles.actions} aria-hidden="true" />
    </div>
  );
}
