import {useState} from 'react';
import {cn} from './cn';

export interface ColorSwatchProps {
  colors: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (color: string) => void;
  /** Swatch diameter in px. */
  size?: number;
  'aria-label'?: string;
  className?: string;
}

/** Row of color dots — single selection with a ring. */
export function ColorSwatch({colors, value, defaultValue, onChange, size = 24, 'aria-label': ariaLabel = 'Color', className}: ColorSwatchProps) {
  const [internal, setInternal] = useState(defaultValue ?? colors[0]);
  const current = value ?? internal;

  return (
    <div role="radiogroup" aria-label={ariaLabel} className={cn('flex flex-wrap items-center gap-2', className)}>
      {colors.map((color) => {
        const selected = color === current;
        return (
          <button
            key={color}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={color}
            onClick={() => { setInternal(color); onChange?.(color); }}
            style={{backgroundColor: color, width: size, height: size}}
            className={cn(
              'shrink-0 cursor-pointer rounded-full transition-transform motion-reduce:transition-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
              selected && 'ring-2 ring-accent ring-offset-2 ring-offset-bg',
            )}
          />
        );
      })}
    </div>
  );
}
