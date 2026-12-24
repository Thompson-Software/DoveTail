import {useState} from 'react';
import {cn} from './cn';
import {CopyButton} from './copy-button';

export interface InstallCommandProps {
  /** One command per package manager. */
  commands: {npm?: string; pnpm?: string; yarn?: string; bun?: string};
  className?: string;
}

const PM_LABELS: Record<string, string> = {npm: 'npm', pnpm: 'pnpm', yarn: 'yarn', bun: 'bun'};

/** Package install snippet with a package-manager tab switcher. */
export function InstallCommand({commands, className}: InstallCommandProps) {
  const managers = Object.keys(commands).filter((k) => commands[k as keyof typeof commands]);
  const [active, setActive] = useState(managers[0] ?? 'npm');
  const command = commands[active as keyof typeof commands] ?? '';

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-inverse', className)}>
      <div className="flex items-center justify-between border-b border-inverse-fg/10 px-2 py-1">
        <div className="flex">
          {managers.map((pm) => (
            <button
              key={pm}
              type="button"
              aria-pressed={pm === active}
              onClick={() => setActive(pm)}
              className={cn(
                'cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors motion-reduce:transition-none',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                pm === active ? 'bg-inverse-fg/15 text-inverse-fg' : 'text-inverse-fg/50 hover:text-inverse-fg',
              )}>
              {PM_LABELS[pm] ?? pm}
            </button>
          ))}
        </div>
        <CopyButton value={command} size="sm" className="h-7 w-7 text-inverse-fg/70 hover:bg-inverse-fg/10" />
      </div>
      <div className="overflow-x-auto px-4 py-3">
        <code className="font-mono text-sm text-inverse-fg [background:none]">
          <span aria-hidden="true" className="select-none text-inverse-fg/40">$ </span>
          {command}
        </code>
      </div>
    </div>
  );
}
