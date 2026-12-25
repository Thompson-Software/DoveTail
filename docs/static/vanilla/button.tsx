import './button.css';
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

const base = cn('dt-button');

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: cn('dt-button--primary'),
  secondary: cn('dt-button--secondary'),
  ghost: cn('dt-button--ghost'),
  danger: cn('dt-button--danger'),
};

const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'dt-button--sm',
  md: 'dt-button--md',
  lg: 'dt-button--lg',
};

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="dt-button-spinner"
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
    fullWidth && 'dt-button--full',
    href && disabled && 'dt-button--disabled-link',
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
