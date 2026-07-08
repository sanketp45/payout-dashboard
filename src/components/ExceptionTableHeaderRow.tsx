import styles from './ExceptionTableHeaderRow.module.css';

export function ExceptionTableHeaderRow() {
  return (
    <div className={styles.row}>
      <span className={[styles.cell, styles.vendor].join(' ')}>Vendor</span>
      <span className={[styles.cell, styles.amount].join(' ')}>Amount</span>
      <span className={[styles.cell, styles.reason].join(' ')}>Failure Reason</span>
      <span className={[styles.cell, styles.failedOn].join(' ')}>Failed On</span>
      <span className={[styles.cell, styles.retries].join(' ')}>Retries</span>
      <span className={[styles.cell, styles.status].join(' ')}>Status</span>
    </div>
  );
}
