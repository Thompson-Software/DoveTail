import {useRef, useState} from 'react';
import type {KeyboardEvent, ReactNode} from 'react';
import {cn} from './cn';

export interface GridColumn {
  key: string;
  label: ReactNode;
  /** text is default; choice gets a typeahead datalist. */
  type?: 'text' | 'number' | 'choice';
  options?: string[];
}

export interface GridRow {
  id: string;
  cells: Record<string, string>;
}

export interface EditableGridProps {
  columns: GridColumn[];
  rows: GridRow[];
  /** Fires on every committed cell edit. */
  onCellEdit?: (rowId: string, column: string, value: string) => void;
  /** Column header for the row-number gutter. */
  className?: string;
}

/** Spreadsheet-lite — click a cell to edit, Enter commits, Escape cancels,
 *  Tab and arrows traverse. Bounded scope on purpose: no virtualization, no
 *  pivot, no hundred-column resize machinery. */
export function EditableGrid({columns, rows, onCellEdit, className}: EditableGridProps) {
  const [editing, setEditing] = useState<{row: string; col: string} | null>(null);
  const [draft, setDraft] = useState('');
  const [focus, setFocus] = useState<{r: number; c: number}>({r: 0, c: 0});
  const gridRef = useRef<HTMLDivElement>(null);

  const startEdit = (row: GridRow, col: GridColumn) => {
    setEditing({row: row.id, col: col.key});
    setDraft(row.cells[col.key] ?? '');
  };

  const commitEdit = () => {
    if (!editing) return;
    const row = rows.find((r) => r.id === editing.row);
    if (row && (row.cells[editing.col] ?? '') !== draft) {
      onCellEdit?.(editing.row, editing.col, draft);
    }
    setEditing(null);
  };

  const cellRef = (r: number, c: number) => gridRef.current?.querySelector<HTMLElement>(`[data-cell="${r}-${c}"]`);

  const moveFocus = (r: number, c: number) => {
    const cr = Math.max(0, Math.min(rows.length - 1, r));
    const cc = Math.max(0, Math.min(columns.length - 1, c));
    setFocus({r: cr, c: cc});
    cellRef(cr, cc)?.focus();
  };

  const onCellKeyDown = (e: KeyboardEvent, ri: number, ci: number, row: GridRow, col: GridColumn) => {
    if (editing) return; // inputs handle their own keys
    if (e.key === 'Enter' || e.key === 'F2') {
      e.preventDefault();
      startEdit(row, col);
    }
    if (e.key === 'ArrowUp') { e.preventDefault(); moveFocus(ri - 1, ci); }
    if (e.key === 'ArrowDown') { e.preventDefault(); moveFocus(ri + 1, ci); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); moveFocus(ri, ci - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); moveFocus(ri, ci + 1); }
    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) moveFocus(ci === 0 ? ri - 1 : ri, ci === 0 ? columns.length - 1 : ci - 1);
      else moveFocus(ci === columns.length - 1 ? ri + 1 : ri, ci === columns.length - 1 ? 0 : ci + 1);
    }
    // type-to-edit: printable char starts an edit with that char
    if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      setEditing({row: row.id, col: col.key});
      setDraft(e.key);
    }
  };

  return (
    <div ref={gridRef} role="grid" aria-label="Editable grid" className={cn('overflow-x-auto rounded-lg border border-border', className)}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr role="row" className="border-b border-border bg-subtle">
            <th scope="col" className="w-10 border-r border-border-soft px-2 py-1.5 text-center text-xs font-medium text-fg-subtle">#</th>
            {columns.map((col) => (
              <th key={col.key} scope="col" className="border-r border-border-soft px-2.5 py-1.5 text-left text-xs font-medium text-fg-muted last:border-r-0">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={row.id} role="row" className="border-b border-border-soft last:border-b-0">
              <th scope="row" className="border-r border-border-soft bg-subtle px-2 py-1 text-center text-xs tabular-nums text-fg-subtle">
                {ri + 1}
              </th>
              {columns.map((col, ci) => {
                const isEditing = editing?.row === row.id && editing?.col === col.key;
                const isFocus = focus.r === ri && focus.c === ci;
                const value = row.cells[col.key] ?? '';
                return (
                  <td
                    key={col.key}
                    role="gridcell"
                    data-cell={`${ri}-${ci}`}
                    tabIndex={isFocus ? 0 : -1}
                    onKeyDown={(e) => onCellKeyDown(e, ri, ci, row, col)}
                    onClick={() => {
                      setFocus({r: ri, c: ci});
                      if (!isEditing) startEdit(row, col);
                    }}
                    className={cn(
                      'relative h-8 min-w-24 cursor-cell border-r border-border-soft px-2.5 py-1 text-fg last:border-r-0',
                      isFocus && 'outline-2 -outline-offset-2 outline-accent',
                      isEditing && 'p-0',
                    )}>
                    {isEditing ? (
                      <>
                        <input
                          autoFocus
                          type={col.type === 'number' ? 'number' : 'text'}
                          list={col.type === 'choice' ? `dl-${col.key}` : undefined}
                          value={draft}
                          onChange={(e) => setDraft(e.target.value)}
                          onBlur={commitEdit}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              commitEdit();
                              // the input unmounts on commit and DOM focus would
                              // orphan to <body> — hand it back to the cell so
                              // arrow/tab traversal keeps working after the edit
                              requestAnimationFrame(() => cellRef(ri, ci)?.focus());
                            }
                            if (e.key === 'Escape') {
                              e.preventDefault();
                              setEditing(null);
                              requestAnimationFrame(() => cellRef(ri, ci)?.focus());
                            }
                            if (e.key === 'Tab') {
                              e.preventDefault();
                              commitEdit();
                              moveFocus(ci === columns.length - 1 ? ri + 1 : ri, ci === columns.length - 1 ? 0 : ci + 1);
                            }
                            e.stopPropagation();
                          }}
                          // Invisible chrome pinned to the cell box: the cell's own
                          // accent outline is the single editing indicator, so no
                          // ring/border/background here — and absolute inset-0 instead
                          // of h-full, because percentage heights inside table cells
                          // resolve unreliably and let the input overflow the row.
                          className="absolute inset-0 w-full bg-transparent px-2.5 text-sm text-fg outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden"
                        />
                        {col.type === 'choice' && col.options && (
                          <datalist id={`dl-${col.key}`}>
                            {col.options.map((o) => (
                              <option key={o} value={o} />
                            ))}
                          </datalist>
                        )}
                      </>
                    ) : (
                      <span className={cn('block truncate', value === '' && 'text-fg-subtle')}>{value || ' '}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
