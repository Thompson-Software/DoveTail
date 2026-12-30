import type {ReactNode} from 'react';
import {useId, useState} from 'react';
import {Button, PasswordInput, cn} from '@dovetail/ui';

export interface ResetPasswordFormProps {
  /** Fired with the new password — wire your reset-confirm API. */
  onSubmit?: (password: string) => void;
  /** Minimum length before the form can submit. Default 8. */
  minLength?: number;
  /** Live strength meter under the new-password field. Default true. */
  showStrength?: boolean;
  title?: ReactNode;
  description?: ReactNode;
  /** Custom success state — replaces the default when provided. */
  confirmation?: ReactNode;
  className?: string;
}

function strengthOf(password: string): {score: number; label: string; tone: 'danger' | 'warning' | 'info' | 'success'} {
  if (!password) return {score: 0, label: '', tone: 'danger'};
  let points = 0;
  if (password.length >= 8) points += 1;
  if (password.length >= 12) points += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) points += 1;
  if (/\d/.test(password)) points += 1;
  if (/[^a-zA-Z0-9]/.test(password)) points += 1;
  if (points <= 1) return {score: 1, label: 'Weak', tone: 'danger'};
  if (points === 2) return {score: 2, label: 'Fair', tone: 'warning'};
  if (points === 3) return {score: 3, label: 'Strong', tone: 'info'};
  return {score: 4, label: 'Great', tone: 'success'};
}

const meterTones = {
  danger: 'bg-danger',
  warning: 'bg-warning',
  info: 'bg-info',
  success: 'bg-success',
} as const;

const meterText = {
  danger: 'text-danger-text',
  warning: 'text-warning-text',
  info: 'text-info-text',
  success: 'text-success-text',
} as const;

/** New-password form — paired password fields with show/hide toggles, a live
 *  strength meter, match validation, and a success state. Presentational:
 *  onSubmit wires your reset-confirm API. */
export function ResetPasswordForm({
  onSubmit,
  minLength = 8,
  showStrength = true,
  title = 'Choose a new password',
  description = 'At least 8 characters. A passphrase beats a password.',
  confirmation,
  className,
}: ResetPasswordFormProps) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const newId = useId();
  const confirmId = useId();

  const strength = strengthOf(password);
  const mismatch = confirm.length > 0 && confirm !== password;
  const canSubmit = password.length >= minLength && confirm === password;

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
            <span className="text-lg font-semibold text-fg">Password updated</span>
            <span className="text-md text-fg-muted">You can now sign in with your new password.</span>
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
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!canSubmit) return;
          onSubmit?.(password);
          setSubmitted(true);
        }}>
        <div className="flex flex-col gap-2">
          <label htmlFor={newId} className="text-sm font-medium text-fg">
            New password
          </label>
          <PasswordInput
            id={newId}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
            minLength={minLength}
            aria-invalid={password.length > 0 && password.length < minLength ? true : undefined}
          />
          {showStrength && password.length > 0 && (
            <div className="flex items-center gap-2">
              <div className="flex flex-1 gap-1" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      'h-1 flex-1 rounded-full transition-colors motion-reduce:transition-none',
                      i < strength.score ? meterTones[strength.tone] : 'bg-border',
                    )}
                  />
                ))}
              </div>
              <span className={cn('text-sm font-medium', meterText[strength.tone])}>{strength.label}</span>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={confirmId} className="text-sm font-medium text-fg">
            Confirm password
          </label>
          <PasswordInput
            id={confirmId}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            required
            aria-invalid={mismatch || undefined}
          />
          {mismatch && (
            <p role="alert" className="text-sm text-danger-text">
              Passwords do not match.
            </p>
          )}
        </div>
        <Button type="submit" fullWidth disabled={!canSubmit}>
          Update password
        </Button>
      </form>
    </div>
  );
}
