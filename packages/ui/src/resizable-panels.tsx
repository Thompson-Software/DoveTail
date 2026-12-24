import {useCallback, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface ResizablePanelsProps {
  left: ReactNode;
  right: ReactNode;
  /** Initial left width in percent. */
  defaultSplit?: number;
  minSplit?: number;
  maxSplit?: number;
  className?: string;
}

/** Two panes with a draggable divider — keyboard arrows work too. */
export function ResizablePanels({left, right, defaultSplit = 50, minSplit = 20, maxSplit = 80, className}: ResizablePanelsProps) {
  const [split, setSplit] = useState(defaultSplit);
  const rootRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragging.current || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(Math.max(pct, minSplit), maxSplit));
  }, [minSplit, maxSplit]);

  const onPointerUp = useCallback(() => {
    dragging.current = false;
  }, []);

  return (
    <div ref={rootRef} className={cn('flex h-64 w-full overflow-hidden rounded-xl border border-border bg-surface', className)}>
      <div className="min-w-0 overflow-auto" style={{width: `${split}%`}}>{left}</div>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-valuenow={Math.round(split)}
        aria-label="Resize panels"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setSplit((s) => Math.max(s - 2, minSplit));
          if (e.key === 'ArrowRight') setSplit((s) => Math.min(s + 2, maxSplit));
        }}
        className={cn(
          'w-6 shrink-0 cursor-col-resize bg-transparent transition-colors',
          'hover:bg-accent/20 focus-visible:bg-accent/20 active:bg-accent/20',
        )}
      >
        <span aria-hidden="true" className="mx-auto h-full w-1.5 bg-border" />
      </div>
      <div className="min-w-0 flex-1 overflow-auto">{right}</div>
    </div>
  );
}
