import { DashboardLayout } from '@/src/components/DashboardLayout';
import { FilterBar } from '@/src/components/FilterBar';
import { OverviewGrid } from '@/src/components/OverviewGrid';
import styles from './page.module.css';

export default function Home() {
  return (
    <DashboardLayout activeItem="Dashboard">
      <div className={styles.page}>
        {/* Heading */}
        <h1 className={styles.heading}>Your Overview</h1>

        {/* Filter pills */}
        <FilterBar />

        {/* 3×2 metrics grid */}
        <OverviewGrid />

      </div>
    </DashboardLayout>
  );
}
