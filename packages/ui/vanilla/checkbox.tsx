import './checkbox.css';
import {useId, type InputHTMLAttributes, type ReactNode, type Ref} from 'react';
import {cn} from './cn';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  /** Helper text under the option. */
  helper?: string;
  /** Error styling + aria-invalid. */
  error?: boolean;
  ref?: Ref<HTMLInputElement>;
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="dt-checkbox-check">
      <path d="m2.5 6.5 2.5 2.5 4.5-5" />
    </svg>
  );
}

export function Checkbox({
  label,
  helper,
  error = false,
  className,
  id,
  disabled,
  ref,
  ...rest
}: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className={cn('dt-checkbox-wrapper', className)}>
      <label
        htmlFor={inputId}
        className={cn(
          'dt-checkbox-row',
          disabled && 'dt-checkbox-row--disabled',
        )}>
        <input
          ref={ref}
          type="checkbox"
          id={inputId}
          disabled={disabled}
          aria-invalid={error || undefined}
          className="dt-checkbox-input"
          {...rest}
        />
        <span
          aria-hidden="true"
          className={cn(
            'dt-checkbox-box',
            error && 'dt-checkbox-box--error',
          )}>
          <CheckIcon />
        </span>
        {label && <span className="dt-checkbox-label">{label}</span>}
      </label>
      {helper && <p className="dt-checkbox-helper">{helper}</p>}
    </div>
  );
}
