import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';

interface TemplateFrameProps {
  /** URL shown in the frame's address bar. */
  url: string;
  /** Frame height — templates scroll inside it. */
  className?: string;
  children: ReactNode;
}

/** Browser-chrome frame with an internal scroll region — used to embed
 *  full-page templates inside docs without the page itself scrolling.
 *  The template's own sticky elements stick to this frame's top edge. */
export default function TemplateFrame({url, className, children}: TemplateFrameProps) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-border bg-bg shadow-md', className)}>
      <div className="flex items-center gap-2 border-b border-border-soft bg-subtle px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="size-2.5 rounded-full bg-border" />
        <span className="ml-3 truncate font-mono text-xs text-fg-subtle">{url}</span>
      </div>
      <div className="h-[36rem] overflow-y-auto">{children}</div>
    </div>
  );
}
