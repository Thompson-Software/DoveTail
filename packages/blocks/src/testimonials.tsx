import type {ReactNode} from 'react';
import {Avatar, Card, cn} from '@dovetail/ui';

export interface Testimonial {
  quote: ReactNode;
  name: string;
  role?: ReactNode;
  /** Avatar image; falls back to initials. */
  avatarSrc?: string;
}

export interface TestimonialsProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  items: Testimonial[];
  columns?: 1 | 2 | 3;
  /** Anchor target for nav links. */
  id?: string;
  className?: string;
}

const colClass = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
} as const;

function QuoteMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-6 text-accent">
      <path d="M10 7H6a3 3 0 00-3 3v7h7v-7H7c0-1.7 1.3-3 3-3V7zm11 0h-4a3 3 0 00-3 3v7h7v-7h-3c0-1.7 1.3-3 3-3V7z" />
    </svg>
  );
}

/** Testimonial cards — quote, avatar, name and role. */
export function Testimonials({
  title,
  subtitle,
  items,
  columns = 3,
  id,
  className,
}: TestimonialsProps) {
  return (
    <section id={id} className={cn('px-4 py-16', className)}>
      <div className="mx-auto max-w-5xl">
        {(title || subtitle) && (
          <div className="mb-10 flex max-w-2xl flex-col gap-3">
            {title && (
              <h2 className="text-balance text-3xl font-bold tracking-tight text-fg">
                {title}
              </h2>
            )}
            {subtitle && <p className="text-pretty text-lg text-fg-muted">{subtitle}</p>}
          </div>
        )}
        <div className={cn('grid grid-cols-1 gap-6', colClass[columns])}>
          {items.map((item, i) => (
            <Card key={i} className="flex flex-col gap-4 p-6">
              <QuoteMark />
              <blockquote className="text-pretty text-md text-fg">{item.quote}</blockquote>
              <footer className="mt-auto flex items-center gap-3 border-t border-border-soft pt-4">
                <Avatar name={item.name} src={item.avatarSrc} size="sm" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-fg">{item.name}</span>
                  {item.role && <span className="text-sm text-fg-muted">{item.role}</span>}
                </div>
              </footer>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
