import {useState} from 'react';
import {
  Avatar,
  Button,
  InlineEdit,
  ProfileHeader,
  SettingsRow,
  Separator,
  Switch,
  cn,
} from '@dovetail/ui';

export interface ProfilePageProps {
  className?: string;
}

/** User profile — banner + identity header, then editable fields. Inline
 *  editing where the value is the identity (name, bio), explicit controls
 *  for everything else. */
export function ProfilePage({className}: ProfilePageProps) {
  const [name, setName] = useState('Sam Winchester');
  const [bio, setBio] = useState('Saving people, hunting things — the family business.');
  const [saved, setSaved] = useState(false);
  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  return (
    <div className={cn('min-h-dvh w-full bg-subtle', className)}>
      <div className="mx-auto w-full max-w-3xl px-4 py-8">
        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
          <ProfileHeader
            name={name}
            handle="@samw"
            bio={bio}
            banner={<div className="h-full w-full bg-gradient-to-r from-accent/40 via-accent/20 to-transparent" />}
            stats={[
              {label: 'Hunts', value: 214},
              {label: 'Years', value: 20},
              {label: 'Impala miles', value: '1.2M'},
            ]}
            actions={<Button variant="secondary" size="sm">Share profile</Button>}
          />
        </div>
        <div className="mt-6 rounded-xl border border-border bg-surface shadow-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-base font-semibold text-fg">Identity</h2>
            <p className="text-sm text-fg-muted">Click a value to edit it in place.</p>
          </div>
          <div className="flex flex-col gap-5 px-5 py-5">
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-fg">Display name</span>
              <InlineEdit value={name} onSubmit={setName} aria-label="Display name" />
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-fg">Bio</span>
              <InlineEdit value={bio} onSubmit={setBio} aria-label="Bio" />
            </div>
          </div>
          <Separator />
          <div className="flex flex-col divide-y divide-border px-5">
            <SettingsRow label="Public profile" description="Anyone can find you by handle">
              <Switch defaultChecked aria-label="Public profile" />
            </SettingsRow>
            <SettingsRow label="Show activity" description="Hunts and mileage on your public page">
              <Switch defaultChecked aria-label="Show activity" />
            </SettingsRow>
            <SettingsRow label="Mentions" description="Notify when someone @-mentions you">
              <Switch aria-label="Mentions" />
            </SettingsRow>
          </div>
          <div className="flex items-center justify-end gap-3 border-t border-border px-5 py-4">
            <Button onClick={save}>{saved ? 'Saved' : 'Save changes'}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
