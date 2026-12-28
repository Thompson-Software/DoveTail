import {useState} from 'react';
import {
  Button,
  Checkbox,
  FormWizard,
  Input,
  OnboardingChecklist,
  SegmentedControl,
  Select,
  cn,
} from '@dovetail/ui';

export interface OnboardingFlowPageProps {
  className?: string;
}

/** Multi-step product setup — welcome, workspace, preferences, then a
 *  checklist home state. The FormWizard gates each step; completing the
 *  wizard lands on the checklist, which is where real onboarding continues. */
export function OnboardingFlowPage({className}: OnboardingFlowPageProps) {
  const [workspace, setWorkspace] = useState('');
  const [done, setDone] = useState(false);
  const [checked, setChecked] = useState<string[]>(['account']);
  if (done) {
    return (
      <div className={cn('flex min-h-dvh w-full items-center justify-center bg-subtle p-4', className)}>
        <div className="w-full max-w-md">
          <OnboardingChecklist
            title={`Get ${workspace || 'your workspace'} set up`}
            timeEstimate="about 6 min left"
            done={checked}
            onToggle={(id) => setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))}
            items={[
              {id: 'account', label: 'Create your account', description: 'You just did this one.'},
              {id: 'workspace', label: 'Name the workspace', description: 'Also done — nice pace.', actionLabel: 'Rename'},
              {id: 'invite', label: 'Invite the team', description: 'Everything is better with witnesses.', actionLabel: 'Send invites', skipLabel: 'Skip for now', meta: '2 min'},
              {id: 'project', label: 'Start the first project', description: 'A name is enough — structure can wait.', actionLabel: 'New project', meta: '2 min'},
              {id: 'integrate', label: 'Connect an integration', description: 'GitHub, Slack, or both.', actionLabel: 'Browse integrations', locked: true, meta: 'needs a project'},
            ]}
          />
        </div>
      </div>
    );
  }
  return (
    <div className={cn('flex min-h-dvh w-full items-center justify-center bg-subtle p-4', className)}>
      <div className="w-full max-w-lg rounded-xl border border-border bg-surface p-6 shadow-overlay sm:p-8">
        <FormWizard
          steps={[
            {id: 'welcome', label: 'Welcome'},
            {
              id: 'workspace',
              label: 'Workspace',
              validate: () => workspace.trim().length > 0 || 'The workspace needs a name.',
            },
            {id: 'prefs', label: 'Preferences'},
          ]}
          onComplete={() => setDone(true)}
          completeLabel="Start using Acme">
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-fg">Welcome to Acme</h2>
            <p className="text-sm text-fg-muted">
              Ninety seconds of setup, then the product. We ask once and never again —
              except the workspace name, which you can change any time.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-fg">Name the workspace</h2>
            <Input
              label="Workspace name"
              placeholder="Acme Inc"
              value={workspace}
              onChange={(e) => setWorkspace(e.target.value)}
            />
            <Select label="Team size" defaultValue="2-10">
              <option value="1">Just me</option>
              <option value="2-10">2–10</option>
              <option value="11-50">11–50</option>
              <option value="50+">50+</option>
            </Select>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-fg">Tune the noise</h2>
            <SegmentedControl
              aria-label="Week starts on"
              defaultValue="mon"
              options={[
                {value: 'mon', label: 'Monday'},
                {value: 'sun', label: 'Sunday'},
              ]}
            />
            <Checkbox label="Email me a weekly summary" defaultChecked />
            <Checkbox label="Product updates — monthly, no exceptions" />
          </div>
        </FormWizard>
      </div>
    </div>
  );
}
