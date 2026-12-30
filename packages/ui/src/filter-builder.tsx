import {useState} from 'react';
import type {ReactNode, SelectHTMLAttributes} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus} from './input-styles';
import {Button} from './button';
import {IconButton} from './icon-button';
import {SegmentedControl} from './segmented-control';

export interface FilterField {
  key: string;
  label: ReactNode;
  /** Type drives operators and the value input — text is the default. */
  type?: 'text' | 'number' | 'choice' | 'date';
  /** For choice fields — the allowed values. */
  options?: {value: string; label: ReactNode}[];
}

export interface FilterRule {
  id: string;
  field: string;
  operator: string;
  value: string;
}

export interface FilterBuilderProps {
  fields: FilterField[];
  rules?: FilterRule[];
  defaultRules?: FilterRule[];
  onChange?: (rules: FilterRule[]) => void;
  /** and/or logic — controlled pair with logicChange. */
  logic?: 'and' | 'or';
  defaultLogic?: 'and' | 'or';
  onLogicChange?: (logic: 'and' | 'or') => void;
  className?: string;
}

const OPERATORS: Record<NonNullable<FilterField['type']>, {value: string; label: string}[]> = {
  text: [
    {value: 'contains', label: 'contains'},
    {value: 'not-contains', label: "doesn't contain"},
    {value: 'equals', label: 'equals'},
    {value: 'starts-with', label: 'starts with'},
    {value: 'empty', label: 'is empty'},
  ],
  number: [
    {value: 'eq', label: '='},
    {value: 'gt', label: '>'},
    {value: 'lt', label: '<'},
    {value: 'gte', label: '≥'},
    {value: 'lte', label: '≤'},
  ],
  choice: [
    {value: 'is', label: 'is'},
    {value: 'is-not', label: 'is not'},
  ],
  date: [
    {value: 'before', label: 'before'},
    {value: 'after', label: 'after'},
    {value: 'on', label: 'on'},
  ],
};

const fieldCls = cn(
  inputBase,
  inputFocus,
  'h-8 px-2 text-sm',
);

// Same construction as Select: appearance-none plus room for the chevron.
const selectCls = cn(
  inputBase,
  inputFocus,
  'h-8 appearance-none pl-2 pr-7 text-sm',
);

function DenseSelect({className, children, ...rest}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className="relative inline-flex items-center">
      <select {...rest} className={cn(selectCls, className)}>
        {children}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-1.5 flex items-center text-fg-subtle">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </span>
    </span>
  );
}

let counter = 0;
const nextId = () => `rule-${++counter}`;

/** Rule rows — field, operator, value — plus and/or logic. Emits structured
 *  rules; turning them into a query is the consumer's job. */
export function FilterBuilder({
  fields,
  rules,
  defaultRules = [],
  onChange,
  logic,
  defaultLogic = 'and',
  onLogicChange,
  className,
}: FilterBuilderProps) {
  const [internalRules, setInternalRules] = useState<FilterRule[]>(defaultRules);
  const [internalLogic, setInternalLogic] = useState<'and' | 'or'>(defaultLogic);
  const current = rules ?? internalRules;
  const currentLogic = logic ?? internalLogic;

  const commit = (next: FilterRule[]) => {
    setInternalRules(next);
    onChange?.(next);
  };
  const commitLogic = (next: 'and' | 'or') => {
    setInternalLogic(next);
    onLogicChange?.(next);
  };

  const fieldOf = (key: string) => fields.find((f) => f.key === key);

  const addRule = () => {
    const field = fields[0];
    if (!field) return;
    commit([...current, {id: nextId(), field: field.key, operator: OPERATORS[field.type ?? 'text'][0].value, value: ''}]);
  };

  const updateRule = (id: string, patch: Partial<FilterRule>) => {
    commit(
      current.map((r) => {
        if (r.id !== id) return r;
        const merged = {...r, ...patch};
        // field switch resets operator + value to the new field's grammar
        if (patch.field && patch.field !== r.field) {
          const f = fieldOf(patch.field);
          merged.operator = OPERATORS[f?.type ?? 'text'][0].value;
          merged.value = '';
        }
        return merged;
      }),
    );
  };

  const valueless = (op: string) => op === 'empty';

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {current.length > 1 && (
        <SegmentedControl
          size="sm"
          aria-label="Match logic"
          options={[
            {value: 'and', label: 'Match all'},
            {value: 'or', label: 'Match any'},
          ]}
          value={currentLogic}
          onChange={(v) => commitLogic(v as 'and' | 'or')}
        />
      )}
      {current.length === 0 && (
        <p className="text-sm text-fg-muted">No rules yet — everything matches.</p>
      )}
      {current.map((rule, i) => {
        const field = fieldOf(rule.field);
        const type = field?.type ?? 'text';
        const operators = OPERATORS[type];
        return (
          <div key={rule.id} className="flex flex-wrap items-center gap-1.5">
            <span className="w-10 shrink-0 text-xs font-medium text-fg-subtle">
              {i === 0 ? 'Where' : currentLogic === 'and' ? 'and' : 'or'}
            </span>
            <DenseSelect
              aria-label="Field"
              value={rule.field}
              onChange={(e) => updateRule(rule.id, {field: e.target.value})}>
              {fields.map((f) => (
                <option key={f.key} value={f.key}>
                  {f.label}
                </option>
              ))}
            </DenseSelect>
            <DenseSelect
              aria-label="Operator"
              value={rule.operator}
              onChange={(e) => updateRule(rule.id, {operator: e.target.value})}>
              {operators.map((op) => (
                <option key={op.value} value={op.value}>
                  {op.label}
                </option>
              ))}
            </DenseSelect>
            {!valueless(rule.operator) &&
              (type === 'choice' && field?.options ? (
                <DenseSelect
                  aria-label="Value"
                  value={rule.value}
                  onChange={(e) => updateRule(rule.id, {value: e.target.value})}>
                  <option value="">—</option>
                  {field.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </DenseSelect>
              ) : (
                <input
                  aria-label="Value"
                  type={type === 'number' ? 'number' : type === 'date' ? 'date' : 'text'}
                  value={rule.value}
                  onChange={(e) => updateRule(rule.id, {value: e.target.value})}
                  className={cn(fieldCls, 'min-w-28 flex-1', type === 'number' && '[appearance:textfield] [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden')}
                />
              ))}
            <IconButton
              aria-label="Remove rule"
              size="sm"
              variant="ghost"
              onClick={() => commit(current.filter((r) => r.id !== rule.id))}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </IconButton>
          </div>
        );
      })}
      <div>
        <Button variant="ghost" size="sm" onClick={addRule} disabled={fields.length === 0}>
          + Add rule
        </Button>
      </div>
    </div>
  );
}
