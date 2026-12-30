import type {ReactNode} from 'react';
import {useState} from 'react';
import {Avatar, Badge, Button, Textarea, cn} from '@dovetail/ui';

export interface ThreadComment {
  id: string;
  author: string;
  authorSrc?: string;
  time: ReactNode;
  body: ReactNode;
  /** One level of nesting — replies render indented under their parent. */
  replies?: ThreadComment[];
}

export interface CommentThreadProps {
  comments: ThreadComment[];
  /** Shows the composer — fired with the draft text on submit. */
  onSubmit?: (body: string) => void;
  /** Resolve toggle per top-level comment — fired with the comment id. */
  onResolve?: (id: string) => void;
  /** Ids currently marked resolved — renders them collapsed with a badge. */
  resolvedIds?: string[];
  composerPlaceholder?: string;
  className?: string;
}

function CommentRow({
  comment,
  depth = 0,
  resolved,
  onResolve,
}: {
  comment: ThreadComment;
  depth?: number;
  resolved?: boolean;
  onResolve?: (id: string) => void;
}) {
  return (
    <div className={cn('flex gap-3', depth > 0 && 'ml-10')}>
      <Avatar name={comment.author} src={comment.authorSrc} size="sm" className="mt-0.5 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-md font-medium text-fg">{comment.author}</span>
          <span className="text-xs text-fg-subtle">{comment.time}</span>
          {resolved && <Badge tone="success">Resolved</Badge>}
        </div>
        <div className={cn('text-md text-pretty text-fg', resolved && 'text-fg-muted')}>{comment.body}</div>
        {depth === 0 && onResolve && !resolved && (
          <div>
            <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={() => onResolve(comment.id)}>
              Resolve
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Comment thread — composer plus one-level threaded replies with resolve
 *  state. Presentational: wire onSubmit/onResolve to your backend. */
export function CommentThread({
  comments,
  onSubmit,
  onResolve,
  resolvedIds = [],
  composerPlaceholder = 'Leave a comment…',
  className,
}: CommentThreadProps) {
  const [draft, setDraft] = useState('');

  const submit = () => {
    const body = draft.trim();
    if (!body) return;
    onSubmit?.(body);
    setDraft('');
  };

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      {onSubmit && (
        <div className="flex flex-col gap-2">
          <Textarea
            rows={3}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={composerPlaceholder}
            aria-label="New comment"
          />
          <div className="flex justify-end">
            <Button size="sm" disabled={!draft.trim()} onClick={submit}>
              Comment
            </Button>
          </div>
        </div>
      )}
      <div className="flex flex-col gap-5">
        {comments.map((comment) => {
          const resolved = resolvedIds.includes(comment.id);
          return (
            <div key={comment.id} className="flex flex-col gap-4">
              <CommentRow comment={comment} resolved={resolved} onResolve={onResolve} />
              {comment.replies?.map((reply) => (
                <CommentRow key={reply.id} comment={reply} depth={1} resolved={resolved} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
