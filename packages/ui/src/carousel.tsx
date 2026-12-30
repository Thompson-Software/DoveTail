import {useCallback, useEffect, useRef, useState} from 'react';
import type {KeyboardEvent, ReactNode} from 'react';
import {cn} from './cn';
import {IconButton} from './icon-button';

export interface CarouselProps {
  /** Slide content — each child becomes one snap-aligned slide. */
  children: ReactNode[];
  /** Slides visible at once — each slide takes 1/n of the track width. */
  perView?: 1 | 2 | 3;
  /** Hide dot controls. */
  hideDots?: boolean;
  /** Hide arrow controls. */
  hideArrows?: boolean;
  'aria-label'?: string;
  className?: string;
}

/** Scroll-snap carousel — arrows, dots, arrow-key traversal. Native scrolling
 *  underneath: touch swipe and trackpad fling come free. */
export function Carousel({
  children,
  perView = 1,
  hideDots = false,
  hideArrows = false,
  'aria-label': ariaLabel = 'Carousel',
  className,
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const slides = children.filter(Boolean);
  const count = slides.length;
  const pages = Math.max(1, count - perView + 1);

  const syncIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slideW = track.scrollWidth / count;
    setIndex(Math.round(track.scrollLeft / slideW));
  }, [count]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(syncIndex);
    };
    track.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [syncIndex]);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(pages - 1, i));
    const slideW = track.scrollWidth / count;
    track.scrollTo({left: slideW * clamped, behavior: 'smooth'});
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(index - 1);
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(index + 1);
    }
  };

  const chevron = (dir: 'left' | 'right') => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {dir === 'left'
        ? <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div role="region" aria-label={ariaLabel} tabIndex={0} onKeyDown={onKeyDown}
      className={cn('group/carousel relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg', className)}>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-label={`Slide ${i + 1} of ${count}`}
            className="shrink-0 snap-start px-0.5"
            style={{width: `${100 / perView}%`}}>
            {slide}
          </div>
        ))}
      </div>
      {!hideArrows && pages > 1 && (
        <>
          <div className="absolute left-2 top-1/2 -translate-y-1/2">
            <IconButton
              aria-label="Previous slide"
              size="sm"
              variant="secondary"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
              className="shadow-overlay">
              {chevron('left')}
            </IconButton>
          </div>
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            <IconButton
              aria-label="Next slide"
              size="sm"
              variant="secondary"
              disabled={index >= pages - 1}
              onClick={() => goTo(index + 1)}
              className="shadow-overlay">
              {chevron('right')}
            </IconButton>
          </div>
        </>
      )}
      {!hideDots && pages > 1 && (
        <div className="mt-2 flex items-center justify-center gap-1.5">
          {Array.from({length: pages}, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => goTo(i)}
              className={cn(
                'flex size-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              )}>
              <span
                aria-hidden="true"
                className={cn(
                  'rounded-full transition-all motion-reduce:transition-none',
                  i === index ? 'size-2 bg-accent-strong' : 'size-1.5 bg-border hover:bg-fg-subtle',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
