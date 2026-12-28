import {useMemo} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {formatNum} from './chart-internals';

export interface FunnelStage {
  label: string;
  value: number;
  /** Small supporting line — e.g. average time in stage. */
  detail?: ReactNode;
}

export interface FunnelChartProps {
  stages: FunnelStage[];
  /** Row height in px — default 46. */
  rowHeight?: number;
  /** Show conversion % between stages — default true. */
  showConversion?: boolean;
  formatValue?: (v: number) => string;
  /** Label column width — default 140. */
  labelWidth?: number;
  className?: string;
}

const BAR_COLOR = 'var(--dt-accent)';

/** Conversion funnel — centered stage bars sized by value, with conversion
 *  percentages between stages. Values arrive as props; nothing fetches. */
export function FunnelChart({
  stages,
  rowHeight = 46,
  showConversion = true,
  formatValue = formatNum,
  labelWidth = 140,
  className,
}: FunnelChartProps) {
  const max = useMemo(() => Math.max(1, ...stages.map((s) => Math.max(0, s.value))), [stages]);

  return (
    <div className={cn('flex flex-col', className)}>
      {stages.map((stage, i) => {
        const prev = i > 0 ? stages[i - 1].value : null;
        const conv = prev != null && prev > 0 ? (Math.max(0, stage.value) / prev) * 100 : null;
        const w = (Math.max(0, stage.value) / max) * 100;
        return (
          <div key={i} className="flex items-center gap-3" style={{height: rowHeight}}>
            <div className="flex shrink-0 flex-col justify-center" style={{width: labelWidth}}>
              <span className="truncate text-sm font-medium text-fg">{stage.label}</span>
              {stage.detail && <span className="truncate text-xs text-fg-subtle">{stage.detail}</span>}
            </div>
            <div className="relative h-7 min-w-0 flex-1">
              <div
                className="absolute inset-y-0 left-0 rounded-md"
                style={{width: `${w}%`, minWidth: stage.value > 0 ? 30 : 0, background: BAR_COLOR, opacity: 1 - i * 0.06}}
              />
            </div>
            <div className="flex w-24 shrink-0 flex-col items-end justify-center">
              <span className="text-xs font-medium tabular-nums text-fg">{formatValue(stage.value)}</span>
              {showConversion && conv != null && (
                <span className="text-xs tabular-nums text-fg-subtle">
                  ↓ {conv.toFixed(conv >= 10 ? 0 : 1)}%
                </span>
              )}
            </div>
          </div>
        );
      })}
      {stages.length === 0 && <div className="py-6 text-center text-sm text-fg-muted">No stages</div>}
    </div>
  );
}
