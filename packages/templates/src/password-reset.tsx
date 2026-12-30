import {useState} from 'react';
import {AuthCard, ForgotPasswordForm, ResetPasswordForm} from '@dovetail/blocks';
import {Button, cn} from '@dovetail/ui';

export interface PasswordResetPageProps {
  /** Which screen to start on — real apps route to `reset` from the email
   *  link and to `request` from the sign-in page. The demo wires the two
   *  together so the whole flow is clickable. */
  initialScreen?: 'request' | 'reset';
  className?: string;
}

/** The full password-reset flow — request the link, choose a new password,
 *  confirmation. Composes the auth blocks into the centered auth layout. */
export function PasswordResetPage({initialScreen = 'request', className}: PasswordResetPageProps) {
  const [screen, setScreen] = useState<'request' | 'reset' | 'done'>(initialScreen);
  return (
    <div className={cn('flex min-h-dvh w-full items-center justify-center bg-subtle p-4', className)}>
      {screen === 'request' && (
        <AuthCard brand="Acme" title="Reset your password" subtitle="We'll email you a reset link">
          <ForgotPasswordForm onSubmit={() => setScreen('reset')} />
        </AuthCard>
      )}
      {screen === 'reset' && (
        <AuthCard brand="Acme" title="Choose a new password" subtitle="For sam@acme.com">
          <ResetPasswordForm onSubmit={() => setScreen('done')} />
        </AuthCard>
      )}
      {screen === 'done' && (
        <AuthCard brand="Acme" title="Password updated" subtitle="You're signed in on this device">
          <div className="flex flex-col gap-4">
            <p className="text-sm text-fg-muted">
              Your other sessions were signed out. Sign in again anywhere else you use Acme.
            </p>
            <Button fullWidth onClick={() => setScreen('request')}>
              Back to sign in
            </Button>
          </div>
        </AuthCard>
      )}
    </div>
  );
}
