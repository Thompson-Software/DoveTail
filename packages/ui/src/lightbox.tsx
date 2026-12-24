import {useEffect} from 'react';
import {cn} from './cn';

export interface LightboxProps {
  /** Image sources. */
  images: {src: string; alt: string}[];
  /** Index currently shown — null/undefined closes. */
  index: number | null;
  onIndexChange?: (index: number | null) => void;
  className?: string;
}

/** Full-screen image viewer — arrows navigate, Escape/backdrop closes. */
export function Lightbox({images, index, onIndexChange, className}: LightboxProps) {
  const open = index != null && index >= 0 && index < images.length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onIndexChange?.(null);
      if (e.key === 'ArrowRight') onIndexChange?.(Math.min((index ?? 0) + 1, images.length - 1));
      if (e.key === 'ArrowLeft') onIndexChange?.(Math.max((index ?? 0) - 1, 0));
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, index, images.length, onIndexChange]);

  if (!open) return null;
  const img = images[index!];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className={cn('fixed inset-0 z-overlay flex items-center justify-center bg-scrim p-6', className)}
      onClick={() => onIndexChange?.(null)}>
      <img
        src={img.src}
        alt={img.alt}
        className="max-h-full max-w-full rounded-lg object-contain shadow-overlay"
        onClick={(e) => e.stopPropagation()}
      />
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            disabled={index === 0}
            onClick={(e) => { e.stopPropagation(); onIndexChange?.(index! - 1); }}
            className="absolute left-4 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-inverse text-inverse-fg opacity-80 transition-opacity hover:opacity-100 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button
            type="button"
            aria-label="Next image"
            disabled={index === images.length - 1}
            onClick={(e) => { e.stopPropagation(); onIndexChange?.(index! + 1); }}
            className="absolute right-4 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-inverse text-inverse-fg opacity-80 transition-opacity hover:opacity-100 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-inverse px-3 py-1 text-xs font-medium text-inverse-fg opacity-80">
            {index! + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
}
