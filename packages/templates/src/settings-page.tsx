import type {ReactNode} from 'react';
import {AppShell} from './app-shell';
import {PageHeader} from '@dovetail/blocks';
import {Badge, Button, Card, Checkbox, Input, Switch, Textarea} from '@dovetail/ui';

export interface SettingsPageProps {
  className?: string;
}

const NAV = [
  {label: 'Overview', href: '#'},
  {label: 'Projects', href: '#'},
  {label: 'Team', href: '#'},
  {label: 'Billing', href: '#'},
  {label: 'Settings', href: '#', active: true},
];

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Card className="flex flex-col gap-5 p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-fg">{title}</h2>
        {description && <p className="text-md text-fg-muted">{description}</p>}
      </div>
      {children}
    </Card>
  );
}

/** Settings page — profile form, notification toggles, danger zone.
 *  The canonical "form-heavy app page" template. */
export function SettingsPage({className}: SettingsPageProps) {
  return (
    <AppShell
      className={className}
      navItems={NAV}
      crumbs={[{label: 'Workspace', href: '#'}, {label: 'Settings'}]}
      topbarActions={<Button size="sm">Save changes</Button>}>
      <div className="mx-auto flex max-w-2xl flex-col gap-6 p-4 sm:p-6">
        <PageHeader
          title="Settings"
          description="Workspace preferences, profile, and notifications."
        />

        <Section title="Profile" description="How you appear to teammates.">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Display name" defaultValue="Dean Winchester" />
            <Input label="Email" type="email" defaultValue="dean@acme.com" />
          </div>
          <Textarea label="Bio" rows={3} placeholder="A short bio shown on your profile…" />
        </Section>

        <Section title="Notifications" description="Choose what lands in your inbox.">
          <div className="flex flex-col gap-4">
            <Switch label="Product updates" helper="New features and improvements." defaultChecked />
            <Switch label="Weekly digest" helper="A summary every Monday." defaultChecked />
            <Switch label="Security alerts" helper="Sign-ins and permission changes." defaultChecked />
            <Switch label="Marketing emails" />
          </div>
        </Section>

        <Section title="Workspace" description="Visibility and access defaults.">
          <div className="flex flex-col gap-4">
            <Checkbox label="Allow teammates to invite guests" defaultChecked />
            <Checkbox label="Require SSO for all members" />
          </div>
          <div className="flex items-center justify-between rounded-md bg-subtle px-4 py-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-md font-medium text-fg">Plan</span>
              <span className="text-sm text-fg-muted">Pro — renews March 1</span>
            </div>
            <Badge tone="accent">Pro</Badge>
          </div>
        </Section>

        <Section title="Danger zone">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-danger/30 bg-danger-soft p-4">
            <div className="flex flex-col gap-1">
              <span className="text-md font-medium text-fg">Delete workspace</span>
              <span className="text-sm text-fg-muted">
                Permanently removes all projects and data. This cannot be undone.
              </span>
            </div>
            <Button variant="danger" size="sm">Delete</Button>
          </div>
        </Section>

        <div className="flex items-center justify-end gap-3 pb-8">
          <Button variant="ghost">Discard</Button>
          <Button>Save changes</Button>
        </div>
      </div>
    </AppShell>
  );
}
