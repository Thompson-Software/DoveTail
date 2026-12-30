import type {ReactNode} from 'react';
import {cn} from './cn';

export interface ErrorSummaryItem {
  /** Field id the error belongs to — the link focuses that element. */
  fieldId: string;
  /** What went wrong — shown as the link text. */
  message: ReactNode;
  /** Field label — shown small before the message. */
  label?: ReactNode;
}

export interface ErrorSummaryProps {
  errors: ErrorSummaryItem[];
  /** Heading — defaults to "There are N problems with this form". */
  title?: ReactNode;
  className?: string;
}

function focusField(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({block: 'center', behavior: 'smooth'});
  el.focus({preventScroll: true});
}

/** Form-level error list — each entry focus-links to its field, so a failed
 *  submit never strands the reader at the top of a long form. */
export function ErrorSummary({errors, title, className}: ErrorSummaryProps) {
  if (errors.length === 0) return null;
  return (
    <div
      role="alert"
      aria-live="assertive"
      tabIndex={-1}
      className={cn('rounded-lg border border-danger/40 bg-danger-soft/50 px-4 py-3', className)}>
      <div className="flex items-center gap-2 text-sm font-semibold text-danger-text">
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-4 shrink-0">
          <path d="M8 2 14.5 14h-13L8 2Z" strokeLinejoin="round" />
          <path d="M8 6.5v3.5" />
          <circle cx="8" cy="11.8" r="0.75" fill="currentColor" stroke="none" />
        </svg>
        {title ?? `There ${errors.length === 1 ? 'is 1 problem' : `are ${errors.length} problems`} with this form`}
      </div>
      <ul className="mt-2 flex flex-col gap-1">
        {errors.map((err, i) => (
          <li key={i}>
            <a
              href={`#${err.fieldId}`}
              onClick={(e) => {
                e.preventDefault();
                focusField(err.fieldId);
              }}
              className="group inline-flex items-baseline gap-1.5 text-sm text-danger-text underline decoration-danger/40 underline-offset-2 transition-colors hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {err.label && <span className="font-medium">{err.label}:</span>}
              {err.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
