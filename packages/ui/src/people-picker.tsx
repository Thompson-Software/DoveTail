import {useMemo} from 'react';
import type {ReactNode} from 'react';
import {Avatar} from './avatar';
import {MultiSelect} from './multi-select';

export interface Person {
  id: string;
  name: string;
  /** Secondary line / search keywords — typically email. */
  email?: string;
  /** Avatar image URL — falls back to initials. */
  src?: string;
  disabled?: boolean;
}

export interface PeoplePickerProps {
  people: Person[];
  /** Selected person ids. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (ids: string[]) => void;
  placeholder?: string;
  emptyMessage?: ReactNode;
  maxChips?: number;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Avatar-bearing multi combobox — assignees, invitees, watchers.
 *  Composes MultiSelect with people-shaped options. */
export function PeoplePicker({
  people,
  value,
  defaultValue,
  onChange,
  placeholder = 'Add people…',
  emptyMessage = 'No matches.',
  maxChips = 3,
  disabled,
  'aria-label': ariaLabel = 'People',
  className,
}: PeoplePickerProps) {
  const options = useMemo(
    () =>
      people.map((p) => ({
        value: p.id,
        keywords: [p.email, p.name].filter(Boolean).join(' '),
        disabled: p.disabled,
        icon: <Avatar size="sm" name={p.name} src={p.src} />,
        label: (
          <span className="flex min-w-0 flex-col">
            <span className="truncate">{p.name}</span>
            {p.email && <span className="truncate text-xs text-fg-subtle">{p.email}</span>}
          </span>
        ),
      })),
    [people],
  );

  return (
    <MultiSelect
      options={options}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      placeholder={placeholder}
      emptyMessage={emptyMessage}
      maxChips={maxChips}
      renderChip={(opt) => {
        const person = people.find((p) => p.id === opt.value);
        return person?.name ?? opt.label;
      }}
      disabled={disabled}
      aria-label={ariaLabel}
      className={className}
    />
  );
}
