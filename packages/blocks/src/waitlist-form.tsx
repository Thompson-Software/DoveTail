import type {ReactNode} from 'react';
import {useState} from 'react';
import {Button, Input, cn} from '@dovetail/ui';

export interface WaitlistFormProps {
  /** Fired with the email on submit — wire your waitlist API. */
  onSubmit?: (email: string) => void;
  /** Position shown in the confirmation — your queue count + 1. */
  position?: number;
  title?: ReactNode;
  description?: ReactNode;
  /** Custom confirmation — replaces the default when provided. */
  confirmation?: ReactNode;
  className?: string;
}

/** Waitlist capture — email input that flips to a confirmation state with
 *  queue position. State is internal; onSubmit wires your backend. */
export function WaitlistForm({
  onSubmit,
  position,
  title = 'Join the waitlist',
  description = 'We let people in every week, in order. No spam — one email when it is your turn.',
  confirmation,
  className,
}: WaitlistFormProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className={cn('flex flex-col items-center gap-2 text-center', className)}>
        <span className="flex size-10 items-center justify-center rounded-full bg-success-soft">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="text-success-text">
            <path d="M3.5 9.5l3.5 3.5 7-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {confirmation ?? (
          <>
            <span className="text-lg font-semibold text-fg">
              {position != null ? `You're #${position} in line` : "You're on the list"}
            </span>
            <span className="text-md text-fg-muted">
              We'll email {email} when it's your turn.
            </span>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {(title || description) && (
        <div className="flex flex-col gap-1">
          {title && <h3 className="m-0 text-lg font-semibold text-fg">{title}</h3>}
          {description && <p className="m-0 text-md text-fg-muted">{description}</p>}
        </div>
      )}
      <form
        className="flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          const trimmed = email.trim();
          if (!trimmed) return;
          onSubmit?.(trimmed);
          setSubmitted(true);
        }}>
        <Input
          type="email"
          aria-label="Email address"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
          className="flex-1"
        />
        <Button type="submit" disabled={!email.trim()}>
          Join
        </Button>
      </form>
    </div>
  );
}
