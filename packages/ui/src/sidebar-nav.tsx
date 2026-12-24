import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';

export interface SidebarNavItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  badge?: ReactNode;
  href?: string;
  children?: SidebarNavItem[];
  onClick?: () => void;
}

export interface SidebarNavSection {
  id: string;
  label?: ReactNode;
  items: SidebarNavItem[];
}

export interface SidebarNavProps {
  sections: SidebarNavSection[];
  /** Active item id. */
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  'aria-label'?: string;
  className?: string;
}

/** App sidebar — grouped links with icons/badges, collapsible sub-items. */
export function SidebarNav({sections, value, defaultValue, onChange, 'aria-label': ariaLabel = 'Sidebar', className}: SidebarNavProps) {
  const [internal, setInternal] = useState(defaultValue ?? sections[0]?.items[0]?.id);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const current = value ?? internal;

  const renderItem = (item: SidebarNavItem, depth = 0) => {
    const active = item.id === current;
    const hasChildren = !!item.children?.length;
    const open = openGroups[item.id] ?? item.children?.some((c) => c.id === current) ?? false;

    const content = (
      <>
        {item.icon && <span aria-hidden="true" className="shrink-0 text-fg-subtle">{item.icon}</span>}
        <span className="flex-1 truncate">{item.label}</span>
        {item.badge && <Badge size="sm" tone={active ? 'accent' : 'neutral'}>{item.badge}</Badge>}
        {hasChildren && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"
            className={cn('shrink-0 text-fg-subtle transition-transform motion-reduce:transition-none', open && 'rotate-90')}>
            <path d="M3.5 1.5l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </>
    );

    const itemClass = cn(
      'flex min-h-9 w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors motion-reduce:transition-none',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
      depth > 0 && 'pl-8',
      active ? 'bg-accent-soft font-medium text-accent-text' : 'text-fg-muted hover:bg-subtle hover:text-fg',
    );

    return (
      <li key={item.id}>
        {hasChildren ? (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpenGroups((g) => ({...g, [item.id]: !open}))}
            className={itemClass}>
            {content}
          </button>
        ) : item.href ? (
          <a
            href={item.href}
            aria-current={active ? 'page' : undefined}
            onClick={() => { setInternal(item.id); onChange?.(item.id); item.onClick?.(); }}
            className={itemClass}>
            {content}
          </a>
        ) : (
          <button
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => { setInternal(item.id); onChange?.(item.id); item.onClick?.(); }}
            className={itemClass}>
            {content}
          </button>
        )}
        {hasChildren && open && (
          <ul className="mt-0.5 flex list-none flex-col gap-0.5 p-0">
            {item.children!.map((child) => renderItem(child, depth + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <nav aria-label={ariaLabel} className={cn('flex w-56 flex-col gap-4', className)}>
      {sections.map((section) => (
        <div key={section.id} className="flex flex-col gap-0.5">
          {section.label && (
            <div className="px-2.5 pb-1.5 text-xs font-semibold uppercase tracking-wide text-fg-subtle">{section.label}</div>
          )}
          <ul className="flex list-none flex-col gap-0.5 p-0">
            {section.items.map((item) => renderItem(item))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
