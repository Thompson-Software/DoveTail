import {useState} from 'react';
import {
  Avatar,
  Badge,
  Button,
  InviteLink,
  Select,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
  cn,
} from '@dovetail/ui';

interface Member {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member' | 'Viewer';
}

const initialMembers: Member[] = [
  {id: 'm1', name: 'Sam Winchester', email: 'sam@acme.com', role: 'Owner'},
  {id: 'm2', name: 'Dean Winchester', email: 'dean@acme.com', role: 'Admin'},
  {id: 'm3', name: 'Castiel Novak', email: 'cas@acme.com', role: 'Member'},
  {id: 'm4', name: 'Charlie Bradbury', email: 'charlie@acme.com', role: 'Member'},
];

export interface TeamSettingsPageProps {
  className?: string;
}

/** Members, roles, and invites — the team surface every product rebuilds.
 *  Roles edit in place through the row select; pending invites revoke. */
export function TeamSettingsPage({className}: TeamSettingsPageProps) {
  const [members, setMembers] = useState(initialMembers);
  const [invites, setInvites] = useState([
    {id: 'i1', email: 'ellen@roadhouse.example', role: 'Member'},
    {id: 'i2', email: 'jo@roadhouse.example', role: 'Viewer'},
  ]);
  return (
    <div className={cn('min-h-dvh w-full bg-subtle', className)}>
      <div className="mx-auto w-full max-w-3xl px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-fg">Team</h1>
          <p className="mt-1 text-sm text-fg-muted">Who's in, what they can do, and who's still deciding.</p>
        </header>
        <div className="rounded-xl border border-border bg-surface p-5 shadow-card">
          <InviteLink url="https://acme.example/invite/x7k2" label="Anyone with the link joins as a Viewer" />
        </div>
        <div className="mt-6">
          <Table>
            <THead>
              <TR>
                <TH>Member</TH>
                <TH>Role</TH>
                <TH className="w-px" aria-label="Actions" />
              </TR>
            </THead>
            <TBody>
              {members.map((m) => (
                <TR key={m.id}>
                  <TD>
                    <span className="flex items-center gap-3">
                      <Avatar size="sm" name={m.name} />
                      <span className="flex flex-col">
                        <span className="text-sm font-medium text-fg">{m.name}</span>
                        <span className="text-xs text-fg-subtle">{m.email}</span>
                      </span>
                    </span>
                  </TD>
                  <TD>
                    {m.role === 'Owner' ? (
                      <Badge tone="accent">Owner</Badge>
                    ) : (
                      <Select
                        size="sm"
                        aria-label={`Role for ${m.name}`}
                        value={m.role}
                        onChange={(e) =>
                          setMembers((ms) => ms.map((x) => (x.id === m.id ? {...x, role: e.target.value as Member['role']} : x)))
                        }>
                        <option value="Admin">Admin</option>
                        <option value="Member">Member</option>
                        <option value="Viewer">Viewer</option>
                      </Select>
                    )}
                  </TD>
                  <TD>
                    {m.role !== 'Owner' && (
                      <Button variant="ghost" size="sm" onClick={() => setMembers((ms) => ms.filter((x) => x.id !== m.id))}>
                        Remove
                      </Button>
                    )}
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </div>
        {invites.length > 0 && (
          <div className="mt-6 rounded-xl border border-border bg-surface shadow-card">
            <div className="border-b border-border px-5 py-4">
              <h2 className="text-base font-semibold text-fg">Pending invites</h2>
            </div>
            <ul className="divide-y divide-border">
              {invites.map((inv) => (
                <li key={inv.id} className="flex items-center justify-between gap-4 px-5 py-3">
                  <span className="flex flex-col">
                    <span className="text-sm font-medium text-fg">{inv.email}</span>
                    <span className="text-xs text-fg-subtle">Invited as {inv.role}</span>
                  </span>
                  <Button variant="ghost" size="sm" onClick={() => setInvites((is) => is.filter((x) => x.id !== inv.id))}>
                    Revoke
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
