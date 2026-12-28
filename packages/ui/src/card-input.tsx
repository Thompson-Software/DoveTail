import {useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'discover' | 'unionpay' | 'unknown';

export interface CardValue {
  number: string;
  expiry: string;
  cvc: string;
}

export interface CardInputProps {
  value?: CardValue;
  defaultValue?: CardValue;
  onChange?: (value: CardValue) => void;
  /** Fires whenever the detected brand changes. */
  onBrand?: (brand: CardBrand | null) => void;
  label?: ReactNode;
  disabled?: boolean;
  className?: string;
}

/** Brand detection from leading digits — formatting only, never payment logic. */
export function detectCardBrand(digits: string): CardBrand | null {
  if (!digits) return null;
  if (/^4/.test(digits)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'mastercard';
  if (/^3[47]/.test(digits)) return 'amex';
  if (/^6(011|5)/.test(digits)) return 'discover';
  if (/^62/.test(digits)) return 'unionpay';
  return digits.length >= 2 ? 'unknown' : null;
}

function formatNumber(digits: string, amex: boolean): string {
  const clean = digits.replace(/\D/g, '').slice(0, amex ? 15 : 19);
  if (amex) return clean.replace(/(\d{4})(\d{0,6})(\d{0,5})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' '));
  return clean.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(digits: string): string {
  const clean = digits.replace(/\D/g, '').slice(0, 4);
  if (clean.length <= 2) return clean;
  return `${clean.slice(0, 2)}/${clean.slice(2)}`;
}

const field = cn(
  'w-full bg-transparent py-2 text-md tabular-nums text-fg placeholder:text-fg-subtle',
  'focus:outline-none disabled:cursor-not-allowed',
);

const brandLabels: Record<CardBrand, string> = {
  visa: 'VISA',
  mastercard: 'MC',
  amex: 'AMEX',
  discover: 'DISC',
  unionpay: 'UP',
  unknown: 'CARD',
};

/** Payment card entry — number, expiry, CVC with brand detection. Formatting
 *  UI only: never touches a payment API. */
export function CardInput({value, defaultValue, onChange, onBrand, label, disabled, className}: CardInputProps) {
  const [internal, setInternal] = useState<CardValue>(defaultValue ?? {number: '', expiry: '', cvc: ''});
  const current = value ?? internal;
  const expiryRef = useRef<HTMLInputElement>(null);
  const cvcRef = useRef<HTMLInputElement>(null);

  const digits = current.number.replace(/\D/g, '');
  const brand = detectCardBrand(digits);
  const lastBrand = useRef<CardBrand | null>(null);

  const commit = (patch: Partial<CardValue>) => {
    const next = {...current, ...patch};
    setInternal(next);
    onChange?.(next);
    const b = detectCardBrand(next.number.replace(/\D/g, ''));
    if (b !== lastBrand.current) {
      lastBrand.current = b;
      onBrand?.(b);
    }
  };

  const amex = brand === 'amex';

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && <span className="text-sm font-medium text-fg">{label}</span>}
      <div
        className={cn(
          'rounded-md border border-border bg-surface transition-shadow',
          'focus-within:ring-2 focus-within:ring-accent',
          disabled && 'opacity-60',
        )}>
        <div className="relative">
          <input
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="Card number"
            aria-label="Card number"
            disabled={disabled}
            value={formatNumber(digits, amex)}
            onChange={(e) => {
              commit({number: e.target.value.replace(/\D/g, '')});
              const nextLen = formatNumber(e.target.value.replace(/\D/g, ''), amex).length;
              if (nextLen >= (amex ? 17 : 19)) expiryRef.current?.focus();
            }}
            className={cn(field, 'px-3 pr-16')}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-sm bg-muted px-1.5 py-0.5 font-mono text-xs font-bold tracking-wide text-fg-muted">
            {brand ? brandLabels[brand] : '····'}
          </span>
        </div>
        <div className="grid grid-cols-2 divide-x divide-border-soft border-t border-border-soft">
          <input
            ref={expiryRef}
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/YY"
            aria-label="Expiry"
            disabled={disabled}
            value={formatExpiry(current.expiry.replace(/\D/g, ''))}
            onChange={(e) => {
              commit({expiry: e.target.value.replace(/\D/g, '')});
              if (formatExpiry(e.target.value.replace(/\D/g, '')).length >= 5) cvcRef.current?.focus();
            }}
            className={cn(field, 'px-3')}
          />
          <input
            ref={cvcRef}
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder="CVC"
            aria-label="Security code"
            disabled={disabled}
            value={current.cvc.replace(/\D/g, '').slice(0, amex ? 4 : 3)}
            onChange={(e) => commit({cvc: e.target.value.replace(/\D/g, '')})}
            className={cn(field, 'px-3')}
          />
        </div>
      </div>
      <span className="text-xs text-fg-subtle">Test numbers only — never paste a real card anywhere you would not trust.</span>
    </div>
  );
}
