import type {ReactNode} from 'react';
import {useState} from 'react';
import {PageHeader} from '@dovetail/blocks';
import {
  Button,
  Card,
  CopyField,
  HoldToConfirm,
  Input,
  Select,
  Switch,
  cn,
} from '@dovetail/ui';

export interface DashboardSettingsProps {
  className?: string;
}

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

/** Workspace settings — identity, access defaults, danger zone.
 *  The save button demonstrates async feedback with pure client state. */
export function DashboardSettings({className}: DashboardSettingsProps) {
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className={cn('@container flex flex-col gap-6 p-4 sm:p-6', className)}>
      <PageHeader
        title="Settings"
        description="Workspace identity and access defaults."
        actions={
          <Button size="sm" onClick={save} disabled={saved}>
            {saved ? 'Saved' : 'Save changes'}
          </Button>
        }
      />

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <Section title="Workspace" description="How this workspace appears to members.">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Workspace name" defaultValue="Acme" />
            <Select label="Region" defaultValue="us">
              <option value="us">United States</option>
              <option value="eu">European Union</option>
              <option value="apac">Asia Pacific</option>
            </Select>
          </div>
          <CopyField label="Workspace URL" value="app.acme.test/workspaces/acme" />
        </Section>

        <Section title="Access" description="Who can get in and what they can do.">
          <div className="flex flex-col gap-4">
            <Switch label="Require SSO" helper="Members must sign in through your identity provider." />
            <Switch label="Allow guest invites" helper="Members can invite guests to individual projects." defaultChecked />
            <Switch label="Public project pages" helper="Live projects are visible without signing in." />
          </div>
        </Section>

        <Card className="flex flex-col gap-4 border-danger/40 p-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold text-danger-text">Danger zone</h2>
            <p className="text-md text-fg-muted">
              Deleting a workspace removes every project, invite, and invoice with it.
              There is no undo — not even a really persuasive one.
            </p>
          </div>
          <div>
            <HoldToConfirm variant="danger" duration={1500} onConfirm={() => {}}>
              Hold to delete workspace
            </HoldToConfirm>
          </div>
        </Card>
      </div>
    </div>
  );
}
