import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { base44 } from '@/api/base44Client';
import { ENQUIRY_STATUSES, STATUS_STYLES, formatDate } from '@/lib/admin';
import { useSiteSettings } from '@/lib/settings';

function StatCard({ label, value, tone = 'default' }) {
  return (
    <div className="panel p-5">
      <p className="tech-label">{label}</p>
      <p
        className={`mt-2 font-heading text-3xl font-extrabold ${
          tone === 'accent' ? 'text-primary' : tone === 'success' ? 'text-success' : 'text-foreground'
        }`}
      >
        {value}
      </p>
    </div>
  );
}

export default function OverviewPanel() {
  const [loading, setLoading] = useState(true);
  const [statusCounts, setStatusCounts] = useState({});
  const [trend, setTrend] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activity, setActivity] = useState([]);
  const [messages, setMessages] = useState(0);
  const [catalogue, setCatalogue] = useState({ published: 0, categories: 0, covered: 0 });
  const settings = useSiteSettings();

  useEffect(() => {
    let alive = true;

    const load = async () => {
      const [statusAgg, trendAgg, categoryAgg, logs, newMessages, categoryCount, productCount, coveredSlugs] =
        await Promise.all([
          base44.entities.Enquiry.aggregate({ groupBy: 'status' }),
          base44.entities.Enquiry.aggregate({ dateBucket: { field: 'created_date', unit: 'day' }, sort: 'created_date' }),
          base44.entities.EnquiryItem.aggregate({ groupBy: 'category_name', sort: '-count', limit: 6 }),
          base44.entities.ActivityLog.list({ sort: '-created_date', limit: 8 }),
          base44.entities.ContactMessage.count({ status: 'New' }),
          base44.entities.Category.count({ is_published: true }),
          base44.entities.Product.count({ is_published: true }),
          base44.entities.Product.filter({ is_published: true }, { distinct: 'category_slug' }),
        ]);

      if (!alive) return;

      setStatusCounts(
        (statusAgg.rows || []).reduce((accumulator, row) => {
          accumulator[row.status || 'Unknown'] = row.count;
          return accumulator;
        }, {})
      );
      setTrend(
        (trendAgg.rows || []).slice(-14).map((row) => ({
          day: new Date(row.created_date || row.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
          count: row.count,
        }))
      );
      setCategories(categoryAgg.rows || []);
      setActivity(logs.items || []);
      setMessages(newMessages || 0);
      setCatalogue({
        published: productCount || 0,
        categories: categoryCount || 0,
        covered: new Set(
          (Array.isArray(coveredSlugs) ? coveredSlugs : coveredSlugs?.items || []).filter(Boolean)
        ).size,
      });
      setLoading(false);
    };

    load();
    return () => {
      alive = false;
    };
  }, []);

  const total = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);
  const count = (status) => statusCounts[status] || 0;

  // A lead never arrives if the site has no way to reach the business, so the
  // dashboard states plainly what is still unfilled.
  const checks = [
    { label: 'Company phone number', done: Boolean(settings.phone), hint: 'powers the header, footer and contact page.' },
    { label: 'Enquiry email address', done: Boolean(settings.email), hint: 'new enquiry alerts are sent here.' },
    { label: 'WhatsApp number', done: Boolean(settings.whatsapp_number), hint: 'powers the WhatsApp buttons and the mobile action bar.' },
    { label: 'Office or factory address', done: Boolean(settings.address_line1), hint: 'shown on the contact page and in search results.' },
    { label: 'Company logo', done: Boolean(settings.logo_url), hint: 'replaces the default box mark in the header.' },
    { label: 'Privacy policy content', done: Boolean(settings.privacy_content), hint: 'the page shows default wording until your own policy is written.' },
    { label: 'Terms content', done: Boolean(settings.terms_content), hint: 'the page shows default wording until your own terms are written.' },
    {
      label: `Products published in every category (${catalogue.covered}/${catalogue.categories})`,
      done: catalogue.categories > 0 && catalogue.covered >= catalogue.categories,
      hint: 'a category without products shows buyers an empty listing.',
    },
  ];
  const missing = checks.filter((check) => !check.done);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true">
        {[0, 1, 2, 3].map((key) => (
          <div key={key} className="panel h-28 animate-pulse bg-secondary/60" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold">Enquiry overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">Live figures calculated from your enquiry records.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total enquiries" value={total} />
        <StatCard label="New enquiries" value={count('New')} tone="accent" />
        <StatCard label="Under review" value={count('Reviewing') + count('Need More Information')} />
        <StatCard label="Quotations sent" value={count('Quotation Sent') + count('Quotation Prepared')} />
        <StatCard label="Won" value={count('Won')} tone="success" />
        <StatCard label="Lost" value={count('Lost')} />
        <StatCard label="Negotiation" value={count('Negotiation')} />
        <StatCard label="Unread messages" value={messages} />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="panel p-6 lg:col-span-7">
          <p className="tech-label">Enquiries received (last 14 active days)</p>
          {trend.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">No enquiries recorded yet — the trend appears once enquiries arrive.</p>
          ) : (
            <div className="mt-6 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trend}>
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="panel p-6 lg:col-span-5">
          <p className="tech-label">Most requested categories</p>
          {categories.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">Category demand appears once enquiries include items.</p>
          ) : (
            <ul className="mt-5 space-y-3 text-sm">
              {categories.map((row) => (
                <li key={row.category_name || 'unset'} className="flex items-center justify-between gap-4 border-b border-border pb-2">
                  <span>{row.category_name || 'Not specified'}</span>
                  <span className="font-heading font-extrabold">{row.count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="panel p-6 lg:col-span-5">
          <p className="tech-label">Pipeline by status</p>
          <ul className="mt-5 space-y-2 text-sm">
            {ENQUIRY_STATUSES.map((status) => (
              <li key={status} className="flex items-center justify-between gap-3">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}>{status}</span>
                <span className="font-heading font-extrabold">{count(status)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel p-6 lg:col-span-7">
          <p className="tech-label">Recent activity</p>
          {activity.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">Staff actions will be logged here.</p>
          ) : (
            <ul className="mt-5 space-y-3 text-sm">
              {activity.map((entry) => (
                <li key={entry.id} className="border-b border-border pb-2">
                  <p className="font-semibold">{entry.action}</p>
                  <p className="text-xs text-muted-foreground">
                    {entry.detail} · {entry.actor_name || 'Staff'} · {formatDate(entry.created_date, true)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="panel p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="tech-label">Site readiness</p>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              {missing.length === 0
                ? 'Every public-facing detail is set — nothing is waiting on you.'
                : `${missing.length} item${missing.length === 1 ? '' : 's'} still need your input before the site reads as complete.`}
            </p>
          </div>
          <Link to="/admin?tab=settings" className="btn-steel !px-5 !py-3">
            Open settings
          </Link>
        </div>

        <ul className="mt-6 grid gap-x-10 gap-y-4 lg:grid-cols-2">
          {checks.map((check) => (
            <li key={check.label} className="flex items-start gap-3 border-t border-border pt-3">
              <span className={check.done ? 'mt-0.5 text-success' : 'mt-0.5 text-primary'} aria-hidden="true">
                {check.done ? '✓' : '!'}
              </span>
              <span>
                <span className="block text-sm font-medium">{check.label}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  {check.done ? `Set — ${check.hint}` : `Missing — ${check.hint}`}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {catalogue.published} published product{catalogue.published === 1 ? '' : 's'} across {catalogue.categories}{' '}
          categor{catalogue.categories === 1 ? 'y' : 'ies'}
        </p>
      </div>
    </div>
  );
}