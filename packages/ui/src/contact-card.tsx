import type {ReactNode} from 'react';
import {cn} from './cn';
import {Avatar} from './avatar';

export interface ContactCardProps {
  name: string;
  role?: ReactNode;
  avatarSrc?: string;
  email?: string;
  phone?: string;
  /** Quick actions — mail/call IconButtons. */
  actions?: ReactNode;
  href?: string;
  className?: string;
}

/** Person tile — avatar, role, contact details. */
export function ContactCard({name, role, avatarSrc, email, phone, actions, href, className}: ContactCardProps) {
  return (
    <div className={cn('flex w-full max-w-xs items-center gap-3 rounded-xl border border-border bg-surface p-4 shadow-xs', className)}>
      <Avatar name={name} src={avatarSrc} size="lg" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {href ? (
          <a href={href} className="truncate text-sm font-semibold text-fg hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm">
            {name}
          </a>
        ) : (
          <span className="truncate text-sm font-semibold text-fg">{name}</span>
        )}
        {role && <span className="truncate text-xs text-fg-muted">{role}</span>}
        {email && (
          <a href={`mailto:${email}`} className="inline-flex min-h-6 items-center truncate rounded-sm text-xs text-fg-subtle hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            {email}
          </a>
        )}
        {phone && <span className="text-xs text-fg-subtle">{phone}</span>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-1">{actions}</div>}
    </div>
  );
}
