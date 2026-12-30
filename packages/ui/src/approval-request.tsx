import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Badge} from './badge';
import {Button} from './button';
import {Checkbox} from './checkbox';

export type ApprovalRisk = 'low' | 'medium' | 'high';

export interface ApprovalParam {
  label: ReactNode;
  value: ReactNode;
}

const riskMeta: Record<ApprovalRisk, {tone: 'neutral' | 'warning' | 'danger'; label: string}> = {
  low: {tone: 'neutral', label: 'Low risk'},
  medium: {tone: 'warning', label: 'Medium risk'},
  high: {tone: 'danger', label: 'High risk'},
};

export interface ApprovalRequestProps {
  /** The proposed action, e.g. "Delete the staging database". */
  action: ReactNode;
  /** Who or what is asking — agent name, pipeline. */
  requester?: ReactNode;
  /** Action parameters laid out for review. */
  params?: ApprovalParam[];
  risk?: ApprovalRisk;
  /** Deadline note, e.g. "expires in 4m". */
  expiresIn?: ReactNode;
  /** Show a "remember for this session" checkbox. */
  allowRemember?: boolean;
  onRememberChange?: (checked: boolean) => void;
  approveLabel?: ReactNode;
  denyLabel?: ReactNode;
  /** Disables both actions and spins the approve button. */
  pending?: boolean;
  onApprove?: () => void;
  onDeny?: () => void;
  className?: string;
}

function ShieldIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M8 1.8 13.5 4v4c0 3.2-2.3 5.6-5.5 6.2-3.2-.6-5.5-3-5.5-6.2V4L8 1.8Z" />
      <path d="m6 8 1.5 1.5L10.5 6.5" />
    </svg>
  );
}

/** Proposed agent action awaiting a human — parameters laid out, approve or
 *  deny, optional "remember for this session". */
export function ApprovalRequest({
  action,
  requester,
  params,
  risk,
  expiresIn,
  allowRemember = false,
  onRememberChange,
  approveLabel = 'Approve',
  denyLabel = 'Deny',
  pending = false,
  onApprove,
  onDeny,
  className,
}: ApprovalRequestProps) {
  const [remembered, setRemembered] = useState(false);
  const riskInfo = risk ? riskMeta[risk] : null;

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-surface', className)}>
      <div className="flex items-center gap-2 border-b border-border-soft bg-warning-soft/50 px-4 py-2.5">
        <span className="flex size-6 items-center justify-center rounded-md bg-warning-soft text-warning-text">
          <ShieldIcon />
        </span>
        <span className="text-sm font-medium text-fg">Approval needed</span>
        <span className="ml-auto flex items-center gap-2">
          {riskInfo && (
            <Badge tone={riskInfo.tone} size="sm">
              {riskInfo.label}
            </Badge>
          )}
          {expiresIn && <span className="text-xs text-fg-muted">{expiresIn}</span>}
        </span>
      </div>
      <div className="flex flex-col gap-3 px-4 py-3.5">
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-fg">{action}</span>
          {requester && <span className="text-xs text-fg-muted">Requested by {requester}</span>}
        </div>
        {params && params.length > 0 && (
          <dl className="flex flex-col divide-y divide-border-soft rounded-md border border-border-soft">
            {params.map((param, i) => (
              <div key={i} className="flex items-baseline justify-between gap-4 px-3 py-1.5">
                <dt className="shrink-0 text-xs text-fg-subtle">{param.label}</dt>
                <dd className="truncate text-right font-mono text-xs text-fg">{param.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {allowRemember ? (
            <Checkbox
              label="Remember for this session"
              checked={remembered}
              disabled={pending}
              onChange={(e) => {
                setRemembered(e.target.checked);
                onRememberChange?.(e.target.checked);
              }}
            />
          ) : (
            <span />
          )}
          <span className="flex items-center gap-2">
            <Button type="button" variant="secondary" onClick={onDeny} disabled={pending}>
              {denyLabel}
            </Button>
            <Button type="button" onClick={onApprove} loading={pending}>
              {approveLabel}
            </Button>
          </span>
        </div>
      </div>
    </div>
  );
}
