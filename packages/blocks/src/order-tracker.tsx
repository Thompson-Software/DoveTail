import type {ReactNode} from 'react';
import {Badge, Card, Stepper, Timeline, cn} from '@dovetail/ui';

export interface OrderTrackerEvent {
  id: string;
  title: ReactNode;
  time?: ReactNode;
  tone?: 'accent' | 'success' | 'warning' | 'danger' | 'neutral';
}

export interface OrderTrackerProps {
  /** Order identifier shown in the header. */
  orderId: string;
  /** Placed/date line under the id. */
  placed?: ReactNode;
  total?: ReactNode;
  /** Fulfilment steps — defaults to the standard e-commerce ladder. */
  steps?: string[];
  /** Index of the current step (0-based). */
  current: number;
  /** Expected delivery line — rendered as an accent badge. */
  estimate?: ReactNode;
  /** Scan/carrier events — rendered as a timeline under the stepper. */
  events?: OrderTrackerEvent[];
  className?: string;
}

const DEFAULT_STEPS = ['Ordered', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];

/** Order tracker — fulfilment stepper over a carrier-event timeline, with
 *  order meta in the header. Composes `Stepper` and `Timeline`. */
export function OrderTracker({
  orderId,
  placed,
  total,
  steps = DEFAULT_STEPS,
  current,
  estimate,
  events = [],
  className,
}: OrderTrackerProps) {
  return (
    <Card className={cn('flex flex-col gap-6 p-5 sm:p-6', className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h2 className="m-0 text-lg font-semibold text-fg">Order {orderId}</h2>
          {(placed || total) && (
            <span className="text-sm text-fg-muted">
              {[placed, total].filter(Boolean).join(' — ')}
            </span>
          )}
        </div>
        {estimate && <Badge tone="accent">{estimate}</Badge>}
      </div>

      <Stepper
        steps={steps.map((label, i) => ({id: String(i), label}))}
        current={current}
      />

      {events.length > 0 && (
        <div className="border-t border-border-soft pt-4">
          <h3 className="m-0 pb-3 text-sm font-medium text-fg-muted">Tracking history</h3>
          <Timeline items={events} />
        </div>
      )}
    </Card>
  );
}
