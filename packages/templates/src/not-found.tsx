import {Button} from '@dovetail/ui';
import {EmptyState} from '@dovetail/blocks';
import {cn} from '@dovetail/ui';

export interface NotFoundPageProps {
  className?: string;
}

/** 404 page — oversized status code, empty-state treatment, way home. */
export function NotFoundPage({className}: NotFoundPageProps) {
  return (
    <div className={cn('flex min-h-dvh w-full items-center justify-center bg-bg p-4', className)}>
      <EmptyState
        icon={
          <span className="text-2xl font-bold text-fg-subtle" aria-hidden="true">
            404
          </span>
        }
        title="Page not found"
        description="The page you're looking for doesn't exist or was moved."
        action={<Button href="/">Back to home</Button>}
        secondaryAction={
          <Button variant="secondary" href="/docs/intro">
            Browse the docs
          </Button>
        }
      />
    </div>
  );
}
