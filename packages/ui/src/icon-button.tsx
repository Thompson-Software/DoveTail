import type {ButtonHTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';
import {Tooltip} from './tooltip';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required — the accessible name (and tooltip text if tooltip not given). */
  'aria-label': string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  /** Wraps the button in a Tooltip with this content — defaults to the aria-label. Pass null to opt out. */
  tooltip?: ReactNode | null;
  ref?: Ref<HTMLButtonElement>;
}

const variants = {
  primary: cn(
    'border-transparent bg-accent-strong text-accent-strong-fg',
    'hover:bg-[color-mix(in_srgb,var(--dt-accent),black_12%)]',
    'active:bg-[color-mix(in_srgb,var(--dt-accent),black_22%)]',
  ),
  secondary: 'border-border bg-surface text-fg hover:bg-subtle active:bg-muted',
  ghost: 'border-transparent bg-transparent text-fg-muted hover:bg-subtle hover:text-fg active:bg-muted',
  danger: cn(
    'border-transparent bg-danger-strong text-danger-strong-fg',
    'hover:bg-[color-mix(in_srgb,var(--dt-danger),black_12%)]',
  ),
};

const sizes = {sm: 'size-8', md: 'size-10', lg: 'size-12'};

/** Square icon-only button — requires an accessible label, shows it as a
 *  tooltip by default. */
export function IconButton({
  variant = 'ghost',
  size = 'md',
  tooltip,
  className,
  children,
  ref,
  'aria-label': ariaLabel,
  ...rest
}: IconButtonProps) {
  const btn = (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex cursor-pointer select-none items-center justify-center rounded-md border transition motion-reduce:transition-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        'disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}>
      {children}
    </button>
  );
  const content = tooltip === null ? null : (tooltip ?? ariaLabel);
  return content ? <Tooltip content={content}>{btn}</Tooltip> : btn;
}
