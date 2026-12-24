import type {ReactNode} from 'react';
import {cn} from './cn';

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  /** Build the href for a page — renders links when provided. */
  getHref?: (page: number) => string;
  /** Max numbered buttons shown (edge pages always included). */
  siblingCount?: number;
  className?: string;
  'aria-label'?: string;
}

function pageItems(page: number, total: number, siblings: number): (number | '…')[] {
  const range = (from: number, to: number) =>
    Array.from({length: Math.max(0, to - from + 1)}, (_, i) => from + i);
  if (total <= siblings * 2 + 5) return range(1, total);
  const left = Math.max(2, page - siblings);
  const right = Math.min(total - 1, page + siblings);
  const items: (number | '…')[] = [1];
  if (left > 2) items.push('…');
  items.push(...range(left, right));
  if (right < total - 1) items.push('…');
  items.push(total);
  return items;
}

const btn = cn(
  'inline-flex h-9 min-w-9 items-center justify-center rounded-md px-2 text-sm font-medium',
  'transition motion-reduce:transition-none',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
);

export function Pagination({
  page,
  totalPages,
  onPageChange,
  getHref,
  siblingCount = 1,
  className,
  'aria-label': ariaLabel = 'Pagination',
}: PaginationProps) {
  if (totalPages <= 1) return null;
  const items = pageItems(page, totalPages, siblingCount);

  const renderPage = (p: number, current: boolean, content: ReactNode) => {
    const cls = cn(btn, current ? 'bg-accent-strong text-accent-strong-fg' : 'text-fg hover:bg-subtle');
    if (getHref) {
      return (
        <a key={p} href={getHref(p)} aria-current={current ? 'page' : undefined} className={cls}>
          {content}
        </a>
      );
    }
    return (
      <button
        key={p}
        type="button"
        aria-current={current ? 'page' : undefined}
        onClick={() => onPageChange?.(p)}
        className={cls}>
        {content}
      </button>
    );
  };

  const navBtn = (target: number | null, label: string, direction: 'prev' | 'next') => {
    const disabled = target === null;
    const inner = (
      <>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn('size-4', direction === 'prev' && '-scale-x-100')}>
          <path d="m6 4 4 4-4 4" />
        </svg>
        <span className="sr-only">{label}</span>
      </>
    );
    const cls = cn(btn, 'px-3', disabled && 'cursor-not-allowed opacity-50');
    if (getHref && !disabled) {
      return (
        <a key={label} href={getHref(target!)} className={cls}>
          {inner}
        </a>
      );
    }
    return (
      <button
        key={label}
        type="button"
        disabled={disabled}
        onClick={() => target !== null && onPageChange?.(target)}
        className={cls}>
        {inner}
      </button>
    );
  };

  return (
    <nav aria-label={ariaLabel} className={cn('flex items-center gap-1', className)}>
      {navBtn(page > 1 ? page - 1 : null, 'Previous page', 'prev')}
      {items.map((item, i) =>
        item === '…' ? (
          <span key={`e${i}`} aria-hidden="true" className="px-1 text-fg-subtle">
            …
          </span>
        ) : (
          renderPage(item, item === page, item)
        ),
      )}
      {navBtn(page < totalPages ? page + 1 : null, 'Next page', 'next')}
    </nav>
  );
}
