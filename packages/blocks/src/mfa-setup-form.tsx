import type {ReactNode} from 'react';
import {useState} from 'react';
import {Button, CopyButton, CopyField, OtpInput, cn} from '@dovetail/ui';

export interface MfaSetupFormProps {
  /** Manual-entry secret shown with a copy field — pass the TOTP secret string. */
  secret?: string;
  /** QR code element — consumers pass their own (e.g. a QR library's output). */
  qr?: ReactNode;
  /** Fired with the confirmation code — wire your enroll-verify API. */
  onVerify?: (code: string) => void;
  /** One-time backup codes shown in the success state — store them somewhere safe. */
  backupCodes?: string[];
  /** Digits in the OTP. Default 6. */
  length?: number;
  /** Auto-submit when the last digit lands. Default false. */
  autoSubmit?: boolean;
  /** Inline error — e.g. "That code didn't match." */
  error?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  /** Custom success state — replaces the default (including backup codes) when provided. */
  confirmation?: ReactNode;
  /** Extra content under the success actions — e.g. a "Done" button. */
  footer?: ReactNode;
  className?: string;
}

/** Two-factor enrollment — QR/manual-secret panel plus an OTP confirmation,
 *  ending in a backup-codes state. Presentational: callbacks wire your API;
 *  `qr` and `backupCodes` are slots because both are server-generated. */
export function MfaSetupForm({
  secret,
  qr,
  onVerify,
  backupCodes,
  length = 6,
  autoSubmit = false,
  error,
  title = 'Set up two-factor authentication',
  description = 'Scan the code with your authenticator app, then enter the 6-digit code it shows.',
  confirmation,
  footer,
  className,
}: MfaSetupFormProps) {
  const [code, setCode] = useState('');
  const [verified, setVerified] = useState(false);

  const submit = (value: string) => {
    if (value.length !== length) return;
    onVerify?.(value);
    setVerified(true);
  };

  if (verified) {
    return (
      <div className={cn('flex flex-col items-center gap-3 text-center', className)}>
        <span className="flex size-10 items-center justify-center rounded-full bg-success-soft">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="text-success-text">
            <path d="M3.5 9.5l3.5 3.5 7-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {confirmation ?? (
          <>
            <span className="text-lg font-semibold text-fg">Two-factor is on</span>
            <span className="text-md text-fg-muted">
              {backupCodes?.length
                ? 'Save your backup codes — they are the only way back in if you lose your device.'
                : 'Your account now asks for a second factor at sign-in.'}
            </span>
          </>
        )}
        {backupCodes && backupCodes.length > 0 && !confirmation && (
          <div className="flex w-full max-w-xs flex-col gap-2">
            <div className="grid grid-cols-2 gap-1.5">
              {backupCodes.map((c) => (
                <code
                  key={c}
                  className="rounded-md border border-border bg-subtle px-2 py-1 text-center font-mono text-sm text-fg">
                  {c}
                </code>
              ))}
            </div>
            <CopyButton value={backupCodes.join('\n')} className="self-center" />
          </div>
        )}
        {footer}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div className="flex flex-col items-center gap-1 text-center">
        {title && <h3 className="m-0 text-lg font-semibold text-fg">{title}</h3>}
        {description && <p className="m-0 max-w-xs text-md text-fg-muted">{description}</p>}
      </div>
      <div className="flex items-start gap-4">
        <span className="flex size-28 shrink-0 items-center justify-center rounded-lg border border-dashed border-border bg-subtle p-2">
          {qr ?? (
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true" className="text-fg-subtle">
              <rect x="8" y="8" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="2" />
              <rect x="16" y="16" width="8" height="8" fill="currentColor" />
              <rect x="40" y="8" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="2" />
              <rect x="48" y="16" width="8" height="8" fill="currentColor" />
              <rect x="8" y="40" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="2" />
              <rect x="16" y="48" width="8" height="8" fill="currentColor" />
              <path d="M44 44h8v8h-8zM56 44h8v8h-8zM44 56h8v8h-8zM56 56h8v8h-8z" fill="currentColor" />
            </svg>
          )}
        </span>
        <div className="flex flex-col gap-2 pt-1">
          {secret && <CopyField value={secret} label="Key" />}
          <span className="text-sm text-fg-muted">Can't scan? Enter the key manually.</span>
        </div>
      </div>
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
          Confirm and enable
        </Button>
      </form>
    </div>
  );
}
