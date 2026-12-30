import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {IconButton} from './icon-button';

export interface AudioPlayerProps {
  /** Audio URL — fed to a native element underneath. */
  src: string;
  title?: ReactNode;
  /** Secondary line — artist, episode, duration context. */
  meta?: ReactNode;
  /** Skip interval in seconds — default 15. */
  skipSeconds?: number;
  className?: string;
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];

function fmt(sec: number): string {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** Compact audio player — play/pause, scrub, speed, skip. A native `<audio>`
 *  element does the real work; the controls are dovetail chrome around it. */
export function AudioPlayer({src, title, meta, skipSeconds = 15, className}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setTime(audio.currentTime);
    const onMeta = () => setDuration(audio.duration);
    const onEnd = () => setPlaying(false);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('ended', onEnd);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('ended', onEnd);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) audio.pause();
    else audio.play();
    setPlaying(!playing);
  };

  const skip = (dir: 1 | -1) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(duration || 0, audio.currentTime + dir * skipSeconds));
  };

  const scrub = (pct: number) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = (pct / 100) * duration;
  };

  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    setSpeed(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  };

  const pct = duration ? (time / duration) * 100 : 0;

  return (
    <div className={cn('flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5', className)}>
      <audio ref={audioRef} src={src} preload="metadata" />
      <IconButton aria-label={playing ? 'Pause' : 'Play'} size="sm" variant="primary" onClick={toggle} className="rounded-full">
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="3" height="10" rx="1" /><rect x="8" y="2" width="3" height="10" rx="1" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M4.5 2.5v9c0 .8.9 1.3 1.6.9l6.5-4.5c.6-.4.6-1.4 0-1.8L6.1 1.6c-.7-.4-1.6.1-1.6.9Z" /></svg>
        )}
      </IconButton>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {(title || meta) && (
          <div className="flex items-baseline gap-2">
            {title && <span className="truncate text-sm font-medium text-fg">{title}</span>}
            {meta && <span className="truncate text-xs text-fg-subtle">{meta}</span>}
          </div>
        )}
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={pct}
            aria-label="Seek"
            onChange={(e) => scrub(parseFloat(e.target.value))}
            className="h-1.5 min-w-0 flex-1 cursor-pointer accent-accent-strong"
          />
          <span className="shrink-0 text-xs tabular-nums text-fg-muted">
            {fmt(time)} / {fmt(duration)}
          </span>
        </div>
      </div>
      <IconButton aria-label={`Back ${skipSeconds} seconds`} size="sm" variant="ghost" onClick={() => skip(-1)}>
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <path d="M2.5 2v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2.6 6a5.5 5.5 0 1 1-.4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </IconButton>
      <IconButton aria-label={`Forward ${skipSeconds} seconds`} size="sm" variant="ghost" onClick={() => skip(1)}>
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <path d="M12.5 2v4h-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.4 6a5.5 5.5 0 1 0 .4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </IconButton>
      <button
        type="button"
        onClick={cycleSpeed}
        aria-label={`Playback speed ${speed}x — click to cycle`}
        className="w-11 shrink-0 cursor-pointer rounded-md px-1 py-1 text-xs font-semibold tabular-nums text-fg-muted transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
        {speed}×
      </button>
    </div>
  );
}
