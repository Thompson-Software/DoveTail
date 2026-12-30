import type {ReactNode} from 'react';
import {cn} from './cn';

export interface ChatMessageProps {
  /** Who spoke. User messages sit right in a bubble; assistant messages
   *  flow full-width; system messages are quiet centered lines. */
  role: 'user' | 'assistant' | 'system';
  /** Leading mark for assistant messages — a product glyph or Avatar. */
  avatar?: ReactNode;
  /** Partial content is still arriving — shows a caret after the text. */
  streaming?: boolean;
  /** The message failed — error chrome, put retry in the actions slot. */
  error?: boolean;
  /** Actions row under assistant messages — copy, retry, feedback. */
  actions?: ReactNode;
  /** Small trailing metadata — timestamp, model name. */
  meta?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** One message in a conversation. The atom of chat UIs: role-aware layout,
 *  streaming caret, error state, actions slot. Content is a free slot —
 *  render markdown, text, or custom blocks into it. */
export function ChatMessage({role, avatar, streaming = false, error = false, actions, meta, className, children}: ChatMessageProps) {
  if (role === 'system') {
    return (
      <div className={cn('flex justify-center py-1', className)}>
        <p className="text-xs text-fg-subtle">{children}</p>
      </div>
    );
  }

  if (role === 'user') {
    return (
      <div className={cn('flex justify-end', className)}>
        <div
          className={cn(
            'max-w-[75%] rounded-xl rounded-br-sm bg-accent-soft-solid px-3.5 py-2.5 text-md text-fg',
            error && 'bg-danger-soft-solid',
          )}>
          <div className="whitespace-pre-wrap break-words">{children}</div>
          {meta && <div className="mt-1 flex justify-end text-xs text-fg-subtle">{meta}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex gap-3', className)}>
      {avatar && <div className="mt-0.5 shrink-0">{avatar}</div>}
      <div className="min-w-0 flex-1">
        <div className={cn('text-md text-fg', error && 'text-danger-text')}>
          <div className="whitespace-pre-wrap break-words">
            {children}
            {streaming && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-[3px] translate-y-0.5 rounded-xs bg-accent motion-safe:animate-pulse"
              />
            )}
          </div>
        </div>
        {(actions || meta) && !streaming && (
          <div className="mt-1.5 flex items-center gap-2">
            {actions}
            {meta && <span className="text-xs text-fg-subtle">{meta}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
