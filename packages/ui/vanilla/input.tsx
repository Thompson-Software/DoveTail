import './input.css';
import {useId, type InputHTMLAttributes, type ReactNode, type Ref} from 'react';
import {cn} from './cn';

// `size` is omitted from the native attributes: the HTML `size` (character
// width, number) collides with our 'sm' | 'md' | 'lg' control sizing.
export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  /** Helper text shown under the field. */
  helper?: string;
  /** Error message — marks the field invalid and wires aria-describedby. */
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  /** Leading icon inside the field. */
  icon?: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

const sizes: Record<NonNullable<InputProps['size']>, string> = {
  sm: 'dt-input--sm',
  md: 'dt-input--md',
  lg: 'dt-input--lg',
};

export function Input({
  label,
  helper,
  error,
  size = 'md',
  fullWidth = false,
  icon,
  className,
  id,
  disabled,
  ref,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = [helper && !error ? `${inputId}-helper` : null, error ? `${inputId}-error` : null]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className={cn('dt-input-wrapper', fullWidth && 'dt-input-wrapper--full', className)}>
      {label && (
        <label htmlFor={inputId} className="dt-input-label">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="dt-input-icon">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'dt-input',
            sizes[size],
            icon && 'dt-input--with-icon',
            error && 'dt-input--error',
          )}
          {...rest}
        />
      </div>
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="dt-input-error">
          {error}
        </p>
      ) : (
        helper && (
          <p id={`${inputId}-helper`} className="dt-input-helper">
            {helper}
          </p>
        )
      )}
    </div>
  );
}
