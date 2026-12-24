import {cn} from './cn';
import {CopyButton} from './copy-button';

export interface CopyFieldProps {
  value: string;
  /** Hide the middle of the value — for secrets, tokens. */
  masked?: boolean;
  label?: string;
  className?: string;
}

/** Read-only value with a copy button — API keys, IDs, webhook URLs. */
export function CopyField({value, masked = false, label, className}: CopyFieldProps) {
  const display = masked && value.length > 8
    ? `${value.slice(0, 4)}${'•'.repeat(8)}${value.slice(-4)}`
    : masked ? '•'.repeat(value.length) : value;

  return (
    <span className={cn('inline-flex max-w-full items-center gap-1.5', className)}>
      {label && <span className="shrink-0 text-sm text-fg-muted">{label}</span>}
      <code className="min-w-0 flex-1 truncate rounded-md border border-border bg-subtle px-2 py-1 font-mono text-sm text-fg">
        {display}
      </code>
      <CopyButton value={value} size="sm" />
    </span>
  );
}
