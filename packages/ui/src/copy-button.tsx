import {useEffect, useRef, useState} from 'react';
import {cn} from './cn';
import {IconButton} from './icon-button';

export interface CopyButtonProps {
  /** Text written to the clipboard. */
  value: string;
  /** ms the "copied" state shows. */
  timeout?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  className?: string;
  onCopy?: () => void;
}

/** Copy-to-clipboard button — swaps to a check for confirmation. */
export function CopyButton({value, timeout = 1500, size = 'sm', variant = 'ghost', className, onCopy}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    onCopy?.();
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), timeout);
  };

  return (
    <IconButton
      aria-label={copied ? 'Copied' : 'Copy to clipboard'}
      tooltip={copied ? 'Copied!' : 'Copy'}
      size={size}
      variant={variant}
      onClick={copy}
      className={cn(copied && 'text-success-text', className)}>
      {copied ? (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2.5 7.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9.5 4.5v-2A1.5 1.5 0 008 1H3a1.5 1.5 0 00-1.5 1.5v5A1.5 1.5 0 003 9h1.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )}
    </IconButton>
  );
}
