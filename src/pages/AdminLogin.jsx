import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, LockKeyhole, TriangleAlert } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import BoxMark from '@/components/site/BoxMark';
import { companyName } from '@/lib/brand';
import { useSiteSettings } from '@/lib/settings';

export default function AdminLogin({ reason }) {
  const settings = useSiteSettings();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await base44.auth.loginViaEmailPassword(email.trim(), password);
      const params = new URLSearchParams(window.location.search);
      const target = params.get('returnTo') || '/admin';
      window.location.href = target;
    } catch (loginError) {
      setError('Those details did not match an authorised staff account. Check your email and password, or ask an admin to invite you.');
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-void px-5 py-16">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2.5 text-void-foreground">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <BoxMark className="h-5 w-5" />
          </span>
          <span className="font-heading text-lg font-extrabold">{companyName(settings)}</span>
        </Link>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-primary">
            <LockKeyhole className="h-5 w-5" />
          </span>
          <h1 className="mt-5 font-heading text-2xl font-extrabold text-void-foreground">Staff sign in</h1>
          <p className="mt-2 text-sm text-void-foreground/60">
            {reason || 'Dashboard access is limited to invited staff accounts.'}
          </p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="block">
              <span className="tech-label text-void-foreground/50">Work email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                autoComplete="email"
                className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-void/60 px-4 text-sm text-void-foreground outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="tech-label text-void-foreground/50">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoComplete="current-password"
                className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-void/60 px-4 text-sm text-void-foreground outline-none focus:border-primary"
              />
            </label>

            {error && (
              <p className="flex items-start gap-2 rounded-xl bg-destructive/20 p-3 text-xs text-void-foreground">
                <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-60"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign in
            </button>
          </form>

          <p className="mt-5 text-xs leading-relaxed text-void-foreground/45">
            Staff accounts are created by an admin invitation — no self-registration for dashboard access.
          </p>
        </div>

        <Link to="/" className="mt-6 inline-block text-xs text-void-foreground/50 hover:text-primary">
          ← Back to the website
        </Link>
      </div>
    </div>
  );
}