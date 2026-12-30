import {useRef, useState} from 'react';
import type {KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode} from 'react';
import {cn, Avatar} from '@dovetail/ui';

export interface KanbanCard {
  id: string;
  title: ReactNode;
  /** Small print under the title — labels, due dates. */
  meta?: ReactNode;
  /** Assignee name — renders an initials avatar. */
  assignee?: string;
}

export interface KanbanColumn {
  id: string;
  title: ReactNode;
  cards: KanbanCard[];
  /** Cap indicator — shows "n / cap" when set. */
  cap?: number;
}

export interface KanbanBoardProps {
  columns: KanbanColumn[];
  /** Fires with the new column state after every committed move. */
  onChange?: (columns: KanbanColumn[]) => void;
  className?: string;
}

interface DragState {
  cardId: string;
  fromCol: string;
  x: number;
  y: number;
  /** drop target — column + insertion index. */
  colId: string;
  index: number;
}

function locate(cols: KanbanColumn[], cardId: string): {col: number; idx: number} | null {
  for (let c = 0; c < cols.length; c++) {
    const idx = cols[c].cards.findIndex((k) => k.id === cardId);
    if (idx !== -1) return {col: c, idx};
  }
  return null;
}

/* Insertion indexes are always in post-removal space — hit-testing already
   excludes the dragged card, so no adjustment is needed anywhere. */
function moveCard(cols: KanbanColumn[], cardId: string, toCol: number, toIdx: number): KanbanColumn[] {
  const from = locate(cols, cardId);
  if (!from) return cols;
  const card = cols[from.col].cards[from.idx];
  const next = cols.map((c) => ({...c, cards: [...c.cards]}));
  next[from.col].cards.splice(from.idx, 1);
  next[toCol].cards.splice(Math.max(0, Math.min(next[toCol].cards.length, toIdx)), 0, card);
  return next;
}

/** Columns of draggable cards — pointer-drag across columns with a live
 *  insertion indicator, and keyboard parity: focus a card, Space lifts,
 *  arrows move (up/down within the column, left/right across), Space drops,
 *  Escape cancels. */
export function KanbanBoard({columns, onChange, className}: KanbanBoardProps) {
  const [drag, setDrag] = useState<DragState | null>(null);
  const [lifted, setLifted] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const boardRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const commit = (next: KanbanColumn[]) => onChange?.(next);

  const hitTest = (x: number, y: number): {colId: string; index: number} | null => {
    const board = boardRef.current;
    if (!board) return null;
    const cols = board.querySelectorAll('[data-kanban-col]');
    for (const col of cols) {
      const r = col.getBoundingClientRect();
      if (x >= r.left && x <= r.right) {
        const colId = (col as HTMLElement).dataset.kanbanCol as string;
        const cards = col.querySelectorAll('[data-kanban-card]');
        let index = 0;
        cards.forEach((card) => {
          if ((card as HTMLElement).dataset.kanbanCard === drag?.cardId) return;
          const cr = card.getBoundingClientRect();
          if (y > cr.top + cr.height / 2) index++;
        });
        return {colId, index};
      }
    }
    return null;
  };

  const startDrag = (e: ReactPointerEvent, cardId: string, colId: string) => {
    dragging.current = true;
    const hit = hitTest(e.clientX, e.clientY);
    setDrag({cardId, fromCol: colId, x: e.clientX, y: e.clientY, colId: hit?.colId ?? colId, index: hit?.index ?? 0});
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    if (!dragging.current || !drag) return;
    const hit = hitTest(e.clientX, e.clientY);
    setDrag({...drag, x: e.clientX, y: e.clientY, colId: hit?.colId ?? drag.colId, index: hit?.index ?? drag.index});
  };

  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (drag) {
      const colIdx = columns.findIndex((c) => c.id === drag.colId);
      if (colIdx !== -1) {
        const next = moveCard(columns, drag.cardId, colIdx, drag.index);
        commit(next);
        const pos = locate(next, drag.cardId);
        if (pos) {
          const card = next[pos.col].cards[pos.idx];
          setAnnouncement(`${typeof card.title === 'string' ? card.title : 'Card'} moved to ${next[pos.col].title}, position ${pos.idx + 1}`);
        }
      }
    }
    setDrag(null);
  };

  const onCardKeyDown = (e: KeyboardEvent, card: KanbanCard) => {
    const pos = locate(columns, card.id);
    if (!pos) return;
    const title = typeof card.title === 'string' ? card.title : 'Card';
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (lifted === card.id) {
        setLifted(null);
        setAnnouncement(`${title} dropped in ${columns[pos.col].title}, position ${pos.idx + 1}`);
      } else {
        setLifted(card.id);
        setAnnouncement(`${title} lifted — arrows to move, Space to drop`);
      }
      return;
    }
    if (e.key === 'Escape' && lifted === card.id) {
      e.preventDefault();
      setLifted(null);
      return;
    }
    if (lifted !== card.id) return;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const delta = e.key === 'ArrowUp' ? -1 : 1;
      const next = moveCard(columns, card.id, pos.col, pos.idx + delta);
      commit(next);
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const delta = e.key === 'ArrowLeft' ? -1 : 1;
      const targetCol = pos.col + delta;
      if (targetCol < 0 || targetCol >= columns.length) return;
      const next = moveCard(columns, card.id, targetCol, columns[targetCol].cards.length);
      commit(next);
      setAnnouncement(`${title} moved to ${columns[targetCol].title}`);
    }
  };

  const draggedCard = drag
    ? columns.flatMap((c) => c.cards).find((k) => k.id === drag.cardId)
    : null;

  return (
    <div
      ref={boardRef}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={cn('flex items-start gap-3 overflow-x-auto pb-2', className)}>
      {columns.map((col) => {
        const isTarget = drag?.colId === col.id;
        // insertion index adjustment: dragged card hidden in its origin column
        return (
          <div
            key={col.id}
            data-kanban-col={col.id}
            className={cn(
              'flex w-64 shrink-0 flex-col rounded-lg border bg-subtle/60 p-2 transition-colors',
              isTarget ? 'border-accent' : 'border-border',
            )}>
            <div className="flex items-baseline justify-between px-1.5 pb-2 pt-1">
              <span className="text-sm font-semibold text-fg">{col.title}</span>
              <span className="text-xs tabular-nums text-fg-subtle">
                {col.cards.length}{col.cap != null ? ` / ${col.cap}` : ''}
              </span>
            </div>
            <div className="flex min-h-8 flex-col gap-1.5">
              {col.cards.map((card, i) => {
                const isDragged = drag?.cardId === card.id;
                const showIndicatorBefore = isTarget && drag && drag.index === i;
                return (
                  <div key={card.id}>
                    {showIndicatorBefore && <div aria-hidden="true" className="mb-1.5 h-0.5 rounded-full bg-accent-strong" />}
                    <div
                      data-kanban-card={card.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${typeof card.title === 'string' ? card.title : 'Card'} — Space to lift, arrows to move`}
                      aria-pressed={lifted === card.id}
                      onPointerDown={(e) => startDrag(e, card.id, col.id)}
                      onKeyDown={(e) => onCardKeyDown(e, card)}
                      className={cn(
                        'flex cursor-grab touch-none flex-col gap-1.5 rounded-md border bg-surface px-2.5 py-2 shadow-xs transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:cursor-grabbing',
                        lifted === card.id || isDragged ? 'border-accent shadow-overlay' : 'border-border',
                        isDragged && 'opacity-40',
                      )}>
                      <span className="text-sm font-medium text-fg">{card.title}</span>
                      <span className="flex items-center justify-between gap-2">
                        {card.meta ? <span className="text-xs text-fg-subtle">{card.meta}</span> : <span />}
                        {card.assignee && <Avatar size="sm" name={card.assignee} />}
                      </span>
                    </div>
                  </div>
                );
              })}
              {isTarget && drag && drag.index >= col.cards.filter((k) => k.id !== drag.cardId).length && (
                <div aria-hidden="true" className="h-0.5 rounded-full bg-accent-strong" />
              )}
              {col.cards.length === 0 && !isTarget && (
                <span className="px-1.5 py-1 text-xs text-fg-subtle">No cards</span>
              )}
            </div>
          </div>
        );
      })}
      {/* floating drag clone */}
      {drag && draggedCard && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-overlay w-60 rounded-md border border-accent bg-surface px-2.5 py-2 shadow-overlay"
          style={{left: drag.x - 24, top: drag.y - 16}}>
          <span className="text-sm font-medium text-fg">{draggedCard.title}</span>
        </div>
      )}
      <span aria-live="polite" className="sr-only">
        {announcement}
      </span>
    </div>
  );
}
