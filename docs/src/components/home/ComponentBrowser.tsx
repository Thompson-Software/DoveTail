import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import SiteButton from '../SiteButton';
import {
  Accordion,
  AccordionItem,
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  Combobox,
  Input,
  Pagination,
  Progress,
  Radio,
  Rating,
  SegmentedControl,
  Select,
  Separator,
  Skeleton,
  Slider,
  Sparkline,
  Spinner,
  StatCard,
  Switch,
  Table,
  Tabs,
  TBody,
  TD,
  Textarea,
  TH,
  THead,
  TR,
} from '@dovetail/ui';

interface ComponentEntry {
  name: string;
  slug: string;
  group: string;
  preview: ReactNode;
}

const GROUPS = [
  {id: 'all', label: 'All'},
  {id: 'actions', label: 'Actions'},
  {id: 'forms', label: 'Forms'},
  {id: 'feedback', label: 'Feedback'},
  {id: 'navigation', label: 'Navigation'},
  {id: 'display', label: 'Display'},
];

const COMPONENTS: ComponentEntry[] = [
  {
    name: 'Combobox',
    slug: 'combobox',
    group: 'forms',
    preview: (
      <Combobox
        placeholder="Pick a framework…"
        options={[
          {value: 'react', label: 'React'},
          {value: 'vue', label: 'Vue'},
          {value: 'svelte', label: 'Svelte'},
        ]}
      />
    ),
  },
  {
    name: 'Segmented control',
    slug: 'segmented-control',
    group: 'forms',
    preview: (
      <SegmentedControl
        aria-label="View"
        options={[
          {value: 'day', label: 'Day'},
          {value: 'week', label: 'Week'},
          {value: 'month', label: 'Month'},
        ]}
      />
    ),
  },
  {
    name: 'Slider',
    slug: 'slider',
    group: 'forms',
    preview: (
      <div className="flex flex-col gap-4">
        <Slider aria-label="Volume" defaultValue={40} showValue />
        <Slider aria-label="Brightness" defaultValue={75} showValue />
      </div>
    ),
  },
  {
    name: 'Rating',
    slug: 'rating',
    group: 'forms',
    preview: (
      <div className="flex flex-col items-center gap-2">
        <Rating defaultValue={4} aria-label="Rating" />
        <Rating value={3.5} readOnly size="sm" />
      </div>
    ),
  },
  {
    name: 'Stat card',
    slug: 'stat-card',
    group: 'display',
    preview: (
      <StatCard
        label="Revenue"
        value="$48.2k"
        delta="+12%"
        trend="up"
        className="w-full max-w-56"
        footer={<Sparkline data={[4, 6, 5, 9, 8, 12, 15]} height={20} />}
      />
    ),
  },
  {
    name: 'Button',
    slug: 'button',
    group: 'actions',
    preview: (
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button size="sm">Primary</Button>
          <Button size="sm" variant="secondary">Secondary</Button>
          <Button size="sm" variant="ghost">Ghost</Button>
          <Button size="sm" variant="danger">Danger</Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button size="lg">Large</Button>
          <Button loading>Loading</Button>
          <SiteButton href="/docs/components/button" variant="secondary">As link</SiteButton>
        </div>
      </div>
    ),
  },
  {
    name: 'Input',
    slug: 'input',
    group: 'forms',
    preview: (
      <div className="flex w-full max-w-56 flex-col gap-3">
        <Input aria-label="Email" type="email" placeholder="you@company.com" />
        <Input aria-label="Search" placeholder="Search…" />
      </div>
    ),
  },
  {
    name: 'Textarea',
    slug: 'textarea',
    group: 'forms',
    preview: <Textarea aria-label="Message" placeholder="How can we help?" rows={2} className="w-full max-w-56" />,
  },
  {
    name: 'Select',
    slug: 'select',
    group: 'forms',
    preview: (
      <Select aria-label="Plan" defaultValue="team" className="w-full max-w-56">
        <option value="starter">Starter</option>
        <option value="team">Team</option>
        <option value="scale">Scale</option>
      </Select>
    ),
  },
  {
    name: 'Checkbox',
    slug: 'checkbox',
    group: 'forms',
    preview: (
      <div className="flex flex-col gap-2.5">
        <Checkbox label="Email updates" defaultChecked />
        <Checkbox label="Product news" />
      </div>
    ),
  },
  {
    name: 'Radio',
    slug: 'radio',
    group: 'forms',
    preview: (
      <div className="flex flex-col gap-2.5">
        <Radio name="card-plan" value="monthly" label="Monthly" defaultChecked />
        <Radio name="card-plan" value="yearly" label="Yearly" />
      </div>
    ),
  },
  {
    name: 'Switch',
    slug: 'switch',
    group: 'forms',
    preview: (
      <div className="flex flex-col gap-2.5">
        <Switch label="Notifications" defaultChecked />
        <Switch label="Marketing emails" />
      </div>
    ),
  },
  {
    name: 'Alert',
    slug: 'alert',
    group: 'feedback',
    preview: (
      <Alert tone="success" title="Deployed" className="w-full max-w-64 text-left">
        All checks passed.
      </Alert>
    ),
  },
  {
    name: 'Badge',
    slug: 'badge',
    group: 'feedback',
    preview: (
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <Badge tone="neutral">Neutral</Badge>
        <Badge tone="accent">Accent</Badge>
        <Badge tone="success">Success</Badge>
        <Badge tone="warning">Warning</Badge>
        <Badge tone="danger">Danger</Badge>
        <Badge tone="info">Info</Badge>
      </div>
    ),
  },
  {
    name: 'Skeleton',
    slug: 'skeleton',
    group: 'feedback',
    preview: (
      <div className="flex w-full max-w-56 flex-col gap-2.5">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    ),
  },
  {
    name: 'Progress',
    slug: 'progress',
    group: 'feedback',
    preview: <Progress value={68} aria-label="Upload progress" className="w-full max-w-56" />,
  },
  {
    name: 'Spinner',
    slug: 'spinner',
    group: 'feedback',
    preview: (
      <div className="flex items-center gap-4">
        <Spinner />
        <Spinner size="lg" />
      </div>
    ),
  },
  {
    name: 'Accordion',
    slug: 'accordion',
    group: 'navigation',
    preview: (
      <Accordion className="w-full max-w-64">
        <AccordionItem title="First item" defaultOpen>
          <span className="text-sm text-fg-muted">Native details/summary — zero JS.</span>
        </AccordionItem>
        <AccordionItem title="Second item">
          <span className="text-sm text-fg-muted">Click to expand.</span>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    name: 'Tabs',
    slug: 'tabs',
    group: 'navigation',
    preview: (
      <Tabs
        className="w-full max-w-72"
        items={[
          {id: 'one', label: 'Preview', content: <span className="text-sm text-fg-muted">First panel</span>},
          {id: 'two', label: 'Code', content: <span className="text-sm text-fg-muted">Second panel</span>},
          {id: 'three', label: 'Docs', content: <span className="text-sm text-fg-muted">Third panel</span>},
        ]}
      />
    ),
  },
  {
    name: 'Breadcrumb',
    slug: 'breadcrumb',
    group: 'navigation',
    preview: (
      <Breadcrumb
        items={[
          {label: 'Home', href: '#'},
          {label: 'Components', href: '#'},
          {label: 'Breadcrumb'},
        ]}
      />
    ),
  },
  {
    name: 'Pagination',
    slug: 'pagination',
    group: 'navigation',
    preview: <Pagination page={2} totalPages={8} getHref={(p) => `#${p}`} />,
  },
  {
    name: 'Avatar',
    slug: 'avatar',
    group: 'display',
    preview: (
      <div className="flex items-center gap-2">
        <Avatar name="Dean Winchester" />
        <Avatar name="Sam Winchester" size="lg" />
        <Avatar name="Castiel" />
        <Avatar name="Bobby Singer" size="sm" />
      </div>
    ),
  },
  {
    name: 'Card',
    slug: 'card',
    group: 'display',
    preview: (
      <Card className="w-full max-w-56 p-4 text-left">
        <h3 className="text-md font-semibold text-fg">Card title</h3>
        <p className="mt-1 text-sm text-fg-muted">Border, radius, subtle shadow.</p>
      </Card>
    ),
  },
  {
    name: 'Separator',
    slug: 'separator',
    group: 'display',
    preview: (
      <div className="flex w-full max-w-56 flex-col gap-3">
        <span className="text-sm text-fg-muted">Above</span>
        <Separator />
        <span className="text-sm text-fg-muted">Below</span>
      </div>
    ),
  },
  {
    name: 'Table',
    slug: 'table',
    group: 'display',
    preview: (
      <Table className="w-full max-w-64">
        <THead>
          <TR>
            <TH>Component</TH>
            <TH>Status</TH>
          </TR>
        </THead>
        <TBody>
          <TR>
            <TD>Button</TD>
            <TD>
              <Badge tone="success">Shipped</Badge>
            </TD>
          </TR>
          <TR>
            <TD>Select</TD>
            <TD>
              <Badge tone="warning">Review</Badge>
            </TD>
          </TR>
        </TBody>
      </Table>
    ),
  },
];

function ComponentCard({entry}: {entry: ComponentEntry}) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition hover:-translate-y-0.5 hover:border-fg-subtle hover:shadow-md">
      <div className="flex min-h-36 items-center justify-center p-5">{entry.preview}</div>
      <Link
        to={`/docs/components/${entry.slug}`}
        className="flex items-center justify-between border-t border-border-soft px-4 py-2.5 text-sm transition hover:bg-subtle">
        <span className="font-medium text-fg">{entry.name}</span>
        <span className="text-fg-muted transition group-hover:text-accent-text">Docs →</span>
      </Link>
    </div>
  );
}

export default function ComponentBrowser() {
  const [group, setGroup] = useState('all');
  const visible = COMPONENTS.filter((c) => group === 'all' || c.group === group);
  const countFor = (id: string) =>
    id === 'all' ? COMPONENTS.length : COMPONENTS.filter((c) => c.group === id).length;

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-accent-text">
            Components
          </span>
          <h2 className="mb-3 text-balance text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            Twenty components, every state covered
          </h2>
          <p className="text-lg text-fg-muted">
            Form controls, feedback, navigation and data display — all live below,
            rendered from the real source. Pick a group.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              aria-pressed={group === g.id}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                group === g.id
                  ? 'border-fg bg-fg text-bg'
                  : 'border-border bg-surface text-fg-muted hover:border-fg-subtle hover:text-fg'
              }`}>
              {g.label}
              <span className="ml-1.5 text-xs opacity-70">{countFor(g.id)}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((entry) => (
            <ComponentCard key={entry.slug} entry={entry} />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-fg-muted">
          Every component is a single <code>.tsx</code> file you own —{' '}
          <Link to="/docs/components/overview" className="font-medium text-accent-text hover:underline">
            browse the full catalog
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
