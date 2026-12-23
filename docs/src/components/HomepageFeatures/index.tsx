import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

function Icon({d}: {d: string}) {
  return (
    <svg
      className={styles.featureSvg}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

type FeatureItem = {
  title: string;
  icon: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Design tokens',
    icon: 'M12 2 2 7l10 5 10-5-10-5Zm0 9L2 16l10 5 10-5-10-5Zm0-4.5L17 9l-5 2.5L7 9l5-2.5Z',
    description: (
      <>
        One set of CSS variables for color, spacing, type, radius, elevation, and
        motion. Every component reads from them — that's what keeps interfaces
        consistent.
      </>
    ),
  },
  {
    title: 'React components',
    icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    description: (
      <>
        Plain TypeScript + Tailwind files, one per component, owned by you. Copy
        them in, edit them freely — no black-box dependency.
      </>
    ),
  },
  {
    title: 'Blocks & templates',
    icon: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7zM10.5 6.5h3v11h-3z',
    description: (
      <>
        Assembled sections and full screens built from the components — the
        fast path from zero to a real interface.
      </>
    ),
  },
  {
    title: 'Agent skills',
    icon: 'M12 2a2 2 0 0 1 2 2v1h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3V4a2 2 0 0 1 2-2Zm-4 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm8 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM9 16h6',
    description: (
      <>
        Markdown skills that teach coding agents the Dovetail workflow — plan,
        reuse, wire, verify — so AI-built UI looks like it belongs.
      </>
    ),
  },
  {
    title: 'Icons',
    icon: 'M4 4h16v16H4zM4 15l5-5 4 4 3-3 4 4M9 9h.01',
    description: (
      <>
        A consistent icon set sized and stroked to match the system — no more
        mismatched icon packs.
      </>
    ),
  },
  {
    title: 'Open source',
    icon: 'M12 20.5C7 16.5 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.4 1-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.2-9 11.2Z',
    description: (
      <>
        MIT licensed, free forever. No tiers, no license keys, no component you
        have to paywall.
      </>
    ),
  },
];

function Feature({title, icon, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Icon d={icon} />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
