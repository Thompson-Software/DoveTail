import {useId, type ReactNode, type Ref, type SelectHTMLAttributes} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus, inputSizes} from './input-styles';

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
            inputBase,
            inputFocus,
            'w-full appearance-none cursor-pointer',
            inputSizes[size],
            // Directional padding must follow the size shorthand — tailwind-merge
            // drops whichever comes first, so pr-9 before px-* never reaches the DOM.
            'pr-9',
            icon ? 'pl-9' : 'pl-4',
            error && 'border-danger',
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
