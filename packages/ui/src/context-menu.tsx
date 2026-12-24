import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel} from './dropdown-menu';

export {DropdownMenuItem as ContextMenuItem, DropdownMenuSeparator as ContextMenuSeparator, DropdownMenuLabel as ContextMenuLabel};

export interface ContextMenuProps {
  /** Menu content — ContextMenuItem etc. */
  menu: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Right-click menu — positions at the cursor, closes on click/Escape/scroll. */
export function ContextMenu({menu, className, children}: ContextMenuProps) {
  const [pos, setPos] = useState<{x: number; y: number} | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pos) return;
    const close = () => setPos(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPos(null);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', onKey);
    document.addEventListener('scroll', close, true);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('scroll', close, true);
    };
  }, [pos]);

  return (
    <>
      <div
        onContextMenu={(e) => {
          e.preventDefault();
          setPos({x: e.clientX, y: e.clientY});
        }}>
        {children}
      </div>
      {pos && (
        <div
          ref={menuRef}
          role="menu"
          style={{left: pos.x, top: pos.y}}
          onMouseDown={(e) => e.stopPropagation()}
          onClick={() => setPos(null)}
          className={cn(
            'fixed z-overlay flex min-w-44 flex-col gap-0.5 rounded-lg border border-border bg-surface p-1.5 shadow-overlay',
            className,
          )}>
          {menu}
        </div>
      )}
    </>
  );
}
