import {AuthCard} from '@dovetail/blocks';
import {Button, Checkbox, Input, Separator} from '@dovetail/ui';
import {cn} from '@dovetail/ui';

export interface SignInPageProps {
  className?: string;
}

/** Centered sign-in page — AuthCard on the subtle background with
 *  remember-me, forgot link, and a social sign-in option. */
export function SignInPage({className}: SignInPageProps) {
  return (
    <div className={cn('flex min-h-dvh w-full items-center justify-center bg-subtle p-4', className)}>
      <AuthCard
        brand="Acme"
        title="Sign in"
        subtitle="Welcome back — enter your credentials"
        footer={
          <>
            Don't have an account?{' '}
            <a href="#" className="font-medium text-accent-text hover:underline">
              Create one
            </a>
          </>
        }>
        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <Input label="Email" type="email" placeholder="you@acme.com" />
          <Input label="Password" type="password" placeholder="••••••••" />
          <div className="flex items-center justify-between">
            <Checkbox label="Remember me" />
            <a href="#" className="py-1 text-sm font-medium text-accent-text hover:underline">
              Forgot?
            </a>
          </div>
          <Button fullWidth type="submit">Sign in</Button>
          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-sm text-fg-subtle">or</span>
            <Separator className="flex-1" />
          </div>
          <Button variant="secondary" fullWidth>Continue with Google</Button>
        </form>
      </AuthCard>
    </div>
  );
}
