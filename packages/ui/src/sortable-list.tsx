import {useEffect, useRef, useState} from 'react';
import type {KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode} from 'react';
import {cn} from './cn';

export interface SortableItem {
  id: string;
  label: ReactNode;
  /** Secondary line or meta, right-aligned. */
  meta?: ReactNode;
  disabled?: boolean;
}

export interface SortableListProps {
  items: SortableItem[];
  /** Controlled id order. */
  order?: string[];
  defaultOrder?: string[];
  /** Fires with the new id order when a drag or keyboard reorder commits. */
  onReorder?: (order: string[]) => void;
  'aria-label'?: string;
  className?: string;
}

interface DragState {
  id: string;
  /** Row measurements captured at lift: id → {top, height} relative to list. */
  rects: Map<string, {top: number; height: number}>;
  currentY: number;
  /** Insertion index as you drag. */
  over: number;
}

function move(arr: string[], id: string, to: number): string[] {
  const next = arr.filter((x) => x !== id);
  next.splice(Math.max(0, Math.min(next.length, to)), 0, id);
  return next;
}

function Grip() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
      <circle cx="3.5" cy="2.5" r="1.25" /><circle cx="8.5" cy="2.5" r="1.25" />
      <circle cx="3.5" cy="7" r="1.25" /><circle cx="8.5" cy="7" r="1.25" />
      <circle cx="3.5" cy="11.5" r="1.25" /><circle cx="8.5" cy="11.5" r="1.25" />
    </svg>
  );
}

/** Drag-reorderable list — pointer-drag with live reflow, keyboard parity via
 *  the handle: Space lifts, arrows move, Space drops, Escape cancels. */
export function SortableList({
  items,
  order,
  defaultOrder,
  onReorder,
  'aria-label': ariaLabel = 'Sortable list',
  className,
}: SortableListProps) {
  const [internalOrder, setInternalOrder] = useState<string[]>(() => defaultOrder ?? items.map((i) => i.id));
  const [drag, setDrag] = useState<DragState | null>(null);
  const [lifted, setLifted] = useState<string | null>(null); // keyboard-lifted item
  const [announcement, setAnnouncement] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const itemById = new Map(items.map((i) => [i.id, i]));

  const currentOrder = order ?? internalOrder;
  // keep internal order in sync with the item universe
  useEffect(() => {
    setInternalOrder((prev) => {
      const ids = items.map((i) => i.id);
      const kept = prev.filter((id) => ids.includes(id));
      const added = ids.filter((id) => !kept.includes(id));
      return [...kept, ...added];
    });
  }, [items]);

  const commit = (next: string[]) => {
    setInternalOrder(next);
    onReorder?.(next);
  };

  const orderedItems = currentOrder.map((id) => itemById.get(id)).filter((i): i is SortableItem => i != null);

  const startPointerDrag = (e: ReactPointerEvent, id: string) => {
    if (itemById.get(id)?.disabled) return;
    const list = listRef.current;
    if (!list) return;
    const listRect = list.getBoundingClientRect();
    const rects = new Map<string, {top: number; height: number}>();
    list.querySelectorAll('[data-sortable-row]').forEach((row) => {
      const r = row.getBoundingClientRect();
      rects.set((row as HTMLElement).dataset.sortableRow as string, {top: r.top - listRect.top, height: r.height});
    });
    dragging.current = true;
    (e.target as HTMLElement).closest('[data-sortable-handle]')?.setPointerCapture?.(e.pointerId as number);
    setDrag({id, rects, currentY: e.clientY - listRect.top, over: currentOrder.indexOf(id)});
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    if (!dragging.current || !drag) return;
    const listRect = listRef.current?.getBoundingClientRect();
    if (!listRect) return;
    const y = e.clientY - listRect.top;
    // insertion index: count rows whose midpoint is above the pointer
    let over = 0;
    const entries = [...drag.rects.entries()].sort((a, b) => a[1].top - b[1].top);
    for (const [rid, r] of entries) {
      if (rid === drag.id) continue;
      if (y > r.top + r.height / 2) over++;
    }
    setDrag({...drag, currentY: y, over});
  };

  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (drag) {
      const next = move(currentOrder, drag.id, drag.over);
      if (next.join() !== currentOrder.join()) {
        commit(next);
        const item = itemById.get(drag.id);
        setAnnouncement(`${typeof item?.label === 'string' ? item.label : 'Item'} moved to position ${drag.over + 1}`);
      }
    }
    setDrag(null);
  };

  const onHandleKeyDown = (e: KeyboardEvent, id: string) => {
    const idx = currentOrder.indexOf(id);
    const name = itemById.get(id)?.label;
    const label = typeof name === 'string' ? name : 'Item';
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (lifted === id) {
        setLifted(null);
        setAnnouncement(`${label} dropped at position ${idx + 1}`);
      } else {
        setLifted(id);
        setAnnouncement(`${label} lifted — use arrow keys to move, Space to drop`);
      }
      return;
    }
    if (e.key === 'Escape' && lifted === id) {
      e.preventDefault();
      setLifted(null);
      setAnnouncement(`${label} drop cancelled`);
      return;
    }
    if (lifted === id && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      const delta = e.key === 'ArrowUp' ? -1 : 1;
      const next = move(currentOrder, id, idx + delta);
      if (next.join() !== currentOrder.join()) {
        commit(next);
        setAnnouncement(`${label} moved to position ${Math.max(1, Math.min(next.length, idx + delta + 1))}`);
      }
    }
  };

  /* visual offsets during drag: rows between the dragged item's origin and the
     insertion point shift out of the way; the dragged row follows the pointer. */
  const offsets = new Map<string, number>();
  if (drag) {
    const entries = [...drag.rects.entries()].sort((a, b) => a[1].top - b[1].top);
    const dragRect = drag.rects.get(drag.id);
    if (dragRect) {
      const withoutDrag = entries.filter(([rid]) => rid !== drag.id);
      withoutDrag.forEach(([rid, r], i) => {
        const originalIdx = entries.findIndex(([x]) => x === rid);
        const targetIdx = i >= drag.over ? i + 1 : i;
        offsets.set(rid, (targetIdx - originalIdx) * r.height);
      });
      offsets.set(drag.id, drag.currentY - dragRect.top - dragRect.height / 2);
    }
  }

  return (
    <div className={cn('relative', className)}>
      <div
        ref={listRef}
        role="list"
        aria-label={ariaLabel}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="flex flex-col gap-1">
        {orderedItems.map((item) => {
          const isDragged = drag?.id === item.id;
          const isLifted = lifted === item.id;
          const dy = offsets.get(item.id) ?? 0;
          return (
            <div
              key={item.id}
              role="listitem"
              data-sortable-row={item.id}
              className={cn(
                'flex items-center gap-2 rounded-lg border bg-surface px-2 py-2 transition-shadow',
                isDragged ? 'z-10 border-accent shadow-overlay' : 'border-border',
                isLifted && 'border-accent shadow-overlay',
                item.disabled && 'opacity-50',
                drag && !isDragged && 'motion-safe:transition-transform motion-safe:duration-150',
              )}
              style={{transform: dy ? `translateY(${dy}px)` : undefined, position: 'relative'}}>
              <button
                type="button"
                data-sortable-handle
                aria-label={`Reorder ${typeof item.label === 'string' ? item.label : 'item'} — Space to lift, arrows to move`}
                aria-pressed={isLifted}
                disabled={item.disabled}
                onPointerDown={(e) => startPointerDrag(e, item.id)}
                onKeyDown={(e) => onHandleKeyDown(e, item.id)}
                className={cn(
                  'flex size-6 shrink-0 cursor-grab touch-none items-center justify-center rounded text-fg-subtle transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:cursor-grabbing',
                  item.disabled && 'cursor-not-allowed',
                )}>
                <Grip />
              </button>
              <span className="min-w-0 flex-1 truncate text-sm text-fg">{item.label}</span>
              {item.meta && <span className="shrink-0 text-xs text-fg-subtle">{item.meta}</span>}
            </div>
          );
        })}
      </div>
      <span aria-live="polite" className="sr-only">
        {announcement}
      </span>
    </div>
  );
}
