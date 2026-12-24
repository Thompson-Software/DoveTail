import {cn} from './cn';

export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  /** Line stroke color token — defaults to accent. */
  tone?: 'accent' | 'success' | 'danger' | 'neutral';
  /** Fills the area under the line. */
  fill?: boolean;
  className?: string;
}

const strokes: Record<NonNullable<SparklineProps['tone']>, string> = {
  accent: 'var(--dt-accent)',
  success: 'var(--dt-success)',
  danger: 'var(--dt-danger)',
  neutral: 'var(--dt-fg-subtle)',
};

/** Tiny inline trend chart — SVG, no dependencies. */
export function Sparkline({data, width = 120, height = 32, tone = 'accent', fill = true, className}: SparklineProps) {
  if (!data.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pad = 2;

  const points = data.map((v, i) => {
    const x = pad + (i / (data.length - 1 || 1)) * (width - pad * 2);
    const y = pad + (1 - (v - min) / range) * (height - pad * 2);
    return [x, y] as const;
  });

  const line = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${line} L${points[points.length - 1][0].toFixed(1)},${height} L${points[0][0].toFixed(1)},${height} Z`;
  const stroke = strokes[tone];
  const gradientId = `spark-${tone}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`Trend: ${data.length} points from ${min} to ${max}`}
      className={cn('overflow-visible', className)}>
      {fill && (
        <>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stroke} stopOpacity="0.25" />
              <stop offset="100%" stopColor={stroke} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill={`url(#${gradientId})`} />
        </>
      )}
      <path d={line} fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
