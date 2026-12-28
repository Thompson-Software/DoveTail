import type {ReactNode} from 'react';
import {useState} from 'react';
import {Button, Input, cn} from '@dovetail/ui';

export interface SignInProvider {
  id: string;
  label: string;
  /** Brand mark — consumers pass their own SVG asset. */
  icon?: ReactNode;
}

export interface SignInOptionsProps {
  providers: SignInProvider[];
  /** Fired with the provider id — wire your OAuth redirect. */
  onProvider?: (id: string) => void;
  /** Fired with the email — wire your magic-link/passwordless flow. */
  onEmail?: (email: string) => void;
  emailLabel?: ReactNode;
  submitLabel?: string;
  className?: string;
}

/** Provider buttons over an email form — the sign-in shell. Presentation
 *  only: no auth logic, no redirects, just structured callbacks. */
export function SignInOptions({
  providers,
  onProvider,
  onEmail,
  emailLabel = 'Work email',
  submitLabel = 'Continue with email',
  className,
}: SignInOptionsProps) {
  const [email, setEmail] = useState('');

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {providers.length > 0 && (
        <div className="flex flex-col gap-2">
          {providers.map((provider) => (
            <Button
              key={provider.id}
              variant="secondary"
              fullWidth
              onClick={() => onProvider?.(provider.id)}
              icon={provider.icon}>
              Continue with {provider.label}
            </Button>
          ))}
        </div>
      )}
      {providers.length > 0 && (
        <div className="flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-border" />
          <span className="text-sm text-fg-subtle">or</span>
          <span className="h-px flex-1 bg-border" />
        </div>
      )}
      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const trimmed = email.trim();
          if (trimmed) onEmail?.(trimmed);
        }}>
        <Input
          type="email"
          label={emailLabel}
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
        <Button type="submit" fullWidth disabled={!email.trim()}>
          {submitLabel}
        </Button>
      </form>
    </div>
  );
}
