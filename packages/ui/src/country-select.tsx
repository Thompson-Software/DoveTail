import {useMemo} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Combobox} from './combobox';
import {COUNTRIES} from './country-data';

export interface CountrySelectProps {
  /** ISO alpha-2 code of the selected country. */
  value?: string;
  defaultValue?: string;
  /** Fires with the ISO code. */
  onChange?: (iso2: string) => void;
  placeholder?: string;
  /** Restrict the list to these ISO codes — e.g. shipping regions. */
  only?: string[];
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Country combobox — baked-in ISO data with flag glyphs and dial-code
 *  search keywords. Selects by alpha-2 code. */
export function CountrySelect({
  value,
  defaultValue,
  onChange,
  placeholder = 'Country…',
  only,
  disabled,
  'aria-label': ariaLabel = 'Country',
  className,
}: CountrySelectProps) {
  const options = useMemo(() => {
    const pool = only ? COUNTRIES.filter((c) => only.includes(c.iso2)) : COUNTRIES;
    return pool.map((c) => ({
      value: c.iso2,
      text: c.name,
      keywords: `${c.name} +${c.dial} ${c.iso2}`,
      icon: (
        <span aria-hidden="true" className="text-md leading-none">
          {c.flag}
        </span>
      ),
      label: (
        <span className="flex min-w-0 flex-1 items-center justify-between gap-2">
          <span className="truncate">{c.name}</span>
          <span className="shrink-0 text-xs tabular-nums text-fg-subtle">+{c.dial}</span>
        </span>
      ),
    }));
  }, [only]);

  return (
    <Combobox
      options={options}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      placeholder={placeholder}
      emptyMessage="No matching country."
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(className)}
    />
  );
}
