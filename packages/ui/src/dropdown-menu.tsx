import {cloneElement, isValidElement, useEffect, useRef, useState} from 'react';
import type {LiHTMLAttributes, ReactElement, ReactNode, Ref} from 'react';
import {cn} from './cn';

export interface DropdownMenuProps {
  /** Single interactive element — its onClick is composed with the toggle. */
  trigger: ReactElement<{onClick?: (e: unknown) => void}>;
  align?: 'start' | 'end';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: ReactNode;
}

/** Menu anchored to a trigger — outside-click/Escape dismiss, arrow-key
 *  navigation between items. */
export function DropdownMenu({trigger, align = 'start', open, onOpenChange, className, children}: DropdownMenuProps) {
  const [internal, setInternal] = useState(false);
  const shown = open ?? internal;
  const rootRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLSpanElement>(null);

  const setShown = (v: boolean) => {
    setInternal(v);
    onOpenChange?.(v);
  };

  useEffect(() => {
    if (!shown) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setShown(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShown(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])')?.focus();
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [shown]);

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? [],
    );
    const idx = items.indexOf(document.activeElement as HTMLElement);
    const next = e.key === 'ArrowDown' ? (idx + 1) % items.length : (idx - 1 + items.length) % items.length;
    items[next]?.focus();
    e.preventDefault();
  };

  const triggerEl = isValidElement(trigger)
    ? cloneElement(trigger, {
        'aria-haspopup': 'menu',
        'aria-expanded': shown,
        onClick: (e: unknown) => {
          setShown(!shown);
          trigger.props.onClick?.(e);
        },
      } as never)
    : trigger;

  return (
    <span ref={rootRef} className="relative inline-block">
      {triggerEl}
      {shown && (
        <span
          ref={menuRef}
          role="menu"
          onKeyDown={onMenuKeyDown}
          className={cn(
            'absolute z-dropdown top-full mt-1.5 min-w-44 flex flex-col gap-0.5 rounded-lg border border-border bg-surface p-1.5 shadow-overlay',
            align === 'end' ? 'right-0' : 'left-0',
            className,
          )}>
          {children}
        </span>
      )}
    </span>
  );
}

export interface DropdownMenuItemProps extends LiHTMLAttributes<HTMLLIElement> {
  icon?: ReactNode;
  /** Marks the item destructive (danger text). */
  destructive?: boolean;
  disabled?: boolean;
  ref?: Ref<HTMLLIElement>;
}

export function DropdownMenuItem({icon, destructive = false, disabled = false, className, children, onClick, ref, ...rest}: DropdownMenuItemProps) {
  return (
    <li
      ref={ref}
      role="menuitem"
      tabIndex={disabled ? undefined : -1}
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onClick}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick?.(e as never); }
      }}
      className={cn(
        'flex min-h-8 cursor-pointer select-none list-none items-center gap-2 rounded-md px-2.5 py-1.5 text-sm outline-none transition-colors motion-reduce:transition-none',
        destructive ? 'text-danger-text' : 'text-fg',
        disabled ? 'cursor-not-allowed opacity-50' : 'hover:bg-subtle focus-visible:bg-subtle',
        className,
      )}
      {...rest}>
      {icon && <span aria-hidden="true" className="shrink-0 text-fg-subtle">{icon}</span>}
      {children}
    </li>
  );
}

export function DropdownMenuSeparator({className}: {className?: string}) {
  return <li role="separator" className={cn('-mx-1.5 my-1 list-none border-t border-border-soft', className)} />;
}

export function DropdownMenuLabel({className, children}: {className?: string; children: ReactNode}) {
  return <li className={cn('list-none px-2.5 py-1.5 text-xs font-medium text-fg-subtle', className)}>{children}</li>;
}
