import { useEffect, useState } from 'react';
import { UserPlus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Field, Select, TextInput } from '@/components/admin/AdminField';
import { ROLE_LABELS, useAdminSession } from '@/lib/admin';
import { logActivity } from '@/lib/enquiries';

export default function TeamPanel() {
  const { user } = useAdminSession();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [invite, setInvite] = useState({ email: '', role: 'staff' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const rows = await base44.entities.User.list();
      setUsers(Array.isArray(rows) ? rows : rows?.items || []);
    } catch (loadError) {
      setError('The user list could not be loaded for this account.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (row, role) => {
    setMessage('');
    setError('');
    try {
      await base44.entities.User.update(row.id, { role });
      await logActivity({ action: `Role changed to ${role}`, entity_type: 'User', entity_id: row.id, detail: row.email, actor: user });
      setMessage(`${row.email} is now ${ROLE_LABELS[role]}.`);
      load();
    } catch (changeError) {
      setError('That role change was refused. Only an admin can manage roles.');
    }
  };

  const sendInvite = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(invite.email.trim())) {
      setError('Enter a valid email address to invite.');
      return;
    }
    try {
      await base44.users.inviteUser(invite.email.trim(), invite.role === 'admin' ? 'admin' : 'user');
      await logActivity({ action: 'Staff invited', entity_type: 'User', entity_id: invite.email, detail: `Invited as ${invite.role}`, actor: user });
      setMessage(`Invitation sent to ${invite.email}. Use the role selector below once they sign in to grant dashboard access.`);
      setInvite({ email: '', role: 'staff' });
      load();
    } catch (inviteError) {
      setError('The invitation could not be sent. Check the address, then try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold">Team & roles</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Dashboard access is granted by role. Public visitors and unsigned accounts can never reach these records — the
          access rules are enforced on the data itself, not just in this interface.
        </p>
      </div>

      {message && <p className="rounded-xl bg-success/10 p-4 text-sm text-success">{message}</p>}
      {error && <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">{error}</p>}

      <section className="panel p-6">
        <h2 className="font-heading text-lg font-extrabold">Invite a team member</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Invitations create the account. Grant dashboard access afterwards with the role selector.
        </p>
        <form onSubmit={sendInvite} className="mt-5 grid gap-4 sm:grid-cols-3 sm:items-end">
          <Field label="Email address" required className="sm:col-span-2">
            <TextInput type="email" value={invite.email} onChange={(event) => setInvite({ ...invite, email: event.target.value })} placeholder="name@company.com" />
          </Field>
          <Field label="Invite as">
            <Select value={invite.role} onChange={(event) => setInvite({ ...invite, role: event.target.value })}>
              <option value="staff">Staff (dashboard access)</option>
              <option value="user">Public user (no dashboard access)</option>
              <option value="admin">Admin (full access)</option>
            </Select>
          </Field>
          <div className="sm:col-span-3">
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
              <UserPlus className="h-4 w-4" /> Send invitation
            </button>
          </div>
        </form>
      </section>

      <section className="panel overflow-x-auto">
        {loading ? (
          <div className="h-48 animate-pulse bg-secondary/40" aria-busy="true" />
        ) : (
          <table className="w-full min-w-[620px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="px-4 py-3">Member</th>
                <th className="px-4 py-3">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((row) => (
                <tr key={row.id} className="border-b border-border/60">
                  <td className="px-4 py-3">
                    <span className="block font-semibold">{row.full_name || '—'}</span>
                    <span className="block text-xs text-muted-foreground">{row.email}</span>
                  </td>
                  <td className="px-4 py-3">
                    <Select value={row.role || 'user'} onChange={(event) => changeRole(row, event.target.value)} className="w-64">
                      {Object.entries(ROLE_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="panel p-6">
        <h2 className="font-heading text-base font-bold">What each role can do</h2>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>
            <strong className="text-foreground">Admin</strong> — everything: enquiries, quotations, catalogue, content,
            site settings and team roles.
          </li>
          <li>
            <strong className="text-foreground">Staff</strong> — enquiries, quotations, internal notes, messages and the
            product catalogue. Site settings and team roles stay admin-only.
          </li>
          <li>
            <strong className="text-foreground">Public user</strong> — the public website only. No dashboard, no enquiry
            records, no quotations.
          </li>
        </ul>
      </section>
    </div>
  );
}