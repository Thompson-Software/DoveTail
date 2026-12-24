import {useEffect, useState} from 'react';
import {cn} from './cn';
import {IconButton} from './icon-button';

export interface ThemeToggleProps {
  /** Called with the new theme. Default behavior toggles .dark + data-theme on <html>. */
  onToggle?: (theme: 'light' | 'dark') => void;
  /** Controlled theme — omit to track document state. */
  theme?: 'light' | 'dark';
  className?: string;
}

/** Light/dark switcher — toggles both .dark and [data-theme] so class- and
 *  attribute-based consumers both work. */
export function ThemeToggle({onToggle, theme, className}: ThemeToggleProps) {
  const [internal, setInternal] = useState<'light' | 'dark'>(() => {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ||
      document.documentElement.getAttribute('data-theme') === 'dark'
      ? 'dark'
      : 'light';
  });
  const current = theme ?? internal;

  useEffect(() => {
    const el = document.documentElement;
    const observer = new MutationObserver(() => {
      setInternal(
        el.classList.contains('dark') || el.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
      );
    });
    observer.observe(el, {attributes: true, attributeFilter: ['class', 'data-theme']});
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const next = current === 'dark' ? 'light' : 'dark';
    const el = document.documentElement;
    el.classList.toggle('dark', next === 'dark');
    el.setAttribute('data-theme', next);
    setInternal(next);
    onToggle?.(next);
  };

  return (
    <IconButton
      aria-label={current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={toggle}
      className={className}>
      {current === 'dark' ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1 1M12 12l1 1M13 3l-1 1M4 12l-1 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M13.5 9.5A5.5 5.5 0 016.5 2.5a5.5 5.5 0 107 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      )}
    </IconButton>
  );
}
