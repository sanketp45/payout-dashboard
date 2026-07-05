'use client';

import { Filter, Download } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { Button } from './Button';
import styles from './TableToolbar.module.css';

export interface TableToolbarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  onFilter?: () => void;
  onExport?: () => void;
}

export function TableToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  onFilter,
  onExport,
}: TableToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <SearchBar
        value={searchValue}
        onChange={onSearchChange}
        placeholder={searchPlaceholder}
        className={styles.search}
      />
      <Button variant="secondary" size="sm" onClick={onFilter}>
        <Filter size={13} />
        Filter
      </Button>
      <Button variant="secondary" size="sm" onClick={onExport}>
        <Download size={13} />
        Export
      </Button>
    </div>
  );
}
