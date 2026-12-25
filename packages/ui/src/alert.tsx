import type {HTMLAttributes, ReactNode} from 'react';
import {cn} from './cn';
import type {BadgeTone} from './badge';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Exclude<BadgeTone, 'neutral'>;
  title?: string;
  /** Leading icon; defaults to a tone icon when omitted. */
  icon?: ReactNode;
}

const tones: Record<NonNullable<AlertProps['tone']>, string> = {
  accent: 'bg-accent-soft text-accent-text',
  success: 'bg-success-soft text-success-text',
  warning: 'bg-warning-soft text-warning-text',
  danger: 'bg-danger-soft text-danger-text',
  info: 'bg-info-soft text-info-text',
};

function ToneIcon({tone}: {tone: NonNullable<AlertProps['tone']>}) {
  const common = {
    'aria-hidden': true,
    viewBox: '0 0 20 20',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'size-5 shrink-0',
  };
  switch (tone) {
    case 'success':
      return (
        <svg {...common}>
          <path d="M10 18a8 8 0 100-16 8 8 0 000 16z" />
          <path d="m6.5 10 2.5 2.5 4.5-5" />
        </svg>
      );
    case 'warning':
      return (
        <svg {...common}>
          <path d="M10 3.5 18 16.5H2L10 3.5z" />
          <path d="M10 8.5v3.5" />
          <path d="M10 14.5h.01" />
        </svg>
      );
    case 'danger':
      return (
        <svg {...common}>
          <path d="M10 18a8 8 0 100-16 8 8 0 000 16z" />
          <path d="m7.5 7.5 5 5" />
          <path d="m12.5 7.5-5 5" />
        </svg>
      );
    case 'accent':
      return (
        <svg {...common}>
          <path d="M10 2.5 11.8 8l5.7.4-4.4 3.6 1.4 5.5L10 14l-4.5 3.5 1.4-5.5-4.4-3.6L8.2 8 10 2.5z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M10 18a8 8 0 100-16 8 8 0 000 16z" />
          <path d="M10 9v5" />
          <path d="M10 6.5h.01" />
        </svg>
      );
  }
}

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
      <span className="flex h-5 shrink-0 items-center" aria-hidden="true">
        {icon ?? <ToneIcon tone={tone} />}
      </span>
      <div className="flex flex-col gap-1">
        {title && <p className="font-medium">{title}</p>}
        <div className="text-fg">{children}</div>
      </div>
    </div>
  );
}
