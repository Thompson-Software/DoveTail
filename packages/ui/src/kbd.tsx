import type {HTMLAttributes, Ref} from 'react';
import {cn} from './cn';

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  ref?: Ref<HTMLElement>;
}

/** Keyboard key chip — for shortcuts in menus, docs, shortcut dialogs. */
export function Kbd({className, children, ref, ...rest}: KbdProps) {
  return (
    <kbd
      ref={ref}
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded border border-border bg-subtle px-1.5',
        'font-mono text-xs font-medium text-fg-muted shadow-inset',
        className,
      )}
      {...rest}>
      {children}
    </kbd>
  );
}
