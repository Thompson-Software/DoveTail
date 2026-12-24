import {Button, Checkbox, Input} from '@dovetail/ui';
import {cn} from '@dovetail/ui';

export interface SignUpPageProps {
  className?: string;
}

/** Split-layout sign-up page — brand panel on the left (inverts in dark
 *  mode via --dt-inverse), form column on the right. */
export function SignUpPage({className}: SignUpPageProps) {
  return (
    <div
      className={cn(
        'grid min-h-dvh w-full overflow-hidden bg-bg md:grid-cols-2',
        className,
      )}>
      <div className="hidden flex-col justify-between bg-inverse p-8 text-inverse-fg md:flex">
        <span className="text-lg font-bold">Acme</span>
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold">Ship consistent products, faster.</h2>
          <p className="text-inverse-fg/70">
            Join 4,000+ teams building with the Dovetail design system.
          </p>
        </div>
        <span className="text-sm text-inverse-fg/50">© 2026 Acme Inc.</span>
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="flex w-full max-w-xs flex-col gap-5">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight text-fg">Create account</h1>
            <p className="text-md text-fg-muted">Start your 14-day free trial</p>
          </div>
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <Input label="Work email" type="email" placeholder="you@acme.com" />
            <Input label="Password" type="password" placeholder="••••••••" />
            <Checkbox label="I agree to the terms and privacy policy" />
            <Button fullWidth type="submit">Create account</Button>
          </form>
          <p className="text-center text-sm text-fg-muted">
            Already have an account?{' '}
            <a href="#" className="font-medium text-accent-text hover:underline">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  );
}
