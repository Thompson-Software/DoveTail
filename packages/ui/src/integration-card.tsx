import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import {Button} from './button';
import {Switch} from './switch';

export interface IntegrationCardProps {
  name: ReactNode;
  description?: ReactNode;
  /** Logo/mark. */
  icon?: ReactNode;
  connected?: boolean;
  /** Category — "Analytics", "CRM". */
  category?: string;
  onConnect?: () => void;
  onDisconnect?: () => void;
  href?: string;
  className?: string;
}

/** Third-party app tile — connect/disconnect with status. */
export function IntegrationCard({
  name, description, icon, connected = false, category, onConnect, onDisconnect, href, className,
}: IntegrationCardProps) {
  return (
    <div className={cn('flex w-full max-w-sm flex-col gap-3 rounded-xl border border-border bg-surface p-4 shadow-xs', className)}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-subtle text-lg text-fg">
            {icon ?? (typeof name === 'string' ? name.slice(0, 1) : '?')}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-fg">{name}</span>
            {category && <span className="text-xs text-fg-subtle">{category}</span>}
          </div>
        </div>
        {connected && <Badge tone="success" size="sm">Connected</Badge>}
      </div>
      {description && <p className="text-sm text-fg-muted">{description}</p>}
      <div className="flex items-center justify-between pt-1">
        {connected ? (
          <>
            <Switch
              defaultChecked
              aria-label={`${typeof name === 'string' ? name : 'Integration'} enabled`}
              onChange={(e) => { if (!(e.target as HTMLInputElement).checked) onDisconnect?.(); }}
            />
            {href && (
              <a href={href} className="inline-flex min-h-6 items-center rounded-sm text-sm font-medium text-accent-text hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                Configure
              </a>
            )}
          </>
        ) : (
          <Button variant="secondary" size="sm" onClick={onConnect}>Connect</Button>
        )}
      </div>
    </div>
  );
}
