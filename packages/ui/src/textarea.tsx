import {useId, type Ref, type TextareaHTMLAttributes} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus} from './input-styles';

// `size` is omitted for the same reason as Input: native attributes win.
export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string;
  helper?: string;
  error?: string;
  rows?: number;
  fullWidth?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
}

export function Textarea({
  label,
  helper,
  error,
  rows = 4,
  fullWidth = false,
  className,
  id,
  disabled,
  ref,
  ...rest
}: TextareaProps) {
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
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          inputBase,
          inputFocus,
          'w-full resize-y px-4 py-2.5 text-md',
          error && 'border-danger',
        )}
        {...rest}
      />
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
