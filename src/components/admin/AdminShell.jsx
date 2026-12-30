import { Link } from 'react-router-dom';
import { ExternalLink, LogOut } from 'lucide-react';
import BoxMark from '@/components/site/BoxMark';
import { signOut, useAdminSession } from '@/lib/admin';
import { companyName } from '@/lib/brand';
import { useSiteSettings } from '@/lib/settings';
import { cn } from '@/lib/utils';

export default function AdminShell({ tabs, active, onChange, children }) {
  const { user, isAdmin } = useAdminSession();
  const settings = useSiteSettings();

  const visibleTabs = tabs.filter((tab) => !tab.adminOnly || isAdmin);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-void text-primary">
              <BoxMark className="h-4 w-4" />
            </span>
            <span className="leading-none">
              <span className="block font-heading text-sm font-extrabold">{companyName(settings)}</span>
              <span className="tech-label">Dashboard</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link to="/" className="hidden items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-bold sm:inline-flex">
              <ExternalLink className="h-3.5 w-3.5" /> View site
            </Link>
            <span className="hidden text-xs text-muted-foreground md:block">
              {user?.full_name || user?.email} · {user?.role}
            </span>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-bold hover:bg-accent"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>

        <nav className="shell -mb-px flex gap-1 overflow-x-auto pb-2" aria-label="Dashboard sections">
          {visibleTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={cn(
                'whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-colors',
                active === tab.id ? 'bg-void text-void-foreground' : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="shell py-8 lg:py-10">{children}</main>
    </div>
  );
}