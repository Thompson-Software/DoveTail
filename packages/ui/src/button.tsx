import type {ButtonHTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight/emphasis. `md`-sized controls are the default. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  /** Shows a spinner, blocks interaction, sets aria-busy. */
  loading?: boolean;
  fullWidth?: boolean;
  /** Leading/trailing icon slot. */
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  ref?: Ref<HTMLButtonElement>;
}

const base = cn(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border font-medium',
  'transition motion-reduce:transition-none select-none cursor-pointer',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
  'disabled:cursor-not-allowed disabled:opacity-60',
);

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: cn(
    'border-transparent bg-accent text-accent-fg',
    'hover:bg-[color-mix(in_srgb,var(--dt-accent),black_12%)]',
    'active:bg-[color-mix(in_srgb,var(--dt-accent),black_22%)]',
  ),
  secondary: cn(
    'border-border bg-surface text-fg',
    'hover:bg-subtle active:bg-muted',
  ),
  ghost: cn(
    'border-transparent bg-transparent text-fg',
    'hover:bg-subtle active:bg-muted',
  ),
  danger: cn(
    'border-transparent bg-danger text-inverse-fg',
    'hover:bg-[color-mix(in_srgb,var(--dt-danger),black_12%)]',
    'active:bg-[color-mix(in_srgb,var(--dt-danger),black_22%)]',
  ),
};

const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-md',
  lg: 'h-12 px-6 text-lg',
};

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  icon,
  iconPosition = 'start',
  className,
  disabled,
  children,
  ref,
  ...rest
}: ButtonProps) {
  const iconNode = loading ? <Spinner /> : icon;
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        base,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}>
      {iconPosition === 'start' && iconNode}
      {children}
      {iconPosition === 'end' && iconNode}
    </button>
  );
}
