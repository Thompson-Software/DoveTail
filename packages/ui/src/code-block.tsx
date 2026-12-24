import type {HTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';
import {CopyButton} from './copy-button';

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLPreElement>, 'title'> {
  /** Raw code for the copy button — pass the same string you render. */
  code?: string;
  /** Language tag shown top-right. */
  language?: string;
  /** Filename/title in a header bar. */
  title?: ReactNode;
  /** Hide line numbers. */
  hideLineNumbers?: boolean;
  ref?: Ref<HTMLPreElement>;
}

/** Static code display — header bar, copy button, optional line numbers.
 *  Highlighting is the app's job (or none — plain is fine). */
export function CodeBlock({code, language, title, hideLineNumbers = false, className, children, ref, ...rest}: CodeBlockProps) {
  const text = code ?? (typeof children === 'string' ? children : '');
  const lines = text ? text.replace(/\n$/, '').split('\n') : [];

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-subtle', className)}>
      {(title || language || code) && (
        <div className="flex items-center justify-between border-b border-border-soft bg-surface px-3 py-1.5">
          <span className="flex items-center gap-2 text-xs font-medium text-fg-muted">
            {title}
            {language && <span className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs uppercase text-fg-subtle">{language}</span>}
          </span>
          {code && <CopyButton value={code} size="sm" aria-label="Copy code" className="h-7 w-7" />}
        </div>
      )}
      <pre
        ref={ref}
        className="overflow-x-auto p-3 font-mono text-sm leading-relaxed text-fg"
        {...rest}>
        {hideLineNumbers || !lines.length ? (
          children
        ) : (
          <code className="grid" style={{gridTemplateColumns: 'auto 1fr', columnGap: '1rem'}}>
            {lines.map((line, i) => (
              <span key={i} className="contents">
                <span aria-hidden="true" className="select-none text-right text-fg-subtle/60">{i + 1}</span>
                <span>{line || ' '}</span>
              </span>
            ))}
          </code>
        )}
      </pre>
    </div>
  );
}
