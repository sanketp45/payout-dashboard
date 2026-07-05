'use client';

import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import styles from './NavItem.module.css';

export interface NavItemProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  href?: string;
  onClick?: () => void;
}

export function NavItem({ icon: Icon, label, active = false, href, onClick }: NavItemProps) {
  const className = [styles.item, active && styles.active].filter(Boolean).join(' ');

  if (href) {
    return (
      <Link href={href} className={className}>
        <span className={styles.icon}><Icon size={16} /></span>
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
    >
      <span className={styles.icon}><Icon size={16} /></span>
      <span>{label}</span>
    </button>
  );
}
