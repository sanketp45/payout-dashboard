'use client';

import {
  ResponsiveContainer,
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

export interface LineChartDataPoint {
  date: string;
  value: number;
}

export interface LineChartProps {
  data: LineChartDataPoint[];
  color?: string;
  height?: number;
  hideAxes?: boolean;
}

const tickStyle = { fontSize: 11, fill: '#6B7280' } as const;

function formatValue(value: number): string {
  return value >= 100000 ? `₹${value / 100000}L` : `₹${value}`;
}

export function LineChart({
  data,
  color = '#635BFF',
  height = 120,
  hideAxes = false,
}: LineChartProps) {
  const margin = hideAxes
    ? { top: 4, right: 4, bottom: 4, left: 4 }
    : { top: 4, right: 4, bottom: 0, left: 0 };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsLineChart data={data} margin={margin}>
        {!hideAxes && (
          <XAxis
            dataKey="date"
            tick={tickStyle}
            axisLine={false}
            tickLine={false}
          />
        )}
        {!hideAxes && (
          <YAxis
            ticks={[0, 1000000, 2000000]}
            tickFormatter={formatValue}
            tick={tickStyle}
            axisLine={false}
            tickLine={false}
            width={40}
          />
        )}
        {!hideAxes && (
          <Tooltip
            formatter={(value) => [typeof value === 'number' ? formatValue(value) : value, '']}
            contentStyle={{ fontSize: 11, borderRadius: 6 }}
          />
        )}
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </RechartsLineChart>
    </ResponsiveContainer>
  );
}
