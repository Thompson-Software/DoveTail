import type {ReactNode} from 'react';
import {cn} from './cn';
import {Popover} from './popover';

export interface AppSwitcherApp {
  id: string;
  name: string;
  /** Logo/icon — colored square, image, or glyph. */
  icon?: ReactNode;
  href?: string;
  onClick?: () => void;
}

export interface AppSwitcherProps {
  apps: AppSwitcherApp[];
  /** Trigger — usually a grid IconButton. */
  trigger: Parameters<typeof Popover>[0]['trigger'];
  /** Id of the current app — gets a ring. */
  current?: string;
  className?: string;
}

/** Google-apps-style grid launcher. */
export function AppSwitcher({apps, trigger, current, className}: AppSwitcherProps) {
  return (
    <Popover trigger={trigger} align="end" className={cn('w-72 p-3', className)}>
      <div className="grid grid-cols-3 gap-1">
        {apps.map((app) => {
          const inner = (
            <>
              <span
                className={cn(
                  'flex size-11 items-center justify-center rounded-xl bg-subtle text-lg text-fg transition-transform group-hover:scale-105 motion-reduce:transition-none',
                  app.id === current && 'ring-2 ring-accent',
                )}>
                {app.icon ?? app.name.slice(0, 1)}
              </span>
              <span className="max-w-full truncate text-xs text-fg-muted">{app.name}</span>
            </>
          );
          const cls = cn(
            'group flex cursor-pointer flex-col items-center gap-1.5 rounded-lg p-2.5 transition-colors hover:bg-subtle',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          );
          return app.href ? (
            <a key={app.id} href={app.href} onClick={app.onClick} aria-label={app.name} className={cls}>{inner}</a>
          ) : (
            <button key={app.id} type="button" onClick={app.onClick} aria-label={app.name} className={cls}>{inner}</button>
          );
        })}
      </div>
    </Popover>
  );
}
