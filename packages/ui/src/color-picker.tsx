import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface ColorPickerProps {
  /** Current color — hex string or a var(--dt-*) token reference. */
  value?: string;
  defaultValue?: string;
  onChange?: (color: string) => void;
  /** Swatch palette — defaults to the six series hues plus neutrals.
   *  Pass hex strings or var() token references. */
  colors?: string[];
  label?: ReactNode;
  className?: string;
}

const DEFAULT_COLORS = [
  'var(--dt-series-1)',
  'var(--dt-series-2)',
  'var(--dt-series-3)',
  'var(--dt-series-4)',
  'var(--dt-series-5)',
  'var(--dt-series-6)',
  'var(--dt-accent)',
  'var(--dt-info)',
  'var(--dt-success)',
  'var(--dt-warning)',
  'var(--dt-danger)',
  'var(--dt-fg-muted)',
];

function isValidHex(s: string): boolean {
  return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(s.trim());
}

/** Swatch grid plus hex field — color picking for consumer-side palettes.
 *  Values are plain strings: hex for painting, token references for tokens. */
export function ColorPicker({value, defaultValue, onChange, colors = DEFAULT_COLORS, label, className}: ColorPickerProps) {
  const [internal, setInternal] = useState(defaultValue ?? '');
  const current = value ?? internal;
  const [draft, setDraft] = useState<string | null>(null);

  const commit = (color: string) => {
    setInternal(color);
    onChange?.(color);
    setDraft(null);
  };

  const inputValue = draft ?? current;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label && <span className="text-sm font-medium text-fg">{label}</span>}
      <div className="grid grid-cols-6 gap-1.5">
        {colors.map((color) => {
          const selected = current === color;
          return (
            <button
              key={color}
              type="button"
              aria-label={`Choose color ${color}`}
              aria-pressed={selected}
              onClick={() => commit(color)}
              className={cn(
                'aspect-square w-full cursor-pointer rounded-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-safe:hover:scale-105 motion-reduce:transition-none',
                selected && 'ring-2 ring-accent ring-offset-2 ring-offset-surface',
              )}
              style={{background: color}}
            />
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="size-8 shrink-0 rounded-md border border-border"
          style={{background: inputValue && (isValidHex(inputValue) || inputValue.startsWith('var(') || inputValue.startsWith('--')) ? inputValue : 'transparent'}}
        />
        <input
          value={inputValue}
          onChange={(e) => {
            const next = e.target.value;
            setDraft(next);
            if (isValidHex(next) || colors.includes(next)) commit(next);
          }}
          onBlur={() => setDraft(null)}
          placeholder="#000000 or var(--dt-…)"
          aria-label="Color value"
          className={cn(
            'w-full rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-sm text-fg transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          )}
        />
      </div>
    </div>
  );
}
