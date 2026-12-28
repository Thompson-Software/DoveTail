import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import {Button} from './button';

export interface DiffLine {
  type: 'add' | 'del' | 'ctx';
  text: string;
}

export interface DiffHunk {
  id: string;
  /** What this hunk touches — file path or change summary. */
  label?: ReactNode;
  lines: DiffLine[];
  /** Initial decision; 'pending' shows accept/reject actions. */
  decision?: 'pending' | 'accepted' | 'rejected';
}

export type DiffDecision = 'accepted' | 'rejected';

export interface DiffBlockProps {
  hunks: DiffHunk[];
  /** Fired when a hunk is accepted or rejected. */
  onDecision?: (hunkId: string, decision: DiffDecision) => void;
  /** Optional heading above the diff. */
  title?: ReactNode;
  className?: string;
}

const lineStyles: Record<DiffLine['type'], string> = {
  add: 'bg-success-soft/60 text-success-text',
  del: 'bg-danger-soft/60 text-danger-text',
  ctx: 'text-fg-muted',
};

const lineSigns: Record<DiffLine['type'], string> = {add: '+', del: '−', ctx: ' '};

function HunkBody({lines}: {lines: DiffLine[]}) {
  return (
    <div className="overflow-x-auto">
      <pre className="min-w-max px-3 py-2 font-mono text-xs leading-relaxed">
        {lines.map((line, i) => (
          <div key={i} className={cn('flex gap-2 rounded-sm px-1', lineStyles[line.type])}>
            <span aria-hidden="true" className="w-3 shrink-0 select-none text-center">
              {lineSigns[line.type]}
            </span>
            <span className="whitespace-pre">{line.text}</span>
          </div>
        ))}
      </pre>
    </div>
  );
}

/** Before/after diff with per-hunk accept/reject — the review surface for
 *  agent-proposed changes. Decisions are local state; `onDecision` reports them. */
export function DiffBlock({hunks, onDecision, title, className}: DiffBlockProps) {
  const [decisions, setDecisions] = useState<Record<string, DiffDecision>>({});

  const decide = (hunk: DiffHunk, decision: DiffDecision) => {
    setDecisions((prev) => ({...prev, [hunk.id]: decision}));
    onDecision?.(hunk.id, decision);
  };

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-surface', className)}>
      {title && (
        <div className="border-b border-border-soft bg-subtle px-3 py-2 text-xs font-medium uppercase tracking-wide text-fg-subtle">
          {title}
        </div>
      )}
      <div className="flex flex-col divide-y divide-border-soft">
        {hunks.map((hunk) => {
          const decision = decisions[hunk.id] ?? (hunk.decision === 'accepted' || hunk.decision === 'rejected' ? hunk.decision : null);
          return (
            <div key={hunk.id} className={cn(decision === 'rejected' && 'opacity-60')}>
              <div className="flex items-center justify-between gap-3 bg-subtle px-3 py-1.5">
                <span className="truncate font-mono text-xs text-fg-muted">{hunk.label ?? hunk.id}</span>
                {decision ? (
                  <Badge tone={decision === 'accepted' ? 'success' : 'neutral'} size="sm">
                    {decision === 'accepted' ? 'Accepted' : 'Rejected'}
                  </Badge>
                ) : (
                  <span className="flex shrink-0 items-center gap-1.5">
                    <Button type="button" size="sm" variant="secondary" onClick={() => decide(hunk, 'accepted')}>
                      Accept
                    </Button>
                    <Button type="button" size="sm" variant="ghost" onClick={() => decide(hunk, 'rejected')}>
                      Reject
                    </Button>
                  </span>
                )}
              </div>
              <HunkBody lines={hunk.lines} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
