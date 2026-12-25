import {useEffect, useMemo, useRef, useState} from 'react';
import type {CSSProperties, ReactElement} from 'react';
import * as icons from '@dovetail/icons';
import {Button, Dialog} from '@dovetail/ui';

type IconComponent = (props: {
  size?: number;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}) => ReactElement;

const iconMap = icons as unknown as Record<string, IconComponent>;

type ColorChoice =
  | {kind: 'inherit'}
  | {kind: 'hex'; value: string; label?: string};

const PRESETS: {label: string; value: string | 'inherit'}[] = [
  {label: 'Inherit', value: 'inherit'},
  {label: 'Ink', value: '#1c1917'},
  {label: 'Muted', value: '#57534e'},
  {label: 'Ember', value: '#ea580c'},
  {label: 'Danger', value: '#dc2626'},
  {label: 'Success', value: '#16a34a'},
  {label: 'Warning', value: '#d97706'},
  {label: 'Info', value: '#0d9488'},
];

function kebab(name: string): string {
  return name
    .replace(/Icon$/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function IconGallery() {
  const names = useMemo(() => Object.keys(icons).filter((n) => n.endsWith('Icon')).sort(), []);
  const [selected, setSelected] = useState<string | null>(null);
  const [size, setSize] = useState(24);
  const [strokeWidth, setStrokeWidth] = useState(1.75);
  const [color, setColor] = useState<ColorChoice>({kind: 'inherit'});
  const [copied, setCopied] = useState<'svg' | 'react' | null>(null);
  const [svgOut, setSvgOut] = useState('');
  const previewRef = useRef<HTMLDivElement>(null);

  function openEditor(name: string) {
    setSelected(name);
    setSize(24);
    setStrokeWidth(1.75);
    setColor({kind: 'inherit'});
    setCopied(null);
  }

  /** Serialize the live preview SVG — what you see is what you copy. */
  function serializeSvg(): string | null {
    const el = previewRef.current?.querySelector('svg');
    if (!el) return null;
    const clone = el.cloneNode(true) as SVGElement;
    // self-contained file: explicit stroke color, no react artifacts
    if (color.kind === 'hex') clone.setAttribute('stroke', color.value);
    clone.removeAttribute('class');
    clone.removeAttribute('style');
    clone.removeAttribute('aria-hidden');
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    return new XMLSerializer().serializeToString(clone);
  }

  useEffect(() => {
    setSvgOut(serializeSvg() ?? '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, size, strokeWidth, color]);

  function reactSnippet(): string {
    if (!selected) return '';
    const props: string[] = [];
    if (size !== 20) props.push(`size={${size}}`);
    if (strokeWidth !== 1.75) props.push(`strokeWidth={${strokeWidth}}`);
    if (color.kind === 'hex') props.push(`style={{color: '${color.value}'}}`);
    const propText = props.length ? ' ' + props.join(' ') : '';
    return `import {${selected}} from '@dovetail/icons';\n\n<${selected}${propText} />`;
  }

  async function handleCopy(kind: 'svg' | 'react') {
    const text = kind === 'svg' ? serializeSvg() : reactSnippet();
    if (!text) return;
    if (await copyText(text)) {
      setCopied(kind);
      setTimeout(() => setCopied(null), 1500);
    }
  }

  function handleDownload() {
    const svg = serializeSvg();
    if (!svg || !selected) return;
    const blob = new Blob([svg], {type: 'image/svg+xml'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${kebab(selected)}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const SelectedIcon = selected ? iconMap[selected] : null;

  return (
    <>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
        {names.map((name) => {
          const TileIcon = iconMap[name]!;
          return (
            <button
              key={name}
              type="button"
              onClick={() => openEditor(name)}
              className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-border bg-surface px-2 py-4 transition-colors hover:border-accent hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <TileIcon size={22} className="text-fg" />
              <span className="text-center text-xs text-fg-muted">{name.replace(/Icon$/, '')}</span>
            </button>
          );
        })}
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected?.replace(/Icon$/, '')}
        description={<code className="text-xs">{`import {${selected}} from '@dovetail/icons'`}</code>}
        size="lg">
        {SelectedIcon && (
          <div className="flex flex-col gap-5">
            {/* preview — the serialized output comes from exactly this node */}
            <div
              ref={previewRef}
              className="flex min-h-32 items-center justify-center rounded-lg border border-border bg-subtle py-6">
              <SelectedIcon
                size={size}
                strokeWidth={strokeWidth}
                style={color.kind === 'hex' ? {color: color.value} : undefined}
                className={color.kind === 'inherit' ? 'text-fg' : undefined}
              />
            </div>

            {/* controls */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-sm text-fg">
                <span className="flex justify-between">
                  Size <span className="tabular-nums text-fg-muted">{size}px</span>
                </span>
                <input
                  type="range"
                  min={12}
                  max={96}
                  step={1}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="accent-[var(--dt-accent)]"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm text-fg">
                <span className="flex justify-between">
                  Stroke <span className="tabular-nums text-fg-muted">{strokeWidth}</span>
                </span>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.25}
                  value={strokeWidth}
                  onChange={(e) => setStrokeWidth(Number(e.target.value))}
                  className="accent-[var(--dt-accent)]"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-fg">Color</span>
              {PRESETS.map((preset) => {
                const active =
                  preset.value === 'inherit' ? color.kind === 'inherit' : color.kind === 'hex' && color.value === preset.value;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      setColor(preset.value === 'inherit' ? {kind: 'inherit'} : {kind: 'hex', value: preset.value as string})
                    }
                    className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active ? 'border-accent bg-accent-soft text-accent-text' : 'border-border bg-surface text-fg-muted hover:bg-subtle'
                    }`}>
                    <span
                      className="inline-block size-3 rounded-full border border-border"
                      style={{background: preset.value === 'inherit' ? 'transparent' : (preset.value as string)}}
                    />
                    {preset.label}
                  </button>
                );
              })}
              <input
                type="color"
                aria-label="Custom color"
                value={color.kind === 'hex' ? color.value : '#1c1917'}
                onChange={(e) => setColor({kind: 'hex', value: e.target.value})}
                className="h-7 w-9 cursor-pointer rounded border border-border bg-surface p-0.5"
              />
            </div>

            {/* svg output */}
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-fg">SVG</span>
              <pre className="max-h-28 overflow-auto rounded-md border border-border bg-subtle p-3 text-xs text-fg-muted select-all">{svgOut}</pre>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" onClick={() => handleCopy('svg')}>
                {copied === 'svg' ? 'Copied' : 'Copy SVG'}
              </Button>
              <Button size="sm" variant="secondary" onClick={() => handleCopy('react')}>
                {copied === 'react' ? 'Copied' : 'Copy React'}
              </Button>
              <Button size="sm" variant="secondary" onClick={handleDownload}>
                Download .svg
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
