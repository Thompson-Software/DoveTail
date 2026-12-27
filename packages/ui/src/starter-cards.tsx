import type {ReactNode} from 'react';
import {cn} from './cn';

export interface StarterPrompt {
  /** Bold first line of the card. */
  title: string;
  /** The prompt submitted on pick — also shown as the muted second line.
   *  Falls back to the title. */
  prompt?: string;
  icon?: ReactNode;
}

export interface StarterCardsProps {
  prompts: StarterPrompt[];
  /** Card picked — the prompt text, ready to fill or send the composer. */
  onSelect?: (prompt: string) => void;
  disabled?: boolean;
  className?: string;
}

/** Example-prompt grid for the empty conversation — replaces the blank
 *  screen with things worth asking. */
export function StarterCards({prompts, onSelect, disabled = false, className}: StarterCardsProps) {
  if (!prompts.length) return null;
  return (
    <div role="group" aria-label="Example prompts" className={cn('grid gap-2.5 sm:grid-cols-2', className)}>
      {prompts.map((p) => (
        <button
          key={p.title}
          type="button"
          disabled={disabled}
          onClick={() => onSelect?.(p.prompt ?? p.title)}
          className={cn(
            'flex cursor-pointer flex-col gap-1 rounded-lg border border-border bg-surface px-3.5 py-3 text-left',
            'transition hover:bg-subtle active:bg-muted motion-reduce:transition-none',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
            'disabled:cursor-not-allowed disabled:opacity-60',
          )}>
          {p.icon && <span className="mb-0.5 text-fg-subtle">{p.icon}</span>}
          <span className="text-sm font-medium text-fg">{p.title}</span>
          {p.prompt && p.prompt !== p.title && <span className="line-clamp-2 text-sm text-fg-subtle">{p.prompt}</span>}
        </button>
      ))}
    </div>
  );
}
