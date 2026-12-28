import {PageHeader} from '@dovetail/blocks';
import {
  Badge,
  Button,
  Card,
  CopyButton,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
  UsageMeter,
  cn,
} from '@dovetail/ui';

export interface DashboardBillingProps {
  className?: string;
}

const INVOICES = [
  {id: 'INV-2026-012', date: 'Dec 1, 2026', amount: '$280.00', status: 'Paid', tone: 'success' as const},
  {id: 'INV-2026-011', date: 'Nov 1, 2026', amount: '$280.00', status: 'Paid', tone: 'success' as const},
  {id: 'INV-2026-010', date: 'Oct 1, 2026', amount: '$252.00', status: 'Paid', tone: 'success' as const},
  {id: 'INV-2026-009', date: 'Sep 1, 2026', amount: '$252.00', status: 'Refunded', tone: 'neutral' as const},
  {id: 'INV-2027-001', date: 'Jan 1, 2027', amount: '$280.00', status: 'Upcoming', tone: 'info' as const},
];

/** Billing page — current plan, payment method, detailed usage meters,
 *  invoice history. */
export function DashboardBilling({className}: DashboardBillingProps) {
  return (
    <div className={cn('@container flex flex-col gap-6 p-4 sm:p-6', className)}>
      <PageHeader
        title="Billing"
        description="Plan, payment method, and invoice history."
      />

      <div className="grid grid-cols-1 gap-4 @4xl:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-4">
          <Card className="flex flex-col gap-4 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-fg">Pro plan</h2>
                  <Badge tone="accent">Current</Badge>
                </div>
                <span className="text-md text-fg-muted">
                  $20 per seat/month — renews Jan 1, 2027
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary" size="sm">Change plan</Button>
                <Button variant="ghost" size="sm">Cancel</Button>
              </div>
            </div>
            <div className="flex flex-col gap-3 border-t border-border-soft pt-4">
              <UsageMeter
                label="Seats"
                value={14}
                max={20}
                action={<Button size="sm" variant="ghost" className="h-7 px-2 text-xs">Add seats</Button>}
              />
              <UsageMeter label="Storage" value={7.2} max={10} unit="GB" />
              <UsageMeter label="Projects" value={9} max={25} />
            </div>
          </Card>

          <Card className="p-0">
            <div className="flex items-center justify-between px-4 pt-4">
              <h2 className="text-md font-semibold text-fg">Invoices</h2>
              <Button variant="ghost" size="sm">Download all</Button>
            </div>
            <Table className="mt-3 rounded-none border-0">
              <THead>
                <TR>
                  <TH>Invoice</TH>
                  <TH>Amount</TH>
                  <TH>Status</TH>
                  <TH className="text-right">Date</TH>
                </TR>
              </THead>
              <TBody>
                {INVOICES.map((invoice) => (
                  <TR key={invoice.id}>
                    <TD>
                      <span className="flex items-center gap-1.5 font-medium text-fg">
                        {invoice.id}
                        <CopyButton size="sm" variant="ghost" value={invoice.id} aria-label={`Copy ${invoice.id}`} />
                      </span>
                    </TD>
                    <TD className="tabular-nums">{invoice.amount}</TD>
                    <TD>
                      <Badge tone={invoice.tone}>{invoice.status}</Badge>
                    </TD>
                    <TD className="whitespace-nowrap text-right text-sm tabular-nums text-fg-muted">{invoice.date}</TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          <Card className="flex flex-col gap-3 p-4">
            <h2 className="text-md font-semibold text-fg">Payment method</h2>
            <div className="flex items-center gap-3 rounded-lg border border-border bg-subtle p-3">
              <svg width="34" height="24" viewBox="0 0 34 24" fill="none" aria-hidden="true" className="shrink-0 rounded-sm">
                <rect width="34" height="24" rx="3" className="fill-fg" />
                <rect x="4" y="7" width="26" height="3" className="fill-bg" />
                <rect x="4" y="14" width="10" height="2.5" className="fill-bg" opacity="0.7" />
              </svg>
              <div className="flex min-w-0 flex-col">
                <span className="text-md font-medium tabular-nums text-fg">Visa ending in 4242</span>
                <span className="text-xs text-fg-subtle">Expires 04 / 2028</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="secondary">Update</Button>
              <Button size="sm" variant="ghost">Remove</Button>
            </div>
          </Card>

          <Card className="flex flex-col gap-3 p-4">
            <h2 className="text-md font-semibold text-fg">Billing contact</h2>
            <div className="flex flex-col gap-0.5">
              <span className="text-md font-medium text-fg">Bobby Singer</span>
              <span className="text-sm text-fg-muted">billing@acme.com</span>
            </div>
            <p className="text-sm text-fg-muted">
              Invoices and receipts go to this address.
            </p>
            <div>
              <Button size="sm" variant="ghost">Change contact</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
