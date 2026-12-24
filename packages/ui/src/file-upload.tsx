import {useRef, useState} from 'react';
import type {DragEvent, ReactNode} from 'react';
import {cn} from './cn';

export interface FileUploadProps {
  /** MIME/glob filter, e.g. "image/*" or ".png,.jpg". */
  accept?: string;
  multiple?: boolean;
  onFiles?: (files: File[]) => void;
  /** Center content — defaults to icon + instructions. */
  children?: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
  className?: string;
}

/** Drop zone — drag files over or click to browse. Files are handed to
 *  onFiles; upload itself is the app's job. */
export function FileUpload({accept, multiple = false, onFiles, children, hint, disabled, className}: FileUploadProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    const files = Array.from(e.dataTransfer?.files ?? []);
    if (files.length) onFiles?.(multiple ? files : files.slice(0, 1));
  };

  return (
    <div
      role="button"
      tabIndex={disabled ? undefined : 0}
      aria-disabled={disabled || undefined}
      onClick={() => !disabled && inputRef.current?.click()}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); inputRef.current?.click(); }
      }}
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={cn(
        'flex min-h-32 w-full max-w-md cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-surface p-6 text-center transition-colors motion-reduce:transition-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        dragging && 'border-accent bg-accent-soft',
        disabled && 'cursor-not-allowed opacity-60',
        className,
      )}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        aria-hidden="true"
        tabIndex={-1}
        className="hidden"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          if (files.length) onFiles?.(files);
          e.target.value = '';
        }}
      />
      {children ?? (
        <>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-fg-subtle">
            <path d="M12 16V4m0 0L7 9m5-5l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 17v1.5A2.5 2.5 0 006.5 21h11a2.5 2.5 0 002.5-2.5V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="text-sm font-medium text-fg">
            Drop {multiple ? 'files' : 'a file'} here, or <span className="text-accent-text underline underline-offset-2">browse</span>
          </span>
          {hint && <span className="text-xs text-fg-subtle">{hint}</span>}
        </>
      )}
    </div>
  );
}
