import {useId, type ReactNode, type Ref, type SelectHTMLAttributes} from 'react';
import {cn} from './cn';

// `size` omitted — same native-attribute collision as Input.
export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  helper?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  /** Leading icon inside the field. */
  icon?: ReactNode;
  ref?: Ref<HTMLSelectElement>;
}

const sizes: Record<NonNullable<SelectProps['size']>, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-md',
  lg: 'h-12 px-5 text-lg',
};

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
      className="size-4">
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

export function Select({
  label,
  helper,
  error,
  size = 'md',
  fullWidth = false,
  icon,
  className,
  id,
  disabled,
  children,
  ref,
  ...rest
}: SelectProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = [helper && !error ? `${inputId}-helper` : null, error ? `${inputId}-error` : null]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-2', fullWidth && 'w-full', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-fg">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-fg-subtle">
            {icon}
          </span>
        )}
        <select
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'w-full appearance-none rounded-md border bg-surface text-fg',
            'pr-9 transition motion-reduce:transition-none cursor-pointer',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
            'disabled:cursor-not-allowed disabled:opacity-60',
            sizes[size],
            icon ? 'pl-9' : 'pl-4',
            error ? 'border-danger' : 'border-border',
          )}
          {...rest}>
          {children}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-fg-subtle">
          <Chevron />
        </span>
      </div>
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="text-sm text-danger-text">
          {error}
        </p>
      ) : (
        helper && (
          <p id={`${inputId}-helper`} className="text-sm text-fg-muted">
            {helper}
          </p>
        )
      )}
    </div>
  );
}
