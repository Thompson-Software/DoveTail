import {useRef, useState} from 'react';
import type {KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode} from 'react';
import {cn} from './cn';

export interface CompareSliderProps {
  /** Before layer — the left side of the wipe. */
  before: ReactNode;
  /** After layer — revealed as the handle moves right. */
  after: ReactNode;
  /** Initial split, percent — default 50. */
  defaultPosition?: number;
  /** Controlled split, percent. */
  position?: number;
  onPositionChange?: (position: number) => void;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

/** Before/after wipe — drag the handle or focus it and use arrow keys.
 *  Two stacked layers and a clip, nothing more. */
export function CompareSlider({
  before,
  after,
  defaultPosition = 50,
  position,
  onPositionChange,
  beforeLabel = 'Before',
  afterLabel = 'After',
  className,
}: CompareSliderProps) {
  const [internal, setInternal] = useState(defaultPosition);
  const current = position ?? internal;
  const rootRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const commit = (pct: number) => {
    const clamped = Math.max(0, Math.min(100, pct));
    setInternal(clamped);
    onPositionChange?.(clamped);
  };

  const pctFromX = (clientX: number): number => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return current;
    return ((clientX - rect.left) / rect.width) * 100;
  };

  const onPointerDown = (e: ReactPointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    commit(pctFromX(e.clientX));
  };
  const onPointerMove = (e: ReactPointerEvent) => {
    if (!dragging.current) return;
    commit(pctFromX(e.clientX));
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      commit(current - step);
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      commit(current + step);
    }
    if (e.key === 'Home') {
      e.preventDefault();
      commit(0);
    }
    if (e.key === 'End') {
      e.preventDefault();
      commit(100);
    }
  };

  const labelChip = (text: string, side: 'left' | 'right') => (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute top-2 z-10 rounded-md bg-fg px-1.5 py-0.5 text-xs font-medium text-surface',
        side === 'left' ? 'left-2' : 'right-2',
      )}>
      {text}
    </span>
  );

  return (
    <div
      ref={rootRef}
      className={cn('relative w-full touch-none select-none overflow-hidden rounded-lg border border-border', className)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}>
      {/* No display override on the layer child — forcing block here would
          outrank the consumer's flex/grid utility in the cascade and silently
          kill their layout (centered content collapses to the top-left and
          both layers pile up). Images still get block + full width. */}
      <div className="[&_img]:block [&_img]:w-full">{before}</div>
      {labelChip(beforeLabel, 'left')}
      <div
        aria-hidden="true"
        className="absolute inset-0 [&_img]:block [&_img]:w-full"
        style={{clipPath: `inset(0 0 0 ${current}%)`}}>
        {after}
      </div>
      {labelChip(afterLabel, 'right')}
      {/* the handle — a real slider for keyboard + AT parity */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Comparison position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(current)}
        onKeyDown={onKeyDown}
        className="absolute inset-y-0 z-10 w-0.5 cursor-ew-resize bg-surface shadow-[0_0_0_0.5px] shadow-fg/30 outline-none focus-visible:ring-2 focus-visible:ring-accent"
        style={{left: `${current}%`}}>
        <span className="absolute left-1/2 top-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface shadow-overlay">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M4 2.5 1.5 6 4 9.5M8 2.5 10.5 6 8 9.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="text-fg-muted" />
          </svg>
        </span>
      </div>
    </div>
  );
}
