import styles from './StatCard.module.css';

export interface StatCardProps {
  label: string;
  value: string;
  /** Percentage change, e.g. 12 or -3 */
  trend: number;
  subLabel?: string;
  /** SVG polyline points, 0–100 range on both axes */
  sparkData?: number[];
  /** CSS color for the sparkline line and gradient fill */
  sparkColor?: string;
}

const DEFAULT_SPARK: number[] = [38, 30, 35, 15, 20, 10, 18];

function Sparkline({
  data = DEFAULT_SPARK,
  color = 'var(--pd-color-brand-primary)',
}: {
  data?: number[];
  color?: string;
}) {
  const W = 100;
  const H = 50;
  const step = W / (data.length - 1);

  const points = data.map((y, i) => [i * step, y] as [number, number]);

  // Build cubic bezier path
  function buildPath(pts: [number, number][]) {
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [px, py] = pts[i - 1];
      const [cx, cy] = pts[i];
      const mx = (px + cx) / 2;
      d += ` C ${mx} ${py} ${mx} ${cy} ${cx} ${cy}`;
    }
    return d;
  }

  const linePath = buildPath(points);
  const last = points[points.length - 1];
  const areaPath = `${linePath} L ${last[0]} ${H} L ${points[0][0]} ${H} Z`;
  const gradientId = `spark-grad-${Math.random().toString(36).slice(2, 7)}`;

  return (
    <svg
      className={styles.sparkline}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradientId})`} stroke="none" />
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrendPill({ trend }: { trend: number }) {
  const positive = trend >= 0;
  return (
    <span className={[styles.pill, positive ? styles.pillPositive : styles.pillNegative].join(' ')}>
      <svg
        className={styles.arrow}
        viewBox="0 0 8 6"
        aria-hidden="true"
      >
        {positive ? (
          <polygon points="4,0 8,6 0,6" />
        ) : (
          <polygon points="0,0 8,0 4,6" />
        )}
      </svg>
      {positive ? '+' : ''}{trend}%
    </span>
  );
}

export function StatCard({
  label,
  value,
  trend,
  subLabel = 'compared to last week',
  sparkData,
  sparkColor,
}: StatCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.left}>
        <span className={styles.label}>{label}</span>
        <div className={styles.midRow}>
          <span className={styles.value}>{value}</span>
          <TrendPill trend={trend} />
        </div>
        <span className={styles.sub}>{subLabel}</span>
      </div>
      <Sparkline data={sparkData} color={sparkColor} />
    </div>
  );
}
