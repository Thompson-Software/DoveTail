import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <img src="img/logo.svg" alt="" className={styles.heroLogo} />
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <p className={styles.heroLede}>
          An open-source design system — design tokens, React components, blocks,
          templates, icons, and agent skills — built so every interface stays
          consistent and easy to understand.
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Get started
          </Link>
          <Link
            className="button button--outline button--lg"
            to="https://github.com/Thompson-Software/dovetail">
            GitHub
          </Link>
        </div>
      </div>
    </header>
  );
}

const STEPS = [
  ['Sketch', 'Plan the screen: regions, states, what moves.'],
  ['Find', 'Reuse an existing component, block, or template.'],
  ['Install', 'Bring in the real files — registry or copy.'],
  ['Read', 'Use the component’s actual props, never invented ones.'],
  ['Wire', 'Swap sample data for real data and callbacks.'],
  ['Check', 'Audit at desktop and mobile, light and dark.'],
];

function AgentWorkflow() {
  return (
    <section className={styles.workflow}>
      <div className="container">
        <Heading as="h2" className="text--center">
          Built for agents as much as humans
        </Heading>
        <p className="text--center hero__subtitle">
          Dovetail ships agent skills that teach coding agents the same workflow —
          so AI-generated UI looks like it belongs.
        </p>
        <div className={styles.stepGrid}>
          {STEPS.map(([title, body], i) => (
            <div key={title} className={styles.step}>
              <span className={styles.stepNum}>{i + 1}</span>
              <strong>{title}</strong>
              <span>{body}</span>
            </div>
          ))}
        </div>
        <div className={clsx('text--center', styles.workflowCta)}>
          <Link className="button button--primary button--lg" to="/docs/guides/using-with-ai">
            Using with AI
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Dovetail — an open-source design system: tokens, React components, blocks, templates, icons, and agent skills.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <AgentWorkflow />
      </main>
    </Layout>
  );
}
