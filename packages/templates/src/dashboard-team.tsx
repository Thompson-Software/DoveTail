import {useState} from 'react';
import {PageHeader} from '@dovetail/blocks';
import {
  Avatar,
  Badge,
  Button,
  Card,
  InviteLink,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
  cn,
} from '@dovetail/ui';

export interface DashboardTeamProps {
  className?: string;
}

type Role = 'Owner' | 'Admin' | 'Member';

const roleTone: Record<Role, 'accent' | 'info' | 'neutral'> = {
  Owner: 'accent',
  Admin: 'info',
  Member: 'neutral',
};

const MEMBERS: {name: string; email: string; role: Role; joined: string}[] = [
  {name: 'Dean Winchester', email: 'dean@acme.com', role: 'Owner', joined: 'Mar 2023'},
  {name: 'Sam Winchester', email: 'sam@acme.com', role: 'Admin', joined: 'Mar 2023'},
  {name: 'Charlie Bradbury', email: 'charlie@acme.com', role: 'Admin', joined: 'Jul 2023'},
  {name: 'Bobby Singer', email: 'bobby@acme.com', role: 'Member', joined: 'Oct 2023'},
  {name: 'Castiel', email: 'cas@acme.com', role: 'Member', joined: 'Jan 2024'},
];

const INITIAL_INVITES: {email: string; role: Role; sent: string}[] = [
  {email: 'ellen@acme.com', role: 'Member', sent: '2d ago'},
  {email: 'jo@acme.com', role: 'Member', sent: '5d ago'},
];

/** Team page — member roster with roles, copyable invite link, pending
 *  invites that can actually be revoked (client-side state). */
export function DashboardTeam({className}: DashboardTeamProps) {
  const [invites, setInvites] = useState(INITIAL_INVITES);

  return (
    <div className={cn('@container flex flex-col gap-6 p-4 sm:p-6', className)}>
      <PageHeader
        title="Team"
        description={`${MEMBERS.length} members, ${invites.length} pending invite${invites.length === 1 ? '' : 's'}.`}
        actions={<Button size="sm">Invite member</Button>}
      />

      <Card className="p-0">
        <Table className="rounded-none border-0">
          <THead>
            <TR>
              <TH>Member</TH>
              <TH>Role</TH>
              <TH className="text-right">Joined</TH>
            </TR>
          </THead>
          <TBody>
            {MEMBERS.map((m) => (
              <TR key={m.email}>
                <TD>
                  <span className="flex items-center gap-3">
                    <Avatar name={m.name} size="sm" />
                    <span className="flex flex-col">
                      <span className="font-medium text-fg">{m.name}</span>
                      <span className="text-xs text-fg-subtle">{m.email}</span>
                    </span>
                  </span>
                </TD>
                <TD>
                  <Badge tone={roleTone[m.role]}>{m.role}</Badge>
                </TD>
                <TD className="whitespace-nowrap text-right text-sm tabular-nums text-fg-muted">{m.joined}</TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </Card>

      <div className="grid grid-cols-1 gap-4 @3xl:grid-cols-2">
        <Card className="flex flex-col gap-3 p-4">
          <h2 className="text-md font-semibold text-fg">Share an invite link</h2>
          <p className="text-sm text-fg-muted">
            Anyone with this link joins as a member. Links expire after 7 days.
          </p>
          <InviteLink url="https://app.acme.test/join/x7k2h-r4n9" />
        </Card>

        <Card className="flex flex-col gap-3 p-4">
          <h2 className="text-md font-semibold text-fg">Pending invites</h2>
          {invites.length > 0 ? (
            <ul className="flex flex-col divide-y divide-border-soft">
              {invites.map((invite) => (
                <li key={invite.email} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-md font-medium text-fg">{invite.email}</span>
                    <span className="text-xs text-fg-subtle">{invite.role} — sent {invite.sent}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    <Button size="sm" variant="ghost" className="h-7 px-2 text-xs">Resend</Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-xs text-danger-text"
                      onClick={() => setInvites((current) => current.filter((i) => i.email !== invite.email))}>
                      Revoke
                    </Button>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-fg-muted">No pending invites — everyone's here.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
