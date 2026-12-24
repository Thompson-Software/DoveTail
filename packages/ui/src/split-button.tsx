import type {ReactNode} from 'react';
import {cn} from './cn';
import {Button} from './button';
import {DropdownMenu} from './dropdown-menu';

export interface SplitButtonProps {
  /** Primary action label. */
  children: ReactNode;
  onClick?: () => void;
  /** Dropdown content — DropdownMenuItem etc. */
  menu: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

/** Button with an attached menu segment — main action left, chevron right. */
export function SplitButton({children, onClick, menu, variant = 'primary', size = 'md', disabled, className}: SplitButtonProps) {
  return (
    <span className={cn('inline-flex', className)}>
      <Button
        variant={variant}
        size={size}
        disabled={disabled}
        onClick={onClick}
        className="rounded-r-none border-r-0">
        {children}
      </Button>
      <DropdownMenu
        align="end"
        trigger={
          <Button
            variant={variant}
            size={size}
            disabled={disabled}
            aria-label="More actions"
            className="rounded-l-none px-2">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
        }>
        {menu}
      </DropdownMenu>
    </span>
  );
}
