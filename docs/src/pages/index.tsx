import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Progress,
  Select,
  Separator,
  Skeleton,
  Switch,
} from '@dovetail/ui';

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

/** Live component collage — the actual @dovetail/ui source rendered on the
 *  homepage, so visitors see the real thing before reading a word of docs. */
function ComponentCollage() {
  return (
    <section className="py-16">
      <div className="container">
        <Heading as="h2" className="text--center">
          Real components, real tokens
        </Heading>
        <p className="text--center hero__subtitle">
          Everything below is the actual source from <code>packages/ui</code> —
          live, editable, and copyable in the docs.
        </p>
        <Card className="mx-auto mt-10 flex max-w-4xl flex-col gap-5 p-8">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button loading>Loading</Button>
          </div>
          <Separator />
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="neutral">Neutral</Badge>
            <Badge tone="accent">Accent</Badge>
            <Badge tone="success">Success</Badge>
            <Badge tone="warning">Warning</Badge>
            <Badge tone="danger">Danger</Badge>
            <Badge tone="info">Info</Badge>
          </div>
          <Separator />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Email" type="email" placeholder="you@company.com" />
            <Select label="Plan" defaultValue="team">
              <option value="starter">Starter</option>
              <option value="team">Team</option>
              <option value="scale">Scale</option>
            </Select>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Checkbox label="Email updates" defaultChecked />
            <Switch label="Notifications" defaultChecked />
            <span className="flex items-center gap-2">
              <Avatar name="Ada Lovelace" size="sm" />
              <Avatar name="Grace Hopper" size="sm" />
              <Avatar name="Alan Turing" size="sm" />
            </span>
          </div>
          <Separator />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-fg">Deploy progress</span>
              <Progress value={72} aria-label="Deploy progress" />
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-fg">Loading</span>
              <Skeleton className="h-8 w-full" />
            </div>
          </div>
          <Alert tone="success" title="Deployed">
            Production is running v2.4.1 — all checks passed.
          </Alert>
        </Card>
        <div className={clsx('text--center', styles.collageCta)}>
          <Link className="button button--primary button--lg" to="/docs/components/overview">
            Browse all 20 components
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
        <ComponentCollage />
        <HomepageFeatures />
        <AgentWorkflow />
      </main>
    </Layout>
  );
}
