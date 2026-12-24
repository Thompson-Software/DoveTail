import {cn} from './cn';
import {Avatar} from './avatar';

export interface CommitNode {
  id: string;
  message: string;
  author: string;
  time: string;
  sha?: string;
  /** Branch lane — offsets the node color. */
  lane?: number;
}

export interface CommitGraphProps {
  commits: CommitNode[];
  className?: string;
}

const laneColors = ['bg-accent', 'bg-success', 'bg-info', 'bg-warning', 'bg-danger'];

/** Git history visualization — connected commit nodes in lane colors. */
export function CommitGraph({commits, className}: CommitGraphProps) {
  return (
    <ol className={cn('relative flex w-full max-w-xl list-none flex-col p-0', className)}>
      {commits.map((commit, i) => {
        const lane = commit.lane ?? 0;
        const color = laneColors[lane % laneColors.length];
        return (
          <li key={commit.id} className="relative flex gap-3 pb-4 last:pb-0">
            {i < commits.length - 1 && (
              <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-3 w-0.5 bg-border" />
            )}
            <span aria-hidden="true" className={cn('z-10 mt-1 size-3 shrink-0 rounded-full ring-2 ring-surface', color)} />
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium text-fg">{commit.message}</span>
                <span className="text-xs text-fg-subtle">
                  {commit.sha && <code className="mr-1.5 font-mono text-xs [background:none]">{commit.sha}</code>}
                  {commit.time}
                </span>
              </div>
              <Avatar name={commit.author} size="sm" />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
