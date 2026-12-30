import type {ReactNode} from 'react';
import {useEffect, useState} from 'react';
import {Button, OtpInput, cn} from '@dovetail/ui';

export interface VerificationFormProps {
  /** Fired with the entered code — wire your verify API. */
  onSubmit?: (code: string) => void;
  /** Fired when the user asks for a new code. */
  onResend?: () => void;
  /** Number of digits. Default 6. */
  length?: number;
  /** Submit as soon as the last digit lands. Default false — the button stays the explicit path. */
  autoSubmit?: boolean;
  /** Inline error — e.g. "That code didn't work. Try again." */
  error?: ReactNode;
  /** Seconds to wait before resend is allowed again. Default 30. */
  resendCooldown?: number;
  title?: ReactNode;
  description?: ReactNode;
  /** Custom success state — replaces the default when provided. */
  confirmation?: ReactNode;
  className?: string;
}

/** Email/phone verification — one-time-code entry with resend cooldown and a
 *  verified state. Presentational: onSubmit/onResend wire your backend. */
export function VerificationForm({
  onSubmit,
  onResend,
  length = 6,
  autoSubmit = false,
  error,
  resendCooldown = 30,
  title = 'Check your email',
  description = 'We sent you a verification code. Enter it below to continue.',
  confirmation,
  className,
}: VerificationFormProps) {
  const [code, setCode] = useState('');
  const [verified, setVerified] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const submit = (value: string) => {
    if (value.length !== length) return;
    onSubmit?.(value);
    setVerified(true);
  };

  if (verified) {
    return (
      <div className={cn('flex flex-col items-center gap-2 text-center', className)}>
        <span className="flex size-10 items-center justify-center rounded-full bg-success-soft">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="text-success-text">
            <path d="M3.5 9.5l3.5 3.5 7-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {confirmation ?? (
          <>
            <span className="text-lg font-semibold text-fg">You're verified</span>
            <span className="text-md text-fg-muted">Your email is confirmed — welcome aboard.</span>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      {(title || description) && (
        <div className="flex flex-col items-center gap-1 text-center">
          {title && <h3 className="m-0 text-lg font-semibold text-fg">{title}</h3>}
          {description && <p className="m-0 text-md text-fg-muted">{description}</p>}
        </div>
      )}
      <form
        className="flex flex-col items-center gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit(code);
        }}>
        <OtpInput
          length={length}
          value={code}
          onChange={setCode}
          onComplete={autoSubmit ? submit : undefined}
          aria-label="Verification code"
        />
        {error && (
          <p role="alert" className="m-0 text-sm text-danger-text">
            {error}
          </p>
        )}
        <Button type="submit" disabled={code.length !== length}>
          Verify
        </Button>
      </form>
      <div className="flex items-center gap-2 text-sm text-fg-muted">
        <span>Didn't get it?</span>
        <button
          type="button"
          disabled={cooldown > 0}
          onClick={() => {
            onResend?.();
            setCooldown(resendCooldown);
            setCode('');
          }}
          className="cursor-pointer font-medium text-accent-text underline-offset-2 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:text-fg-subtle disabled:no-underline">
          {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
        </button>
      </div>
    </div>
  );
}
