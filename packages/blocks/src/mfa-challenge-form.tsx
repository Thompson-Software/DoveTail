import type {ReactNode} from 'react';
import {useEffect, useState} from 'react';
import {Button, Input, OtpInput, cn} from '@dovetail/ui';

export interface MfaChallengeFormProps {
  /** Fired with the code or backup code — wire your second-factor verify API. */
  onSubmit?: (code: string) => void;
  /** Fired when the user asks for a new code — only shown when provided (SMS flows). */
  onResend?: () => void;
  /** Which factor is being challenged — shown under the title. Default "authenticator app". */
  method?: string;
  /** Digits in the OTP. Default 6. */
  length?: number;
  /** Submit as soon as the last digit lands. Default false. */
  autoSubmit?: boolean;
  /** Inline error — e.g. "That code didn't work." */
  error?: ReactNode;
  /** Seconds before resend is allowed again. Default 30. */
  resendCooldown?: number;
  title?: ReactNode;
  description?: ReactNode;
  /** Custom success state — replaces the default when provided. */
  confirmation?: ReactNode;
  /** Extra content under the actions — e.g. a "lost your device?" link. */
  footer?: ReactNode;
  className?: string;
}

/** Second-factor challenge — OTP entry with a backup-code fallback. The
 *  sign-in counterpart to VerificationForm: same code entry, plus the
 *  recovery path real MFA needs. Presentational: callbacks wire your API. */
export function MfaChallengeForm({
  onSubmit,
  onResend,
  method = 'authenticator app',
  length = 6,
  autoSubmit = false,
  error,
  resendCooldown = 30,
  title = 'Two-factor authentication',
  description,
  confirmation,
  footer,
  className,
}: MfaChallengeFormProps) {
  const [mode, setMode] = useState<'code' | 'backup'>('code');
  const [code, setCode] = useState('');
  const [backup, setBackup] = useState('');
  const [verified, setVerified] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const ready = mode === 'code' ? code.length === length : backup.trim().length > 0;

  const submit = () => {
    if (!ready) return;
    onSubmit?.(mode === 'code' ? code : backup.trim());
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
            <span className="text-lg font-semibold text-fg">You're in</span>
            <span className="text-md text-fg-muted">Second factor confirmed — welcome back.</span>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div className="flex flex-col items-center gap-1 text-center">
        {title && <h3 className="m-0 text-lg font-semibold text-fg">{title}</h3>}
        {description ?? (
          <p className="m-0 text-md text-fg-muted">
            Enter the 6-digit code from your {method}.
          </p>
        )}
      </div>
      <form
        className="flex w-full max-w-xs flex-col items-center gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}>
        {mode === 'code' ? (
          <OtpInput
            length={length}
            value={code}
            onChange={setCode}
            onComplete={autoSubmit ? () => submit() : undefined}
            aria-label="Authentication code"
          />
        ) : (
          <Input
            value={backup}
            onChange={(e) => setBackup(e.target.value)}
            placeholder="xxxx-xxxx-xxxx"
            autoComplete="off"
            aria-label="Backup code"
            className="w-full"
          />
        )}
        {error && (
          <p role="alert" className="m-0 text-sm text-danger-text">
            {error}
          </p>
        )}
        <Button type="submit" disabled={!ready}>
          {mode === 'code' ? 'Verify' : 'Use backup code'}
        </Button>
      </form>
      <div className="flex flex-col items-center gap-2 text-sm text-fg-muted">
        <button
          type="button"
          onClick={() => {
            setMode(mode === 'code' ? 'backup' : 'code');
            setCode('');
            setBackup('');
          }}
          className="cursor-pointer font-medium text-accent-text underline-offset-2 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          {mode === 'code' ? 'Use a backup code instead' : 'Use your authenticator code instead'}
        </button>
        {onResend && mode === 'code' && (
          <span className="flex items-center gap-2">
            <span>Didn't get it?</span>
            <button
              type="button"
              disabled={cooldown > 0}
              onClick={() => {
                onResend();
                setCooldown(resendCooldown);
                setCode('');
              }}
              className="cursor-pointer font-medium text-accent-text underline-offset-2 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:text-fg-subtle disabled:no-underline">
              {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
            </button>
          </span>
        )}
        {footer}
      </div>
    </div>
  );
}
