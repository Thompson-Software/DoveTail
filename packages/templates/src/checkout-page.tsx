import {useState} from 'react';
import {
  Button,
  CardInput,
  CountrySelect,
  FormWizard,
  Input,
  Separator,
  cn,
} from '@dovetail/ui';

const items = [
  {id: 'p1', name: 'Impala-grade floor mats', detail: 'Set of 4 · black', price: 89},
  {id: 'p2', name: 'Anti-possession seat covers', detail: 'Front pair', price: 129},
  {id: 'p3', name: 'Trunk organizer — weapons grade', detail: 'Salt-proof lining', price: 64},
];

export interface CheckoutPageProps {
  className?: string;
}

/** Commerce checkout — contact, shipping, and payment steps on the left,
 *  order summary aside on the right. The wizard gates each step; the
 *  summary never leaves the viewport on desktop. */
export function CheckoutPage({className}: CheckoutPageProps) {
  const [email, setEmail] = useState('');
  const [placed, setPlaced] = useState(false);
  const subtotal = items.reduce((n, i) => n + i.price, 0);
  const shipping = 12;
  if (placed) {
    return (
      <div className={cn('flex min-h-dvh w-full items-center justify-center bg-subtle p-4', className)}>
        <div className="w-full max-w-md rounded-xl border border-border bg-surface p-8 text-center shadow-card">
          <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-success/15 text-xl text-success">✓</span>
          <h1 className="text-xl font-bold text-fg">Order placed</h1>
          <p className="mt-2 text-sm text-fg-muted">
            Confirmation is on its way to {email || 'your inbox'}. The salt-proof lining ships separately — of course it does.
          </p>
          <Button className="mt-6" fullWidth onClick={() => setPlaced(false)}>
            Back to the demo
          </Button>
        </div>
      </div>
    );
  }
  return (
    <div className={cn('min-h-dvh w-full bg-subtle', className)}>
      <div className="mx-auto w-full max-w-5xl px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-fg">Checkout</h1>
        </header>
        <div className="grid items-start gap-6 lg:grid-cols-5">
          <div className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-6 lg:col-span-3">
            <FormWizard
              steps={[
                {
                  id: 'contact',
                  label: 'Contact',
                  validate: () => /.+@.+\..+/.test(email) || 'We need a real email for the receipt.',
                },
                {id: 'shipping', label: 'Shipping'},
                {id: 'payment', label: 'Payment'},
              ]}
              completeLabel={`Pay $${subtotal + shipping}`}
              onComplete={() => setPlaced(true)}>
              <div className="flex flex-col gap-4">
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@acme.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input label="Phone — optional" type="tel" placeholder="For delivery hiccups only" />
              </div>
              <div className="flex flex-col gap-4">
                <Input label="Full name" placeholder="Sam Winchester" />
                <Input label="Street" placeholder="1 Harrison Ave" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="City" placeholder="Lebanon" />
                  <Input label="ZIP" placeholder="66052" />
                </div>
                <span className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-fg">Country</span>
                  <CountrySelect defaultValue="US" aria-label="Country" />
                </span>
              </div>
              <div className="flex flex-col gap-4">
                <CardInput label="Card details" />
                <p className="text-xs text-fg-subtle">
                  Demo checkout — no charge, no network call, no judgment about the trunk organizer.
                </p>
              </div>
            </FormWizard>
          </div>
          <aside className="rounded-xl border border-border bg-surface p-5 shadow-card lg:sticky lg:top-6 lg:col-span-2">
            <h2 className="mb-4 text-base font-semibold text-fg">Order summary</h2>
            <ul className="flex flex-col gap-3">
              {items.map((i) => (
                <li key={i.id} className="flex items-baseline justify-between gap-3">
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-fg">{i.name}</span>
                    <span className="text-xs text-fg-subtle">{i.detail}</span>
                  </span>
                  <span className="text-sm tabular-nums text-fg">${i.price}</span>
                </li>
              ))}
            </ul>
            <Separator className="my-4" />
            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-fg-muted">Subtotal</dt>
                <dd className="tabular-nums text-fg">${subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-fg-muted">Shipping</dt>
                <dd className="tabular-nums text-fg">${shipping}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                <dt className="text-fg">Total</dt>
                <dd className="tabular-nums text-fg">${subtotal + shipping}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}
