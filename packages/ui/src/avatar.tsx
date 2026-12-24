import {useState, type ImgHTMLAttributes} from 'react';
import {cn} from './cn';

export interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  /** Image source. Falls back to initials when absent or failing to load. */
  src?: string;
  /** Required for the <img> when src is set; also seeds the initials fallback. */
  alt?: string;
  /** Display name — used for initials fallback and default alt text. */
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizes: Record<NonNullable<AvatarProps['size']>, string> = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-md',
  xl: 'size-20 text-lg',
};

/* Deterministic initials colors — a name hashes to one of the status soft/text
   pairs so avatar lists don't render as a wall of identical orange. */
const TONES = [
  'bg-accent-soft text-accent-text',
  'bg-success-soft text-success-text',
  'bg-info-soft text-info-text',
  'bg-warning-soft text-warning-text',
] as const;

function toneFor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return TONES[hash % TONES.length]!;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('');
}

export function Avatar({src, alt, name, size = 'md', className, ...rest}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const label = alt ?? name;
  const showImage = src && !failed;

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full',
        'font-medium',
        toneFor(name ?? alt ?? ''),
        sizes[size],
        className,
      )}>
      {showImage ? (
        <img
          src={src}
          alt={label ?? ''}
          onError={() => setFailed(true)}
          className="size-full object-cover"
          {...rest}
        />
      ) : (
        <span aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label}>
          {name ? initials(name) : '?'}
        </span>
      )}
    </span>
  );
}
