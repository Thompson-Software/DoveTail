import type {ReactNode} from 'react';
import {Accordion, AccordionItem, Button} from '@dovetail/ui';
import SiteButton from '../SiteButton';
import styles from '../../pages/index.module.css';

function SectionHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.sectionEyebrow}>{eyebrow}</span>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {sub && <p className={styles.sectionSub}>{sub}</p>}
    </div>
  );
}

function WayIcon({path}: {path: ReactNode}) {
  return (
    <span className={styles.wayIcon}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        {path}
      </svg>
    </span>
  );
}

const WAYS = [
  {
    title: 'Copy the code',
    body: 'Every component page is a live playground. Edit the JSX, copy the file, own it — no runtime dependency.',
    icon: (
      <>
        <rect x="9" y="9" width="12" height="12" rx="2" />
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
      </>
    ),
  },
  {
    title: 'Describe it to your agent',
    body: 'The dovetail skills teach Claude Code, Cursor and Codex the same workflow you would use — find, wire, check.',
    icon: (
      <>
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </>
    ),
  },
  {
    title: 'Install the skills',
    body: 'One command puts the workflow, token spec and component conventions into your agent’s context.',
    icon: (
      <>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </>
    ),
  },
  {
    title: 'Start from tokens',
    body: 'One tokens.css defines color, spacing, type, radius, elevation and motion. Restyle by overriding variables.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 010 18" />
      </>
    ),
  },
];

export function WaysIn() {
  return (
    <section className={styles.section}>
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Four ways in"
          title="Copy it, prompt it, install it — same system"
          sub="However you build, you end up with the same tokens, the same components, and the same look."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WAYS.map((way) => (
            <div key={way.title} className={styles.wayCard}>
              <WayIcon path={way.icon} />
              <h3 className={styles.wayTitle}>{way.title}</h3>
              <p className={styles.wayBody}>{way.body}</p>
            </div>
          ))}
        </div>
        <div className={`${styles.codePanel} mx-auto mt-10 max-w-3xl`}>
          <div className={styles.codePanelBar}>pricing-block.tsx</div>
          <pre tabIndex={0}>{`import { Pricing } from '@dovetail/blocks';
import { Button } from '@dovetail/ui';

<Pricing
  title="Simple pricing"
  tiers={[
    {
      name: 'Pro',
      price: '$29',
      period: '/mo',
      features: ['All components', 'All blocks', 'Agent skills'],
      highlighted: true,
      cta: { label: 'Go Pro', href: '/docs/intro' },
    },
  ]}
/>`}</pre>
        </div>
      </div>
    </section>
  );
}

const OSS_ITEMS = [
  {
    name: 'Design tokens',
    body: '142 CSS variables — color, spacing, type, radius, elevation, motion. One file, two themes.',
  },
  {
    name: 'Components',
    body: '20 React components as single .tsx files. Plain TypeScript + Tailwind v4, zero runtime deps.',
  },
  {
    name: 'Blocks & templates',
    body: 'Assembled sections — nav, hero, pricing, footer, auth, dashboards — composed from the components.',
  },
  {
    name: 'Agent skills',
    body: 'SKILL.md workflows that teach coding agents to sketch, find, install, wire and check Dovetail UI.',
  },
];

export function OpenSource() {
  return (
    <section className={`${styles.section} ${styles.ossBand}`}>
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          eyebrow="Open source"
          title="Free as in freedom"
          sub="MIT licensed. No tiers, no accounts, no usage limits — use it commercially, fork it, ship it."
        />
        <div className={styles.ossGrid}>
          {OSS_ITEMS.map((item) => (
            <div key={item.name} className={styles.ossItem}>
              <h3 className={styles.ossItemName}>{item.name}</h3>
              <p className={styles.ossItemBody}>{item.body}</p>
              <span className={styles.ossBadge}>MIT</span>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <SiteButton href="/docs/guides/contributing" variant="secondary">
            How to contribute
          </SiteButton>
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'Is Dovetail really free?',
    a: 'Yes — MIT licensed, forever. There are no paid tiers, no accounts, and no usage limits. Use it for commercial projects, client work, or anything else.',
  },
  {
    q: 'How do components get into my project?',
    a: 'Copy the JSX straight out of any docs playground into a file, or install the agent skills and let your agent wire it for you. Components are single .tsx files that read only --dt-* tokens.',
  },
  {
    q: 'What does it need to run?',
    a: 'React 19+, TypeScript and Tailwind CSS v4. The token layer is a single tokens.css file; blocks build on @dovetail/ui. No other runtime dependencies.',
  },
  {
    q: 'Does it support dark mode?',
    a: 'Every token ships a dark value under .dark and [data-theme="dark"], and components inherit automatically. The theming guide covers accent overrides and scoped themes.',
  },
  {
    q: 'How is this different from shadcn/ui?',
    a: 'Same copy-paste ownership model, but Dovetail ships the full vertical: a written token spec, 106 components, assembled blocks, page templates, and agent skills — closer to Bootstrap’s batteries-included consistency.',
  },
  {
    q: 'Can my AI agent build with it?',
    a: 'Install the skills with npx skills add Thompson-Software/dovetail. They teach the agent the sketch → find → install → read → wire → check workflow and the component conventions to follow.',
  },
];

export function Faq() {
  return (
    <section className={styles.section}>
      <div className="mx-auto max-w-3xl px-4">
        <SectionHead eyebrow="FAQ" title="Before you adopt" />
        <Accordion>
          {FAQS.map((faq) => (
            <AccordionItem key={faq.q} title={faq.q}>
              <span className="text-md text-fg-muted">{faq.a}</span>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className={`${styles.section} border-t border-border-soft`}>
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 className={styles.finalCtaTitle}>
          106 components. 12 blocks. 9 templates. One token system.
        </h2>
        <p className={styles.finalCtaSub}>
          Everything on this page is live source from the repo — MIT licensed,
          free forever, and ready to copy into your project today.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <SiteButton size="lg" href="/docs/components/overview">
            Browse components
          </SiteButton>
          <Button size="lg" variant="secondary" href="https://github.com/Thompson-Software/dovetail">
            Star on GitHub
          </Button>
        </div>
        <p className="mt-8 font-mono text-sm text-fg-subtle">
          $ npx skills add Thompson-Software/dovetail
        </p>
      </div>
    </section>
  );
}
