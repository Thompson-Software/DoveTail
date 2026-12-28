import {cn} from './cn';

/**
 * The canonical text-field chrome, shared by every input-family component —
 * Input, Textarea, Select, SearchInput, Combobox, chip containers, grid
 * editors. One definition so the family cannot drift: same surface, border,
 * placeholder ink, motion behavior, and disabled treatment everywhere.
 *
 * Sizing is composed separately (inputSizes, or custom dense geometry for
 * embedded fields) — what must never vary is the chrome. Directional padding
 * overrides for icons are safe to append: the cascade orders directional
 * utilities after the size shorthands, and cn() resolves true conflicts.
 */
export const inputBase =
  'rounded-md border border-border bg-surface text-fg ' +
  'placeholder:text-fg-subtle transition motion-reduce:transition-none ' +
  'disabled:cursor-not-allowed disabled:opacity-60';

/** Focus ring for a focusable field itself. */
export const inputFocus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';

/** Ring variant for container elements that delegate focus to an inner
 *  control — chip boxes, card-input frames, composers. */
export const inputFocusWithin =
  'focus-within:outline-none focus-within:ring-2 focus-within:ring-accent';

export const inputSizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-md',
  lg: 'h-12 px-5 text-lg',
} as const;

export type InputSize = keyof typeof inputSizes;

/** The full canonical field: chrome + focus ring + width + size + border
 *  state. Components with inner adornments append padding overrides. */
export function inputClasses({size = 'md', error = false}: {size?: InputSize; error?: boolean} = {}) {
  return cn(inputBase, inputFocus, 'w-full', inputSizes[size], error && 'border-danger');
}
