import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { GlowingEffect } from './GlowingEffect';
import styles from './VendorStatCard.module.css';

export type InsightType = 'success' | 'warning' | 'neutral' | 'error';

export interface VendorStatCardProps {
  title: string;
  value: string;
  suffix?: string;
  change?: {
    value: string;
    direction: 'up' | 'down' | 'flat';
  };
  benchmarks: {
    avgPlatform: string;
    top10: string;
  };
  insight: {
    type: InsightType;
    title: string;
    description: string;
  };
}

const INSIGHT_ICONS: Record<string, string> = {
  success: '✓',
  warning: '▲',
  neutral: '→',
  error:   '✕',
};

export function VendorStatCard({
  title,
  value,
  suffix,
  change,
  benchmarks,
  insight,
}: VendorStatCardProps) {
  return (
    <div className={styles.card}>
      <GlowingEffect disabled={false} spread={60} borderWidth={3} movementDuration={1.5} />
      {/* Header */}
      <div className={styles.head}>
        <span className={styles.title}>{title}</span>
        <span className={styles.infoIcon}>ⓘ</span>
      </div>

      {/* Value row */}
      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
        {suffix && <span className={styles.suffix}>{suffix}</span>}
        {change && (
          <span
            className={[
              styles.change,
              change.direction === 'up' ? styles.changeUp : change.direction === 'down' ? styles.changeDown : styles.changeFlat,
            ].join(' ')}
          >
            {change.direction === 'up' && <TrendingUp size={12} />}
            {change.direction === 'down' && <TrendingDown size={12} />}
            {change.direction === 'flat' && <Minus size={12} />}
            {change.value}
          </span>
        )}
      </div>

      {/* Benchmarks */}
      <div className={styles.benchmarks}>
        <div className={styles.benchmarkRow}>
          <span className={styles.benchmarkLabel}>Avg platform</span>
          <span className={styles.benchmarkValue}>{benchmarks.avgPlatform}</span>
        </div>
        <div className={styles.benchmarkRow}>
          <span className={styles.benchmarkLabel}>Top 10%</span>
          <span className={styles.benchmarkValue}>{benchmarks.top10}</span>
        </div>
      </div>

      {/* Insight strip */}
      <div className={[styles.insight, styles[insight.type]].join(' ')}>
        <span className={styles.insightIcon}>{INSIGHT_ICONS[insight.type]}</span>
        <div className={styles.insightText}>
          <span className={styles.insightTitle}>{insight.title}</span>
          <span className={styles.insightDesc}>{insight.description}</span>
        </div>
      </div>
    </div>
  );
}
