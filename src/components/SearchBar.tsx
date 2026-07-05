'use client';

import { Search } from 'lucide-react';
import styles from './SearchBar.module.css';

export interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function SearchBar({
  placeholder = 'Search...',
  value,
  onChange,
  className,
}: SearchBarProps) {
  return (
    <div className={[styles.wrap, className].filter(Boolean).join(' ')}>
      <Search size={14} className={styles.icon} aria-hidden="true" />
      <input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.input}
      />
    </div>
  );
}
