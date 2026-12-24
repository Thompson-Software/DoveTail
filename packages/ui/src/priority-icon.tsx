import {cn} from './cn';

type Priority = 'urgent' | 'high' | 'medium' | 'low' | 'none';

export interface PriorityIconProps {
  priority: Priority;
  label?: string;
  size?: number;
  className?: string;
}

const config: Record<Priority, {bars: number; color: string; label: string}> = {
  urgent: {bars: 4, color: 'text-danger-text', label: 'Urgent priority'},
  high: {bars: 3, color: 'text-warning-text', label: 'High priority'},
  medium: {bars: 2, color: 'text-info-text', label: 'Medium priority'},
  low: {bars: 1, color: 'text-fg-subtle', label: 'Low priority'},
  none: {bars: 0, color: 'text-fg-subtle', label: 'No priority'},
};

/** Signal-bars priority glyph — issue trackers, task lists. */
export function PriorityIcon({priority, label, size = 16, className}: PriorityIconProps) {
  const {bars, color, label: defaultLabel} = config[priority];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      role="img"
      aria-label={label ?? defaultLabel}
      className={cn(color, className)}>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={2 + i * 3.5}
          y={12 - i * 3}
          width="2.5"
          height={3 + i * 3}
          rx="0.75"
          fill="currentColor"
          opacity={i < bars ? 1 : 0.25}
        />
      ))}
    </svg>
  );
}
