'use client';

import { LayoutDashboard, Send, Users, AlertTriangle, Settings } from 'lucide-react';
import { NavItem } from './NavItem';
import styles from './Sidebar.module.css';

export interface SidebarProps {
  activeItem?: 'Dashboard' | 'Payouts' | 'Vendors' | 'Exceptions' | 'Settings';
  onNavigate?: (item: string) => void;
}

export function Sidebar({ activeItem = 'Dashboard', onNavigate }: SidebarProps) {
  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logoArea}>
        <div className={styles.logoBadge}>PD</div>
        <span className={styles.logoName}>Payout Dashboard</span>
      </div>

      {/* Primary nav */}
      <nav className={styles.topNav}>
        <NavItem icon={LayoutDashboard} label="Dashboard" active={activeItem === 'Dashboard'} href="/" />
        <NavItem icon={Send} label="Payouts" active={activeItem === 'Payouts'} href="/payouts" />
        <NavItem icon={Users} label="Vendors" active={activeItem === 'Vendors'} href="/vendors" />
        <NavItem icon={AlertTriangle} label="Exceptions" active={activeItem === 'Exceptions'} href="/exceptions" />
      </nav>

      {/* Settings pinned at bottom */}
      <div className={styles.bottom}>
        <NavItem
          icon={Settings}
          label="Settings"
          active={activeItem === 'Settings'}
          onClick={() => onNavigate?.('Settings')}
        />
      </div>
    </aside>
  );
}
