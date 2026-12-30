import { useCallback, useEffect, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import EnquiryDetail from '@/components/admin/EnquiryDetail';
import { ENQUIRY_STATUSES, STATUS_STYLES, downloadCsv, formatDate, useAdminSession } from '@/lib/admin';

export default function EnquiriesPanel() {
  const { user } = useAdminSession();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [term, setTerm] = useState('');
  const [from, setFrom] = useState('');
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    const query = {};
    if (status) query.status = status;
    if (from) query.created_date = { $gte: new Date(from).toISOString() };
    if (term.trim()) {
      const pattern = term.trim();
      query.$or = [
        { reference_number: { $regex: pattern, $options: 'i' } },
        { customer_name: { $regex: pattern, $options: 'i' } },
        { company_name: { $regex: pattern, $options: 'i' } },
        { email: { $regex: pattern, $options: 'i' } },
      ];
    }

    setError('');
    try {
      const result = await base44.entities.Enquiry.filter(query, { sort: '-created_date', limit: 50 });
      setRows(result.items || []);
    } catch (loadError) {
      setRows([]);
      setError('The enquiry list could not be loaded just now — this is usually a temporary request limit. Try again in a moment.');
    } finally {
      setLoading(false);
    }
  }, [status, term, from]);

  useEffect(() => {
    load();
  }, [load]);

  const exportRows = rows.map((row) => ({
    Reference: row.reference_number,
    Name: row.customer_name,
    Company: row.company_name,
    Email: row.email,
    Phone: row.phone,
    City: row.city,
    State: row.state,
    Category: row.product_category,
    Status: row.status,
    Items: row.item_count,
    'Delivery location': row.delivery_location,
    'Quoted amount': row.quoted_amount,
    Received: formatDate(row.created_date, true),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold">Enquiries</h1>
          <p className="mt-1 text-sm text-muted-foreground">Quotation requests submitted from the website. Only staff can read these records.</p>
        </div>
        <button
          type="button"
          onClick={() => downloadCsv(`enquiries-${new Date().toISOString().slice(0, 10)}.csv`, exportRows)}
          disabled={!rows.length}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-xs font-bold disabled:opacity-40"
        >
          <Download className="h-3.5 w-3.5" /> Export shown
        </button>
      </div>

      <div className="panel grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block lg:col-span-2">
          <span className="tech-label">Search</span>
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-input bg-card px-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Reference, name, company or email"
              className="h-10 w-full bg-transparent text-sm outline-none"
            />
          </div>
        </label>
        <label className="block">
          <span className="tech-label">Status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm">
            <option value="">All statuses</option>
            {ENQUIRY_STATUSES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="tech-label">Received from</span>
          <input type="date" value={from} onChange={(event) => setFrom(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm" />
        </label>
      </div>

      {loading ? (
        <div className="panel h-64 animate-pulse bg-secondary/50" aria-busy="true" />
      ) : error ? (
        <div className="panel p-10 text-center">
          <h2 className="font-heading text-lg font-bold">The enquiry list could not be loaded</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{error}</p>
          <button type="button" onClick={load} className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
            Try again
          </button>
        </div>
      ) : rows.length === 0 ? (
        <div className="panel p-10 text-center">
          <h2 className="font-heading text-lg font-bold">No enquiries match these filters</h2>
          <p className="mt-2 text-sm text-muted-foreground">New enquiries from the website appear here immediately.</p>
        </div>
      ) : (
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[840px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Items</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Received</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="cursor-pointer border-b border-border/70 hover:bg-accent/60" onClick={() => setSelected(row)}>
                  <td className="px-4 py-3 font-mono text-xs">{row.reference_number}</td>
                  <td className="px-4 py-3">
                    <span className="block font-semibold">{row.customer_name}</span>
                    <span className="block text-xs text-muted-foreground">{row.company_name || row.email}</span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{row.product_category || '—'}</td>
                  <td className="px-4 py-3">{row.item_count || 1}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[row.status] || 'bg-secondary'}`}>{row.status}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(row.created_date, true)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <EnquiryDetail
          enquiry={selected}
          user={user}
          onClose={() => setSelected(null)}
          onUpdated={() => {
            setSelected(null);
            load();
          }}
          onRefresh={load}
        />
      )}
    </div>
  );
}