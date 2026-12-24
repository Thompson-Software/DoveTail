import type {HTMLAttributes, ReactNode} from 'react';
import {cn} from './cn';
import type {BadgeTone} from './badge';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Exclude<BadgeTone, 'neutral'>;
  title?: string;
  /** Leading icon; defaults to a tone-colored dot when omitted. */
  icon?: ReactNode;
}

const tones: Record<NonNullable<AlertProps['tone']>, string> = {
  accent: 'bg-accent-soft text-accent-text',
  success: 'bg-success-soft text-success-text',
  warning: 'bg-warning-soft text-warning-text',
  danger: 'bg-danger-soft text-danger-text',
  info: 'bg-info-soft text-info-text',
};

export function Alert({
  tone = 'info',
  title,
  icon,
  className,
  children,
  ...rest
}: AlertProps) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn('flex items-start gap-3 rounded-md p-4 text-sm', tones[tone], className)}
      {...rest}>
      <span className="mt-0.5 shrink-0" aria-hidden="true">
        {icon ?? <span className="block size-2 rounded-full bg-current" />}
      </span>
      <div className="flex flex-col gap-1">
        {title && <p className="font-medium">{title}</p>}
        <div className="text-fg">{children}</div>
      </div>
    </div>
  );
}
