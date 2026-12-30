import {useState} from 'react';
import type {ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import ComponentBrowser from '@site/src/components/home/ComponentBrowser';
import BlockShowcase from '@site/src/components/home/BlockShowcase';
import {Faq, FinalCta, OpenSource, WaysIn} from '@site/src/components/home/Sections';
import Reveal from '@site/src/components/Reveal';
import SiteButton from '@site/src/components/SiteButton';
import styles from './index.module.css';

const COMMAND = 'npx skills add Thompson-Software/dovetail';

function CopyCommand() {
  const [copied, setCopied] = useState(false);
  return (
    <button type="button" className={styles.copyBtn}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(COMMAND);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard unavailable — command stays visible to copy manually */
        }
      }}>
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className="container">
        <div className={styles.heroInner}>
          <span
            className={`${styles.heroItem} inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-text`}>
            Open source · MIT license
          </span>
          <h1 className={`${styles.heroItem} ${styles.heroTitle}`} style={{animationDelay: '70ms'}}>
            The design system for humans and agents
          </h1>
          <p className={`${styles.heroItem} ${styles.heroSub}`} style={{animationDelay: '140ms'}}>
            Design tokens, React components, assembled blocks, page templates and
            agent skills — one consistent system your whole team, and your AI,
            can build with.
          </p>
          <div className={`${styles.heroItem} ${styles.heroCtas}`} style={{animationDelay: '210ms'}}>
            <SiteButton size="lg" href="/docs/components/overview">
              Browse components
            </SiteButton>
            <SiteButton size="lg" variant="secondary" href="/docs/intro">
              Read the docs
            </SiteButton>
          </div>

          <div className={`${styles.heroItem} ${styles.terminal}`} style={{animationDelay: '280ms'}}>
            <div className={styles.terminalBar}>
              <span className={styles.terminalDot} />
              <span className={styles.terminalDot} />
              <span className={styles.terminalDot} />
              <span className={styles.terminalTitle}>install</span>
            </div>
            <div className={styles.terminalBody}>
              <code className={styles.terminalCmd}>
                <span className={styles.terminalCmdPrompt}>$ </span>
                {COMMAND}
              </code>
              <CopyCommand />
            </div>
            <p className={styles.terminalSub}>
              Teaches Claude Code, Cursor, Codex and any agent that reads
              SKILL.md files the Dovetail workflow.
            </p>
          </div>

          <div className={`${styles.heroItem} ${styles.compatRow}`} style={{animationDelay: '350ms'}}>
            <span className={styles.compatLabel}>Works with</span>
            {['React 19', 'TypeScript', 'Tailwind CSS v4', 'Claude Code', 'Cursor', 'Codex', 'shadcn projects'].map(
              (name) => (
                <span
                  key={name}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted">
                  {name}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Dovetail — an open-source design system: tokens, React components, blocks, templates, icons, and agent skills.">
      <Hero />
      <main>
        <Reveal><ComponentBrowser /></Reveal>
        <Reveal><BlockShowcase /></Reveal>
        <Reveal><WaysIn /></Reveal>
        <Reveal><OpenSource /></Reveal>
        <Reveal><Faq /></Reveal>
        <Reveal><FinalCta /></Reveal>
      </main>
    </Layout>
  );
}
