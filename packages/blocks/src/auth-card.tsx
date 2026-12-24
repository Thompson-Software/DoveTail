import type {ReactNode} from 'react';
import {Card, Separator, cn} from '@dovetail/ui';

export interface AuthCardProps {
  /** Brand mark + wordmark at the top of the card. */
  brand: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  /** The form — typically Input fields + a Button. */
  children: ReactNode;
  /** Footer line ("New here? Create account"…). */
  footer?: ReactNode;
  className?: string;
}

/** Centered auth card — brand, title, form slot, footer link. */
export function AuthCard({brand, title, subtitle, children, footer, className}: AuthCardProps) {
  return (
    <div className={cn('flex min-h-[28rem] w-full items-center justify-center p-4', className)}>
      <Card className="flex w-full max-w-sm flex-col gap-5 p-8 shadow-md">
        <div className="flex flex-col items-center gap-1.5 text-center">
          <span className="text-xl font-bold text-fg">{brand}</span>
          <h1 className="text-2xl font-semibold tracking-tight text-fg">{title}</h1>
          {subtitle && <p className="text-md text-fg-muted">{subtitle}</p>}
        </div>
        {children}
        {footer && (
          <>
            <Separator />
            <p className="text-center text-sm text-fg-muted">{footer}</p>
          </>
        )}
      </Card>
    </div>
  );
}
