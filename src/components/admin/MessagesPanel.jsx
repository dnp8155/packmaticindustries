import { useCallback, useEffect, useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Select } from '@/components/admin/AdminField';
import { MESSAGE_STATUSES, formatDate, useAdminSession } from '@/lib/admin';
import { logActivity } from '@/lib/enquiries';

export default function MessagesPanel() {
  const { user } = useAdminSession();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await base44.entities.ContactMessage.filter(status ? { status } : {}, { sort: '-created_date', limit: 60 });
      setRows(result.items || []);
    } catch (loadError) {
      setRows([]);
      setError('Messages could not be loaded just now — this is usually a temporary request limit. Try again in a moment.');
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const setMessageStatus = async (row, next) => {
    await base44.entities.ContactMessage.update(row.id, { status: next });
    await logActivity({ action: `Contact message marked ${next}`, entity_type: 'ContactMessage', entity_id: row.id, detail: row.subject || 'Website message', actor: user });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold">Contact messages</h1>
          <p className="mt-1 text-sm text-muted-foreground">Messages from the contact form. Visible only to staff and admins.</p>
        </div>
        <label className="block">
          <span className="tech-label">Filter</span>
          <Select value={status} onChange={(event) => setStatus(event.target.value)} className="w-48">
            <option value="">All messages</option>
            {Object.keys(MESSAGE_STATUSES).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </label>
      </div>

      {error && (
        <div className="panel p-6 text-center">
          <p className="text-sm text-muted-foreground">{error}</p>
          <button type="button" onClick={load} className="mt-4 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
            Try again
          </button>
        </div>
      )}

      {loading ? (
        <div className="panel h-56 animate-pulse bg-secondary/50" aria-busy="true" />
      ) : rows.length === 0 ? (
        <div className="panel p-10 text-center">
          <h2 className="font-heading text-lg font-bold">No messages yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">Contact form submissions will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {rows.map((row) => (
            <article key={row.id} className="panel p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-heading text-base font-bold">{row.name}</h2>
                    {row.company_name && <span className="text-sm text-muted-foreground">· {row.company_name}</span>}
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${MESSAGE_STATUSES[row.status] || 'bg-secondary'}`}>{row.status}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDate(row.created_date, true)} · {row.subject || 'Website enquiry'}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm">
                    <a href={`mailto:${row.email}`} className="inline-flex items-center gap-2 font-semibold hover:text-primary">
                      <Mail className="h-4 w-4 text-primary" /> {row.email}
                    </a>
                    {row.phone && (
                      <a href={`tel:${row.phone}`} className="inline-flex items-center gap-2 font-semibold hover:text-primary">
                        <Phone className="h-4 w-4 text-primary" /> {row.phone}
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {['New', 'Responded', 'Closed'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMessageStatus(row, option)}
                      className={`rounded-full border px-3.5 py-2 text-xs font-bold ${
                        row.status === option ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:bg-accent'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-4 whitespace-pre-line text-sm text-muted-foreground">{row.message}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}