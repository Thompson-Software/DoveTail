import {useEffect, useRef, useState} from 'react';
import {cn} from './cn';

export interface RollingNumberProps {
  value: number;
  /** Animation duration in ms. */
  duration?: number;
  format?: (value: number) => string;
  className?: string;
}

/** Number that tweens to its target when it changes — counters, live stats. */
export function RollingNumber({value, duration = 600, format = (v) => Math.round(v).toLocaleString(), className}: RollingNumberProps) {
  const [display, setDisplay] = useState(0);
  const prev = useRef(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    const from = prev.current;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = from + (value - from) * eased;
      setDisplay(current);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else prev.current = value;
    };
    if (typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      raf.current = requestAnimationFrame(tick);
    } else {
      setDisplay(value);
      prev.current = value;
    }
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration]);

  return <span className={cn('tabular-nums', className)}>{format(display)}</span>;
}
