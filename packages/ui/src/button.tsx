import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  Ref,
} from 'react';
import {cn} from './cn';

interface ButtonOwnProps {
  /** Visual weight/emphasis. `md`-sized controls are the default. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  /** Shows a spinner, blocks interaction, sets aria-busy. */
  loading?: boolean;
  fullWidth?: boolean;
  /** Leading/trailing icon slot. */
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  /** Render as an anchor instead of a button — for navigational CTAs. */
  href?: string;
  ref?: Ref<HTMLButtonElement & HTMLAnchorElement>;
}

// `type` collides: buttons take 'submit'|'button'|…, anchors take a MIME hint.
export type ButtonProps = ButtonOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'type'> & {
    type?: 'button' | 'submit' | 'reset';
  };

const base = cn(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border font-medium',
  'transition motion-reduce:transition-none select-none cursor-pointer',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
  'disabled:cursor-not-allowed disabled:opacity-60',
);

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: cn(
    'border-transparent bg-accent-strong text-accent-strong-fg',
    'hover:bg-[color-mix(in_srgb,var(--dt-accent-strong),black_12%)]',
    'active:bg-[color-mix(in_srgb,var(--dt-accent-strong),black_22%)]',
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
    'border-transparent bg-danger-strong text-danger-strong-fg',
    'hover:bg-[color-mix(in_srgb,var(--dt-danger-strong),black_12%)]',
    'active:bg-[color-mix(in_srgb,var(--dt-danger-strong),black_22%)]',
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
  href,
  className,
  disabled,
  children,
  ref,
  type = 'button',
  ...rest
}: ButtonProps) {
  const iconNode = loading ? <Spinner /> : icon;
  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    href && disabled && 'pointer-events-none',
    className,
  );
  const content = (
    <>
      {iconPosition === 'start' && iconNode}
      {children}
      {iconPosition === 'end' && iconNode}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as Ref<HTMLAnchorElement>}
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        aria-busy={loading || undefined}
        className={classes}
        {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
      {...rest}>
      {content}
    </button>
  );
}
