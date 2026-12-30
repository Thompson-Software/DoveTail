import type {ReactNode} from 'react';
import {cn} from './cn';
import {Avatar} from './avatar';

export interface OrgNode {
  id: string;
  name: string;
  /** Role or title line under the name. */
  title?: ReactNode;
  src?: string;
  /** Reports — recursive. */
  children?: OrgNode[];
}

export interface OrgChartProps {
  root: OrgNode;
  /** Fires with the node when a card is clicked — omit for a static chart. */
  onSelect?: (node: OrgNode) => void;
  className?: string;
}

/* Connector geometry lives in a scoped style block — the elbow lines are
   structural pseudo-elements, not visual values; the only color involved
   resolves to var(--dt-border). */
const CONNECTOR_CSS = `
.dt-org ul { display: flex; justify-content: center; padding-top: 20px; position: relative; margin: 0; padding-left: 0; list-style: none; }
.dt-org > ul { padding-top: 0; }
.dt-org li { display: flex; flex-direction: column; align-items: center; position: relative; padding: 20px 6px 0; list-style: none; }
.dt-org li::before, .dt-org li::after { content: ''; position: absolute; top: 0; width: 50%; height: 20px; border-top: 1.5px solid var(--dt-border); }
.dt-org li::before { right: 50%; }
.dt-org li::after { left: 50%; border-left: 1.5px solid var(--dt-border); }
.dt-org li:only-child::before, .dt-org li:only-child::after { border-top: none; }
.dt-org > ul > li::before, .dt-org > ul > li::after { display: none; }
.dt-org > ul > li { padding-top: 0; }
.dt-org li:only-child { padding-top: 20px; }
.dt-org li:first-child::before { border-top: none; }
.dt-org li:last-child::after { border-left: none; border-top: none; }
.dt-org li:first-child::after { border-radius: 0; }
.dt-org ul::before { content: ''; position: absolute; top: 0; left: 50%; width: 0; height: 20px; border-left: 1.5px solid var(--dt-border); }
.dt-org > ul::before { content: none; border-left: none; }
`;

function Node({node, onSelect, depth}: {node: OrgNode; onSelect?: (n: OrgNode) => void; depth: number}) {
  const card = (
    <>
      <Avatar size="sm" name={node.name} src={node.src} />
      <span className="mt-1.5 max-w-28 truncate text-center text-sm font-medium text-fg">{node.name}</span>
      {node.title && <span className="max-w-28 truncate text-center text-xs text-fg-subtle">{node.title}</span>}
    </>
  );
  return (
    <li>
      {onSelect ? (
        <button
          type="button"
          onClick={() => onSelect(node)}
          className="flex cursor-pointer flex-col items-center rounded-lg border border-border bg-surface px-3 py-2.5 transition-shadow hover:shadow-overlay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          {card}
        </button>
      ) : (
        <div className="flex flex-col items-center rounded-lg border border-border bg-surface px-3 py-2.5">{card}</div>
      )}
      {node.children && node.children.length > 0 && (
        <ul>
          {node.children.map((child) => (
            <Node key={child.id} node={child} onSelect={onSelect} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

/** Reporting-line tree — recursive card layout with elbow connectors,
 *  composing Avatar. Scrolls horizontally when the tree outgrows the surface. */
export function OrgChart({root, onSelect, className}: OrgChartProps) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <style>{CONNECTOR_CSS}</style>
      <div className="dt-org w-max min-w-full pb-2 pt-1">
        <ul>
          <Node node={root} onSelect={onSelect} depth={0} />
        </ul>
      </div>
    </div>
  );
}
