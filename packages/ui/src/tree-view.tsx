import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface TreeNode {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  children?: TreeNode[];
}

export interface TreeViewProps {
  nodes: TreeNode[];
  /** Initially expanded node ids. */
  defaultExpanded?: string[];
  onSelect?: (id: string) => void;
  value?: string;
  'aria-label'?: string;
  className?: string;
}

/** Hierarchical tree — file browsers, org charts, nested categories. */
export function TreeView({nodes, defaultExpanded = [], onSelect, value, 'aria-label': ariaLabel = 'Tree', className}: TreeViewProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(defaultExpanded.map((id) => [id, true])),
  );
  const [selected, setSelected] = useState<string | undefined>(value);

  const renderNode = (node: TreeNode, depth: number) => {
    const hasChildren = !!node.children?.length;
    const open = !!expanded[node.id];
    const isSelected = selected === node.id;

    return (
      <li key={node.id} role="treeitem" aria-expanded={hasChildren ? open : undefined} aria-selected={isSelected}>
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            if (hasChildren) setExpanded((e) => ({...e, [node.id]: !open}));
            setSelected(node.id);
            onSelect?.(node.id);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (hasChildren) setExpanded((ex) => ({...ex, [node.id]: !open}));
              setSelected(node.id);
              onSelect?.(node.id);
            }
          }}
          style={{paddingLeft: `${depth * 16 + 8}px`}}
          className={cn(
            'flex min-h-8 cursor-pointer items-center gap-1.5 rounded-md py-1 pr-2 text-sm transition-colors motion-reduce:transition-none',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
            isSelected ? 'bg-accent-soft font-medium text-accent-text' : 'text-fg-muted hover:bg-subtle hover:text-fg',
          )}>
          {hasChildren ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"
              className={cn('shrink-0 text-fg-subtle transition-transform motion-reduce:transition-none', open && 'rotate-90')}>
              <path d="M3.5 1.5l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <span className="w-2.5 shrink-0" />
          )}
          {node.icon && <span aria-hidden="true" className="shrink-0 text-fg-subtle">{node.icon}</span>}
          <span className="truncate">{node.label}</span>
        </div>
        {hasChildren && open && (
          <ul role="group" className="m-0 list-none p-0 pl-4">
            {node.children!.map((child) => renderNode(child, depth + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <ul role="tree" aria-label={ariaLabel} className={cn('m-0 flex w-64 list-none flex-col p-0', className)}>
      {nodes.map((node) => renderNode(node, 0))}
    </ul>
  );
}
