import type {ReactNode} from 'react';
import clsx from 'clsx';
import styles from './Swatch.module.css';

type SwatchProps = {
  /** CSS variable name, e.g. "--dt-surface" */
  token: string;
  /** What the token is for */
  label: string;
  /** Optional extra classes on the color box (e.g. a border for white swatches) */
  className?: string;
};

/**
 * Renders a live color swatch bound to a --dt-* variable, so foundations pages
 * always show the real token value — in both light and dark mode, and inside
 * .dt-light / .dt-dark scopes.
 */
export default function Swatch({token, label, className}: SwatchProps): ReactNode {
  return (
    <div className={styles.swatch}>
      <div
        className={clsx(styles.box, className)}
        style={{background: `var(${token})`}}
        role="img"
        aria-label={`${label} — ${token}`}
      />
      <div className={styles.meta}>
        <code>{token}</code>
        <span>{label}</span>
      </div>
    </div>
  );
}
