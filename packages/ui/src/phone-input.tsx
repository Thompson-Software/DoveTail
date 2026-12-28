import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {CountrySelect} from './country-select';
import {findCountry} from './country-data';

export interface PhoneValue {
  /** ISO alpha-2 country code driving the dial prefix. */
  country: string;
  /** National digits only — no prefix, no formatting. */
  national: string;
}

export interface PhoneInputProps {
  value?: PhoneValue;
  defaultValue?: PhoneValue;
  onChange?: (value: PhoneValue) => void;
  label?: ReactNode;
  disabled?: boolean;
  className?: string;
}

function formatNational(digits: string): string {
  const d = digits.replace(/\D/g, '').slice(0, 15);
  const groups: string[] = [];
  let i = 0;
  while (i < d.length) {
    const size = i === 0 ? 3 : 3;
    groups.push(d.slice(i, i + size));
    i += size;
  }
  return groups.join(' ');
}

/** Country prefix + national number entry. Compose E.164 yourself:
 *  `+${dial}${national}` — both pieces are plain data in the value. */
export function PhoneInput({value, defaultValue, onChange, label, disabled, className}: PhoneInputProps) {
  const [internal, setInternal] = useState<PhoneValue>(defaultValue ?? {country: 'US', national: ''});
  const current = value ?? internal;
  const country = findCountry(current.country);

  const commit = (patch: Partial<PhoneValue>) => {
    const next = {...current, ...patch};
    setInternal(next);
    onChange?.(next);
  };

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && <span className="text-sm font-medium text-fg">{label}</span>}
      <div className="flex items-start gap-2">
        <CountrySelect
          value={current.country}
          onChange={(iso2) => commit({country: iso2})}
          disabled={disabled}
          aria-label="Country"
          className="w-36 shrink-0"
        />
        <div className="flex min-w-0 flex-1 items-center rounded-md border border-border bg-surface transition-shadow focus-within:ring-2 focus-within:ring-accent">
          <span className="shrink-0 select-none pl-3 text-md tabular-nums text-fg-muted">+{country?.dial ?? '1'}</span>
          <input
            inputMode="tel"
            autoComplete="tel-national"
            aria-label="Phone number"
            placeholder="555 123 4567"
            disabled={disabled}
            value={formatNational(current.national)}
            onChange={(e) => commit({national: e.target.value.replace(/\D/g, '')})}
            className="w-full min-w-0 bg-transparent px-2 py-2 text-md tabular-nums text-fg placeholder:text-fg-subtle focus:outline-none disabled:cursor-not-allowed"
          />
        </div>
      </div>
    </div>
  );
}
