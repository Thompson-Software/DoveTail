import {Badge, Button, CopyButton, Separator, Table, TBody, TD, TH, THead, TR, UsageMeter, cn} from '@dovetail/ui';

export interface BillingSettingsPageProps {
  className?: string;
}

/** Current plan, payment method, invoice history — the billing surface.
 *  UI only: wiring a payment provider is your business, literally. */
export function BillingSettingsPage({className}: BillingSettingsPageProps) {
  return (
    <div className={cn('min-h-dvh w-full bg-subtle', className)}>
      <div className="mx-auto w-full max-w-3xl px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-fg">Billing</h1>
          <p className="mt-1 text-sm text-fg-muted">Plan, usage, and the paper trail.</p>
        </header>
        <div className="rounded-xl border border-border bg-surface p-5 shadow-card">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-fg">Pro plan</h2>
                <Badge tone="accent">Current</Badge>
              </span>
              <p className="mt-1 text-sm text-fg-muted">$49/month · renews January 1</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">Change plan</Button>
              <Button variant="ghost" size="sm">Cancel</Button>
            </div>
          </div>
          <Separator className="my-5" />
          <div className="grid gap-5 sm:grid-cols-2">
            <UsageMeter label="Projects" value={7} max={10} unit="projects" />
            <UsageMeter label="Seats" value={4} max={10} unit="seats" />
            <UsageMeter label="Storage" value={68} max={100} unit="GB" />
            <UsageMeter label="API calls" value={812} max={1000} unit="k this month" />
          </div>
        </div>
        <div className="mt-6 rounded-xl border border-border bg-surface p-5 shadow-card">
          <h2 className="text-base font-semibold text-fg">Payment method</h2>
          <div className="mt-3 flex items-center justify-between gap-4">
            <span className="flex items-center gap-3">
              <span className="flex h-8 w-12 items-center justify-center rounded-md border border-border bg-subtle text-xs font-bold text-fg-muted">
                VISA
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-medium text-fg">•••• 4242</span>
                <span className="text-xs text-fg-subtle">Expires 04/28</span>
              </span>
            </span>
            <Button variant="secondary" size="sm">Update</Button>
          </div>
        </div>
        <div className="mt-6">
          <h2 className="mb-3 text-base font-semibold text-fg">Invoices</h2>
          <Table>
            <THead>
              <TR>
                <TH>Invoice</TH>
                <TH>Date</TH>
                <TH>Amount</TH>
                <TH>Status</TH>
                <TH className="w-px" aria-label="Download" />
              </TR>
            </THead>
            <TBody>
              {[
                {id: 'INV-2025-012', date: 'Dec 1, 2025', amount: '$49.00', status: 'Paid'},
                {id: 'INV-2025-011', date: 'Nov 1, 2025', amount: '$49.00', status: 'Paid'},
                {id: 'INV-2025-010', date: 'Oct 1, 2025', amount: '$49.00', status: 'Paid'},
                {id: 'INV-2025-009', date: 'Sep 1, 2025', amount: '$49.00', status: 'Refunded'},
              ].map((inv) => (
                <TR key={inv.id}>
                  <TD>
                    <span className="flex items-center gap-1 font-mono text-xs">
                      {inv.id}
                      <CopyButton value={inv.id} aria-label={`Copy ${inv.id}`} />
                    </span>
                  </TD>
                  <TD className="text-sm text-fg-muted">{inv.date}</TD>
                  <TD className="text-sm tabular-nums">{inv.amount}</TD>
                  <TD>
                    <Badge tone={inv.status === 'Paid' ? 'success' : 'neutral'}>{inv.status}</Badge>
                  </TD>
                  <TD>
                    <Button variant="ghost" size="sm">PDF</Button>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
