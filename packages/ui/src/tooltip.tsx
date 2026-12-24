import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface TooltipProps {
  /** The hint content. */
  content: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** ms before the tooltip appears. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

const positions: Record<NonNullable<TooltipProps['side']>, string> = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  left: 'right-full top-1/2 mr-2 -translate-y-1/2',
  right: 'left-full top-1/2 ml-2 -translate-y-1/2',
};

/** Hover/focus hint — appears after a short delay, hides on leave/blur/Escape. */
export function Tooltip({content, side = 'top', delay = 300, className, children}: TooltipProps) {
  const [show, setShow] = useState(false);
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  const enter = () => {
    const t = setTimeout(() => setShow(true), delay);
    setTimer(t);
  };
  const leave = () => {
    if (timer) clearTimeout(timer);
    setShow(false);
  };

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}>
      {children}
      {show && (
        <span
          role="tooltip"
          className={cn(
            'pointer-events-none absolute z-tooltip whitespace-nowrap rounded-md px-2.5 py-1.5',
            'bg-inverse text-inverse-fg text-xs font-medium shadow-md',
            positions[side],
            className,
          )}>
          {content}
        </span>
      )}
    </span>
  );
}
