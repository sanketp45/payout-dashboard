'use client';

import { useState } from 'react';
import { Bell } from 'lucide-react';
import { SearchBar } from './SearchBar';
import styles from './Header.module.css';

export interface HeaderProps {
  userInitials?: string;
  onSearch?: (query: string) => void;
}

export function Header({ userInitials = 'JD', onSearch }: HeaderProps) {
  const [query, setQuery] = useState('');

  function handleSearch(value: string) {
    setQuery(value);
    onSearch?.(value);
  }

  return (
    <header className={styles.header}>
      <SearchBar
        value={query}
        onChange={handleSearch}
        placeholder="Search..."
        className={styles.search}
      />

      {/* Right actions: bell + avatar */}
      <div className={styles.right}>
        <button type="button" className={styles.iconBtn} aria-label="Notifications">
          <Bell size={18} />
        </button>
        <div className={styles.avatar}>{userInitials}</div>
      </div>
    </header>
  );
}
