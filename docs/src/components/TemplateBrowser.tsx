import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {
  AgentConsolePage,
  BillingSettingsPage,
  BlogPostPage,
  ChangelogPage,
  ChatAppPage,
  CheckoutPage,
  Dashboard,
  DataTablePage,
  DocsPortalPage,
  MarketingLanding,
  MetricsReportPage,
  NotFoundPage,
  OnboardingFlowPage,
  PasswordResetPage,
  PricingPage,
  ProfilePage,
  SettingsPage,
  SignInPage,
  SignUpPage,
  StatusPage,
  TeamSettingsPage,
} from '@dovetail/templates';

interface TemplateEntry {
  name: string;
  slug: string;
  category: string;
  blurb: string;
  /** Block names used — shown as "N blocks". */
  blocks: number;
  preview: ReactNode;
}

const CATEGORIES = [
  {id: 'all', label: 'All'},
  {id: 'marketing', label: 'Marketing'},
  {id: 'apps', label: 'Apps'},
  {id: 'content', label: 'Content'},
  {id: 'auth', label: 'Auth'},
  {id: 'utility', label: 'Utility'},
];

const TEMPLATES: TemplateEntry[] = [
  {
    name: 'Marketing landing',
    slug: 'marketing-landing',
    category: 'marketing',
    blurb: 'Full landing page — nav, hero, logos, features, testimonials, pricing, CTA, footer.',
    blocks: 8,
    preview: <MarketingLanding />,
  },
  {
    name: 'Pricing page',
    slug: 'pricing-page',
    category: 'marketing',
    blurb: 'Tier grid, FAQ accordion, and a closing CTA band.',
    blocks: 5,
    preview: <PricingPage />,
  },
  {
    name: 'Dashboard',
    slug: 'dashboard',
    category: 'apps',
    blurb: 'App shell with sidebar, stat cards, and a data table.',
    blocks: 3,
    preview: <Dashboard />,
  },
  {
    name: 'Settings',
    slug: 'settings',
    category: 'apps',
    blurb: 'Form-heavy settings page — profile, toggles, danger zone.',
    blocks: 2,
    preview: <SettingsPage />,
  },
  {
    name: 'Data table',
    slug: 'data-table',
    category: 'apps',
    blurb: 'Searchable, filterable table with pagination and empty state.',
    blocks: 3,
    preview: <DataTablePage />,
  },
  {
    name: 'Blog post',
    slug: 'blog-post',
    category: 'content',
    blurb: 'Article layout — headline, meta, prose, author card.',
    blocks: 0,
    preview: <BlogPostPage />,
  },
  {
    name: 'Sign in',
    slug: 'sign-in',
    category: 'auth',
    blurb: 'Centered auth card with social sign-in option.',
    blocks: 1,
    preview: <SignInPage />,
  },
  {
    name: 'Sign up',
    slug: 'sign-up',
    category: 'auth',
    blurb: 'Split layout — brand panel beside the sign-up form.',
    blocks: 0,
    preview: <SignUpPage />,
  },
  {
    name: 'Not found',
    slug: 'not-found',
    category: 'utility',
    blurb: '404 page with empty-state treatment and way home.',
    blocks: 1,
    preview: <NotFoundPage />,
  },
  {
    name: 'Password reset',
    slug: 'password-reset',
    category: 'auth',
    blurb: 'Request-link and choose-new-password flow — completes the auth set.',
    blocks: 3,
    preview: <PasswordResetPage />,
  },
  {
    name: 'Onboarding flow',
    slug: 'onboarding-flow',
    category: 'apps',
    blurb: 'Multi-step setup wizard landing on a checklist home state.',
    blocks: 0,
    preview: <OnboardingFlowPage />,
  },
  {
    name: 'Team settings',
    slug: 'team-settings',
    category: 'apps',
    blurb: 'Members table, in-place roles, revocable invites.',
    blocks: 0,
    preview: <TeamSettingsPage />,
  },
  {
    name: 'Billing settings',
    slug: 'billing-settings',
    category: 'apps',
    blurb: 'Plan card with usage meters, payment method, invoice history.',
    blocks: 0,
    preview: <BillingSettingsPage />,
  },
  {
    name: 'Profile page',
    slug: 'profile-page',
    category: 'apps',
    blurb: 'Identity header with inline-editable name and bio.',
    blocks: 0,
    preview: <ProfilePage />,
  },
  {
    name: 'Docs portal',
    slug: 'docs-portal',
    category: 'content',
    blurb: 'Documentation layout — sidebar, article, scrollspy toc.',
    blocks: 0,
    preview: <DocsPortalPage />,
  },
  {
    name: 'Changelog page',
    slug: 'changelog-page',
    category: 'content',
    blurb: 'Versioned release notes down a spine.',
    blocks: 1,
    preview: <ChangelogPage />,
  },
  {
    name: 'Chat app',
    slug: 'chat-app',
    category: 'apps',
    blurb: 'Conversation sidebar, message thread, streaming composer.',
    blocks: 0,
    preview: <ChatAppPage />,
  },
  {
    name: 'Agent console',
    slug: 'agent-console',
    category: 'apps',
    blurb: 'Approvals inbox, run history, cost overview.',
    blocks: 0,
    preview: <AgentConsolePage />,
  },
  {
    name: 'Metrics report',
    slug: 'metrics-report',
    category: 'apps',
    blurb: 'KPI row, trend charts, donut, usage heatmap.',
    blocks: 0,
    preview: <MetricsReportPage />,
  },
  {
    name: 'Status page',
    slug: 'status-page',
    category: 'marketing',
    blurb: 'Public uptime strips per service plus incident timeline.',
    blocks: 0,
    preview: <StatusPage />,
  },
  {
    name: 'Checkout page',
    slug: 'checkout-page',
    category: 'apps',
    blurb: 'Contact/shipping/payment wizard with order summary aside.',
    blocks: 0,
    preview: <CheckoutPage />,
  },
];

const CATEGORY_LABEL: Record<string, string> = {
  marketing: 'Marketing',
  apps: 'App',
  content: 'Content',
  auth: 'Auth',
  utility: 'Utility',
};

function TemplateCard({entry}: {entry: TemplateEntry}) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition hover:-translate-y-0.5 hover:border-fg-subtle hover:shadow-md">
      {/* Live preview — the real template rendered at desktop width and
          scaled into the card. inert keeps it out of tab order/AT. */}
      <div className="relative h-52 overflow-hidden border-b border-border bg-bg">
        <div
          inert
          className="absolute left-0 top-0 origin-top-left"
          style={{width: '400%', transform: 'scale(0.25)'}}>
          {entry.preview}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface/80 to-transparent" />
      </div>
      <Link
        to={`/docs/templates/${entry.slug}`}
        className="flex flex-1 flex-col gap-1.5 p-4 transition hover:bg-subtle">
        <div className="flex items-center justify-between gap-2">
          <span className="font-semibold text-fg">{entry.name}</span>
          <span className="rounded-full bg-subtle px-2 py-0.5 text-xs font-medium text-fg-muted">
            {CATEGORY_LABEL[entry.category]}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-fg-muted">{entry.blurb}</p>
        <span className="mt-auto pt-2 text-sm font-medium text-accent-text">
          Preview &amp; source →
        </span>
      </Link>
    </div>
  );
}

export default function TemplateBrowser() {
  const [category, setCategory] = useState('all');
  const visible = TEMPLATES.filter((t) => category === 'all' || t.category === category);
  const countFor = (id: string) =>
    id === 'all' ? TEMPLATES.length : TEMPLATES.filter((t) => t.category === id).length;

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            aria-pressed={category === c.id}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              category === c.id
                ? 'border-fg bg-fg text-bg'
                : 'border-border bg-surface text-fg-muted hover:border-fg-subtle hover:text-fg'
            }`}>
            {c.label}
            <span className="ml-1.5 text-xs opacity-70">{countFor(c.id)}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((entry) => (
          <TemplateCard key={entry.slug} entry={entry} />
        ))}
      </div>
    </div>
  );
}
