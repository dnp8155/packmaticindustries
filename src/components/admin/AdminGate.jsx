import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import AdminLogin from '@/pages/AdminLogin';
import { useAdminSession } from '@/lib/admin';

/**
 * Dashboard gate. Unauthenticated visitors get the staff sign-in; signed-in users
 * without a staff role are stopped here. All data access is additionally enforced
 * server-side by the entity access rules, so this gate is convenience only.
 */
export default function AdminGate({ children }) {
  const { loading, user, authorized } = useAdminSession();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-void">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-white/20 border-t-primary" />
      </div>
    );
  }

  if (!user) return <AdminLogin />;

  if (!authorized) {
    return (
      <div className="grid min-h-screen place-items-center bg-void px-5">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-7 text-center">
          <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-destructive/20 text-destructive">
            <ShieldAlert className="h-5 w-5" />
          </span>
          <h1 className="mt-5 font-heading text-xl font-extrabold text-void-foreground">No dashboard access</h1>
          <p className="mt-3 text-sm text-void-foreground/60">
            You are signed in as {user.email}, which does not have a staff or admin role. Ask an administrator to grant
            access from the dashboard.
          </p>
          <Link to="/" className="mt-6 inline-block rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold text-void-foreground">
            Back to the website
          </Link>
        </div>
      </div>
    );
  }

  return children;
}