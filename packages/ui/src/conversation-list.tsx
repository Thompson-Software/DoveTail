import {useState} from 'react';
import type {KeyboardEvent} from 'react';
import {cn} from './cn';

export interface ConversationItem {
  id: string;
  title: string;
  /** Group bucket — "Today", "Yesterday", "Older". Items with the same
   *  label cluster under it in first-seen order; ungrouped items render flat. */
  group?: string;
}

export interface ConversationListProps {
  items: ConversationItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Commit an inline rename. */
  onRename?: (id: string, title: string) => void;
  onDelete?: (id: string) => void;
  className?: string;
}

/** Chat history for a sidebar — grouped, scrollable, with hover actions for
 *  inline rename and delete. */
export function ConversationList({items, activeId, onSelect, onRename, onDelete, className}: ConversationListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  // Cluster by label in first-seen order — a Map preserves insertion order,
  // and every item sharing a label lands in one section wherever it appeared.
  const byLabel = new Map<string | undefined, ConversationItem[]>();
  for (const item of items) {
    const list = byLabel.get(item.group) ?? [];
    list.push(item);
    byLabel.set(item.group, list);
  }
  const groups = Array.from(byLabel, ([label, groupItems]) => ({label, items: groupItems}));

  const commitRename = (id: string) => {
    const title = draft.trim();
    if (title) onRename?.(id, title);
    setEditingId(null);
  };

  const onEditKey = (e: KeyboardEvent<HTMLInputElement>, id: string) => {
    if (e.key === 'Enter') commitRename(id);
    if (e.key === 'Escape') setEditingId(null);
  };

  return (
    <nav aria-label="Conversations" className={cn('flex w-full flex-col gap-4', className)}>
      {groups.map((group, gi) => (
        <div key={group.label ?? `ungrouped-${gi}`} className="flex flex-col gap-0.5">
          {group.label && <div className="px-2 pb-1 text-xs font-medium text-fg-subtle">{group.label}</div>}
          {group.items.map((item) => {
            const active = item.id === activeId;
            const editing = editingId === item.id;
            return (
              <div
                key={item.id}
                className={cn(
                  'group relative flex items-center rounded-md',
                  active ? 'bg-subtle' : 'hover:bg-subtle/60',
                )}>
                {editing ? (
                  <input
                    autoFocus
                    value={draft}
                    aria-label="Rename conversation"
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => onEditKey(e, item.id)}
                    onBlur={() => commitRename(item.id)}
                    className="m-1 w-full rounded-sm border border-border bg-surface px-2 py-1 text-sm text-fg outline-none focus:ring-2 focus:ring-accent"
                  />
                ) : (
                  <button
                    type="button"
                    aria-current={active || undefined}
                    onClick={() => onSelect?.(item.id)}
                    className={cn(
                      'min-w-0 flex-1 cursor-pointer truncate rounded-md px-2 py-1.5 text-left text-sm',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                      active ? 'font-medium text-fg' : 'text-fg-muted',
                    )}>
                    {item.title}
                  </button>
                )}
                {!editing && (onRename || onDelete) && (
                  <div className="flex shrink-0 items-center gap-0.5 pr-1 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none">
                    {onRename && (
                      <button
                        type="button"
                        aria-label={`Rename ${item.title}`}
                        onClick={() => {
                          setEditingId(item.id);
                          setDraft(item.title);
                        }}
                        className="flex min-h-6 min-w-6 cursor-pointer items-center justify-center rounded-sm text-fg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M8.5 1.8l1.7 1.7L4 9.7l-2.2.5.5-2.2 6.2-6.2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                        </svg>
                      </button>
                    )}
                    {onDelete && (
                      <button
                        type="button"
                        aria-label={`Delete ${item.title}`}
                        onClick={() => onDelete(item.id)}
                        className="flex min-h-6 min-w-6 cursor-pointer items-center justify-center rounded-sm text-fg-subtle hover:text-danger-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                          <path d="M1.5 3h9M4.5 3V2a1 1 0 011-1h1a1 1 0 011 1v1m2.5 0l-.4 6.5a1 1 0 01-1 .9H4.4a1 1 0 01-1-.9L3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
