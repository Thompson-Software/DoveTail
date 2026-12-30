import type {ReactNode} from 'react';
import {useState} from 'react';
import {Button, Input, cn} from '@dovetail/ui';

export interface ForgotPasswordFormProps {
  /** Fired with the email — wire your reset-link API. */
  onSubmit?: (email: string) => void;
  /** Fired when the user asks for another link from the confirmation state. */
  onResend?: () => void;
  title?: ReactNode;
  description?: ReactNode;
  /** Custom confirmation — replaces the default when provided. */
  confirmation?: ReactNode;
  className?: string;
}

/** Password-reset request — email capture that flips to a "check your inbox"
 *  state. Presentational: onSubmit/onResend wire your backend. */
export function ForgotPasswordForm({
  onSubmit,
  onResend,
  title = 'Reset your password',
  description = 'Enter your account email and we will send you a reset link.',
  confirmation,
  className,
}: ForgotPasswordFormProps) {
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
            <span className="text-lg font-semibold text-fg">Check your inbox</span>
            <span className="text-md text-fg-muted">
              We sent a reset link to <span className="font-medium text-fg">{email}</span>.
              The link expires in 30 minutes.
            </span>
          </>
        )}
        <div className="mt-2 flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              onResend?.();
            }}>
            Resend email
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSubmitted(false);
              setEmail('');
            }}>
            Use a different email
          </Button>
        </div>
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
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const trimmed = email.trim();
          if (!trimmed) return;
          onSubmit?.(trimmed);
          setSubmitted(true);
        }}>
        <Input
          type="email"
          label="Email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
        <Button type="submit" fullWidth disabled={!email.trim()}>
          Send reset link
        </Button>
      </form>
    </div>
  );
}
