import type {HTMLAttributes, ReactNode} from 'react';
import {cn} from './cn';

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {}

/** Container for AccordionItem — just spacing; each item owns its state via <details>. */
export function Accordion({className, children, ...rest}: AccordionProps) {
  return (
    <div className={cn('flex flex-col divide-y divide-border-soft rounded-lg border border-border', className)} {...rest}>
      {children}
    </div>
  );
}

// `title` is omitted — the native tooltip attribute is a string; ours takes ReactNode.
export interface AccordionItemProps
  extends Omit<HTMLAttributes<HTMLDetailsElement>, 'title'> {
  title: ReactNode;
  /** Small supporting line under the title. */
  description?: ReactNode;
  defaultOpen?: boolean;
  /** Trailing slot in the header (badge, icon…). */
  trailing?: ReactNode;
}

export function AccordionItem({
  title,
  description,
  defaultOpen = false,
  trailing,
  className,
  children,
  ...rest
}: AccordionItemProps) {
  return (
    <details className={cn('group', className)} open={defaultOpen || undefined} {...rest}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-md font-medium text-fg transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
        <span className="flex flex-col gap-0.5">
          {title}
          {description && <span className="text-sm font-normal text-fg-muted">{description}</span>}
        </span>
        <span className="flex items-center gap-2">
          {trailing}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 shrink-0 text-fg-subtle transition-transform group-open:rotate-180 motion-reduce:transition-none">
            <path d="m4 6 4 4 4-4" />
          </svg>
        </span>
      </summary>
      <div className="px-4 pb-4 text-md text-fg-muted">{children}</div>
    </details>
  );
}
