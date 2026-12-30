import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import {Switch} from './switch';

export interface CatalogTool {
  id: string;
  name: ReactNode;
  description?: ReactNode;
  /** Current enabled state — controlled by the consumer. */
  enabled?: boolean;
  /** Permission note, e.g. "Reads files", "Writes to production". */
  permission?: ReactNode;
}

export interface CatalogGroup {
  /** Group heading, e.g. "Filesystem", "Network". Omit for a single flat list. */
  label?: ReactNode;
  tools: CatalogTool[];
}

export interface ToolCatalogProps {
  groups: CatalogGroup[];
  /** Fired with the tool id and its next state. */
  onToggle?: (toolId: string, enabled: boolean) => void;
  className?: string;
}

/** Grouped catalog of available agent tools — enable switches and permission
 *  notes. Controlled: `enabled` comes from the consumer, `onToggle` reports. */
export function ToolCatalog({groups, onToggle, className}: ToolCatalogProps) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {groups.map((group, gi) => (
        <section key={gi} className="flex flex-col gap-1.5">
          {group.label && <h3 className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{group.label}</h3>}
          <ul className="flex flex-col divide-y divide-border-soft overflow-hidden rounded-lg border border-border bg-surface">
            {group.tools.map((tool) => (
              <li key={tool.id} className="flex items-center gap-3 px-4 py-3">
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-medium text-fg">{tool.name}</span>
                    {tool.permission && (
                      <Badge tone="neutral" size="sm">
                        {tool.permission}
                      </Badge>
                    )}
                  </span>
                  {tool.description && <span className="text-sm text-fg-muted">{tool.description}</span>}
                </span>
                <Switch
                  checked={tool.enabled ?? false}
                  onChange={(e) => onToggle?.(tool.id, e.target.checked)}
                  aria-label={`Toggle ${typeof tool.name === 'string' ? tool.name : 'tool'}`}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
