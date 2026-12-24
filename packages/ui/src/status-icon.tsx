import {cn} from './cn';

type Status = 'success' | 'warning' | 'danger' | 'info' | 'pending' | 'neutral';

export interface StatusIconProps {
  status: Status;
  /** Accessible label — required since the icon is visual-only. */
  label: string;
  size?: number;
  className?: string;
}

const styles: Record<Status, string> = {
  success: 'text-success-text',
  warning: 'text-warning-text',
  danger: 'text-danger-text',
  info: 'text-info-text',
  pending: 'text-fg-subtle',
  neutral: 'text-fg-subtle',
};

/** Glyph for a state — check, warning, x, info, spinner-ish pending, dash. */
export function StatusIcon({status, label, size = 16, className}: StatusIconProps) {
  const paths: Record<Status, React.ReactNode> = {
    success: <path d="M5.5 8.5l2 2 3.5-4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />,
    warning: (
      <>
        <path d="M8 5.5v3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <circle cx="8" cy="11" r="1" fill="currentColor" />
      </>
    ),
    danger: <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />,
    info: (
      <>
        <path d="M8 7.5v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <circle cx="8" cy="5" r="1" fill="currentColor" />
      </>
    ),
    pending: <path d="M8 3.5A4.5 4.5 0 113.5 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />,
    neutral: <path d="M4.5 8h7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      role="img"
      aria-label={label}
      className={cn(styles[status], status === 'pending' && 'animate-spin', className)}>
      {status !== 'pending' && <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />}
      {paths[status]}
    </svg>
  );
}
