import {cn} from './cn';
import {CopyButton} from './copy-button';
import {Input} from './input';

export interface InviteLinkProps {
  /** The shareable URL. */
  url: string;
  label?: string;
  className?: string;
}

/** Read-only invite URL with a copy button. */
export function InviteLink({url, label = 'Invite link', className}: InviteLinkProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && <span className="text-sm font-medium text-fg">{label}</span>}
      <span className="flex items-center gap-1.5">
        <Input readOnly value={url} aria-label={label} onFocus={(e) => e.target.select()} className="flex-1 font-mono text-sm" />
        <CopyButton value={url} variant="secondary" size="md" />
      </span>
    </div>
  );
}
