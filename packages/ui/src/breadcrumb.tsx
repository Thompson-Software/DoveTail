import type {ReactNode} from 'react';
import {cn} from './cn';

export interface Crumb {
  label: ReactNode;
  href?: string;
}

export interface BreadcrumbProps {
  items: Crumb[];
  className?: string;
}

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5 text-fg-subtle">
      <path d="m6 4 4 4-4 4" />
    </svg>
  );
}

export function Breadcrumb({items, className}: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-sm">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {i > 0 && <Chevron />}
              {last || !item.href ? (
                <span
                  aria-current={last ? 'page' : undefined}
                  className={cn('text-fg', last ? 'font-medium' : 'text-fg-muted')}>
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  className="inline-flex min-h-6 items-center rounded-sm text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
