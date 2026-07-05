import type { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import styles from './DashboardLayout.module.css';

export interface DashboardLayoutProps {
  children?: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.right}>
        <Header />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
