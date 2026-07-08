import type { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import type { SidebarProps } from './Sidebar';
import styles from './DashboardLayout.module.css';

export interface DashboardLayoutProps {
  activeItem?: SidebarProps['activeItem'];
  children?: ReactNode;
}

export function DashboardLayout({ activeItem, children }: DashboardLayoutProps) {
  return (
    <div className={styles.shell}>
      <Sidebar activeItem={activeItem} />
      <div className={styles.right}>
        <Header />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
