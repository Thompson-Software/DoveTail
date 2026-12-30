import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import SiteButton from '../SiteButton';
import {
  AuthCard,
  CtaBanner,
  EmptyState,
  Features,
  Footer,
  Hero,
  LogoCloud,
  PageHeader,
  Pricing,
  SiteNav,
  StatsRow,
  Testimonials,
} from '@dovetail/blocks';
import {
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Input,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
} from '@dovetail/ui';
import styles from '../../pages/index.module.css';

interface BlockTab {
  id: string;
  label: string;
  caption: string;
  docsTo: string;
  frame: ReactNode;
}

function BrowserFrame({url, children}: {url: string; children: ReactNode}) {
  return (
    <div className={styles.frame}>
      <div className={styles.frameBar}>
        <span className={styles.terminalDot} />
        <span className={styles.terminalDot} />
        <span className={styles.terminalDot} />
        <span className={styles.frameUrl}>{url}</span>
      </div>
      {children}
    </div>
  );
}

const TABS: BlockTab[] = [
  {
    id: 'marketing',
    label: 'Marketing',
    caption: 'Nav, hero, features, pricing and footer — a full marketing page from six blocks.',
    docsTo: '/docs/blocks/marketing',
    frame: (
      <BrowserFrame url="acme.test">
        <div className="bg-bg text-fg">
          <SiteNav
            brand="Acme"
            links={[
              {label: 'Product', href: '#'},
              {label: 'Pricing', href: '#'},
              {label: 'Docs', href: '#'},
            ]}
            actions={<Button size="sm">Get started</Button>}
          />
          <Hero
            eyebrow="Now in public beta"
            title="Ship beautiful products faster"
            subtitle="Pre-assembled sections and components that stay consistent from landing page to dashboard."
            actions={
              <>
                <SiteButton href="/docs/blocks/marketing">Start building</SiteButton>
                <SiteButton href="/docs/blocks/marketing" variant="secondary">
                  See the blocks
                </SiteButton>
              </>
            }
          />
          <LogoCloud
            title="Powering product teams at"
            logos={[
              {label: 'Vercelia'},
              {label: 'Northwind'},
              {label: 'Acme Corp'},
              {label: 'Globex'},
              {label: 'Initech'},
            ]}
          />
          <Features
            title="Everything you need"
            subtitle="Composed from the same tokens and components."
            items={[
              {title: 'Tokens first', description: 'One --dt-* contract drives color, space, type and motion.', tone: 'accent'},
              {title: 'Owned files', description: 'Copy any block into your repo and edit it freely.', tone: 'info'},
              {title: 'Agent-ready', description: 'Skills teach your agent the same workflow you use.', tone: 'success'},
            ]}
          />
          <Testimonials
            title="Teams ship faster with it"
            items={[
              {
                quote: 'Our marketing site and app finally look like the same product.',
                name: 'Kevin Tran',
                role: 'Founder, Acme Corp',
              },
              {
                quote: 'The check step catches what code review used to.',
                name: 'Jody Mills',
                role: 'Staff Engineer, Globex',
              },
            ]}
            columns={2}
          />
          <Pricing
            title="Simple pricing"
            subtitle="Free forever. Pro when you need more."
            tiers={[
              {
                name: 'Starter',
                price: '$0',
                description: 'For side projects.',
                features: ['106 components', 'Core tokens', 'Community support'],
                cta: {label: 'Start free', href: '#'},
              },
              {
                name: 'Pro',
                price: '$29',
                period: '/mo',
                description: 'For products in production.',
                features: ['Everything in Starter', 'All blocks & templates', 'Priority support'],
                cta: {label: 'Go Pro', href: '#'},
                highlighted: true,
              },
              {
                name: 'Team',
                price: '$99',
                period: '/mo',
                description: 'For companies.',
                features: ['Everything in Pro', 'SSO & audit log', 'Dedicated support'],
                cta: {label: 'Contact us', href: '#'},
              },
            ]}
          />
          <CtaBanner
            title="Ready to build interfaces that fit together?"
            subtitle="Copy the components, install the skills, ship consistent UI."
            actions={
              <>
                <Button size="lg">Start building</Button>
                <Button size="lg" variant="secondary">Read the docs</Button>
              </>
            }
          />
          <Footer
            brand="Acme"
            tagline="Beautiful interfaces, consistent systems."
            columns={[
              {title: 'Product', links: [{label: 'Features', href: '#'}, {label: 'Pricing', href: '#'}, {label: 'Changelog', href: '#'}]},
              {title: 'Company', links: [{label: 'About', href: '#'}, {label: 'Blog', href: '#'}, {label: 'Careers', href: '#'}]},
            ]}
            bottom="© 2026 Acme Inc. — Built with Dovetail."
          />
        </div>
      </BrowserFrame>
    ),
  },
  {
    id: 'app',
    label: 'Application',
    caption: 'Page headers, stat cards, tables and empty states for dashboards and tools.',
    docsTo: '/docs/blocks/app',
    frame: (
      <BrowserFrame url="app.acme.test">
        <div className="bg-bg p-6 text-fg sm:p-8">
          <PageHeader
            eyebrow={<Breadcrumb items={[{label: 'Workspace', href: '#'}, {label: 'Overview'}]} />}
            title="Overview"
            description="Your team's activity at a glance."
            actions={<Button size="sm">New project</Button>}
          />
          <StatsRow
            className="mt-6"
            stats={[
              {label: 'Revenue', value: '$48.2k', delta: '+12.4%', deltaTone: 'positive'},
              {label: 'Active users', value: '8,431', delta: '+3.1%', deltaTone: 'positive'},
              {label: 'Churn', value: '1.8%', delta: '-0.4%', deltaTone: 'positive'},
              {label: 'NPS', value: '62', delta: '+5', deltaTone: 'neutral'},
            ]}
          />
          <Table className="mt-6">
            <THead>
              <TR>
                <TH>Project</TH>
                <TH>Owner</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              <TR>
                <TD>Marketing site</TD>
                <TD><span className="flex items-center gap-2"><Avatar name="Dean Winchester" size="sm" />Dean</span></TD>
                <TD><Badge tone="success">Live</Badge></TD>
              </TR>
              <TR>
                <TD>Billing redesign</TD>
                <TD><span className="flex items-center gap-2"><Avatar name="Sam Winchester" size="sm" />Sam</span></TD>
                <TD><Badge tone="warning">In review</Badge></TD>
              </TR>
              <TR>
                <TD>Mobile app</TD>
                <TD><span className="flex items-center gap-2"><Avatar name="Castiel" size="sm" />Castiel</span></TD>
                <TD><Badge tone="neutral">Planned</Badge></TD>
              </TR>
            </TBody>
          </Table>
          <EmptyState
            className="mt-6"
            icon={
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
              </svg>
            }
            title="You're all caught up"
            description="New activity will show up here."
          />
        </div>
      </BrowserFrame>
    ),
  },
  {
    id: 'auth',
    label: 'Auth',
    caption: 'A centered sign-in card with brand, form fields and footer links.',
    docsTo: '/docs/blocks/auth',
    frame: (
      <BrowserFrame url="acme.test/sign-in">
        <div className="bg-subtle">
          <AuthCard
            brand="Acme"
            title="Welcome back"
            subtitle="Sign in to continue to your workspace."
            footer={
              <span className="text-sm text-fg-muted">
                New here?{' '}
                <Link to="/docs/blocks/auth" className="font-medium text-accent-text hover:underline">
                  Create an account
                </Link>
              </span>
            }>
            <div className="flex flex-col gap-4">
              <Input label="Email" type="email" placeholder="you@company.com" />
              <Input label="Password" type="password" placeholder="••••••••" />
              <div className="flex items-center justify-between">
                <Link to="/docs/blocks/auth" className="py-1 text-sm font-medium text-accent-text hover:underline">
                  Forgot password?
                </Link>
              </div>
              <SiteButton className="w-full" href="/docs/blocks/auth">
                Sign in
              </SiteButton>
            </div>
          </AuthCard>
        </div>
      </BrowserFrame>
    ),
  },
];

export default function BlockShowcase() {
  const [tab, setTab] = useState('marketing');
  const current = TABS.find((t) => t.id === tab) ?? TABS[0]!;

  return (
    <section className="border-y border-border-soft bg-subtle py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-accent-text">
            Blocks &amp; templates
          </span>
          <h2 className="mb-3 text-balance text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            Assembled into real products
          </h2>
          <p className="text-lg text-fg-muted">
            Sections composed from the same components — live below, exactly as
            they render in your app.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-pressed={tab === t.id}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                tab === t.id
                  ? 'border-fg bg-fg text-bg'
                  : 'border-border bg-surface text-fg-muted hover:border-fg-subtle hover:text-fg'
              }`}>
              {t.label}
            </button>
          ))}
        </div>

        {current.frame}

        <p className="mt-4 text-center text-sm text-fg-muted">
          {current.caption}{' '}
          <Link to={current.docsTo} className="font-medium text-accent-text hover:underline">
            View the {current.label.toLowerCase()} docs →
          </Link>
        </p>
      </div>
    </section>
  );
}
