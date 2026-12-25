import {useState} from 'react';
import {cn} from './cn';

export interface JsonViewerProps {
  data: unknown;
  /** Depth levels expanded initially. */
  defaultExpandedDepth?: number;
  className?: string;
}

function Row({keyName, value, depth, defaultExpandedDepth}: {
  keyName?: string;
  value: unknown;
  depth: number;
  defaultExpandedDepth: number;
}) {
  const [open, setOpen] = useState(depth < defaultExpandedDepth);
  const isObj = value !== null && typeof value === 'object';
  const entries = isObj ? Object.entries(value as object) : [];
  const isArr = Array.isArray(value);

  const primitive = (v: unknown) => {
    if (typeof v === 'string') return <span className="text-success-text">"{v}"</span>;
    if (typeof v === 'number') return <span className="text-info-text">{String(v)}</span>;
    if (typeof v === 'boolean') return <span className="text-warning-text">{String(v)}</span>;
    if (v === null) return <span className="text-fg-subtle">null</span>;
    return <span>{String(v)}</span>;
  };

  if (!isObj) {
    return (
      <div className="flex gap-1.5" style={{paddingLeft: depth * 16}}>
        {keyName != null && <span className="text-accent-text">"{keyName}"</span>}
        {keyName != null && <span className="text-fg-subtle">:</span>}
        {primitive(value)}
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex min-h-6 cursor-pointer items-center gap-1.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        style={{paddingLeft: depth * 16}}>
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true"
          className={cn('text-fg-subtle transition-transform motion-reduce:transition-none', open && 'rotate-90')}>
          <path d="M2.5 1l3.5 3-3.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {keyName != null && <span className="text-accent-text">"{keyName}"</span>}
        {keyName != null && <span className="text-fg-subtle">:</span>}
        <span className="text-fg-subtle">
          {isArr ? '[' : '{'}{!open && ` ${entries.length} ${isArr ? 'items' : 'keys'} `}{isArr ? ']' : '}'}
        </span>
      </button>
      {open && (
        <div>
          {entries.map(([k, v]) => (
            <Row key={k} keyName={isArr ? undefined : k} value={v} depth={depth + 1} defaultExpandedDepth={defaultExpandedDepth} />
          ))}
        </div>
      )}
    </div>
  );
}

/** Collapsible JSON tree — API responses, webhook payloads, debug panels. */
export function JsonViewer({data, defaultExpandedDepth = 1, className}: JsonViewerProps) {
  return (
    <div className={cn('overflow-x-auto rounded-lg border border-border bg-subtle p-3 font-mono text-xs leading-relaxed text-fg', className)}>
      <Row value={data} depth={0} defaultExpandedDepth={defaultExpandedDepth} />
    </div>
  );
}
