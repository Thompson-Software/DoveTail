import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface HoverCardProps {
  trigger: ReactNode;
  /** ms of hover before opening. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/** Rich preview card on hover — for links, avatars, mentions. */
export function HoverCard({trigger, delay = 200, className, children}: HoverCardProps) {
  const [show, setShow] = useState(false);
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  const enter = () => setTimer(setTimeout(() => setShow(true), delay));
  const leave = () => {
    if (timer) clearTimeout(timer);
    setShow(false);
  };

  return (
    <span className="relative inline-block" onMouseEnter={enter} onMouseLeave={leave}>
      {trigger}
      {show && (
        <span
          className={cn(
            'absolute left-0 top-full z-dropdown mt-2 block w-64 rounded-lg border border-border bg-surface p-4 shadow-overlay',
            className,
          )}>
          {children}
        </span>
      )}
    </span>
  );
}
