import { useCallback, useEffect, useState } from 'react';
import { FileText, Mail, MessageCircle, Phone } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Field, FormOverlay, Select, TextArea, TextInput, Toggle } from '@/components/admin/AdminField';
import { ENQUIRY_STATUSES, STATUS_STYLES, formatDate, todayInput } from '@/lib/admin';
import { logActivity } from '@/lib/enquiries';
import { telLink, whatsappLink } from '@/lib/brand';

const emptyQuotation = () => ({ amount: '', currency: 'INR', validity_date: '', terms: '', status: 'Prepared' });

export default function EnquiryDetail({ enquiry, user, onClose, onUpdated, onRefresh }) {
  const [items, setItems] = useState([]);
  const [notes, setNotes] = useState([]);
  const [quotations, setQuotations] = useState([]);
  const [note, setNote] = useState('');
  const [quotation, setQuotation] = useState(emptyQuotation());
  const [form, setForm] = useState({
    status: enquiry.status,
    assigned_to: enquiry.assigned_to || '',
    follow_up_date: enquiry.follow_up_date || '',
    quoted_amount: enquiry.quoted_amount || '',
    quotation_validity: enquiry.quotation_validity || '',
    outcome: enquiry.outcome || '',
  });
  const [saving, setSaving] = useState(false);
  const [statusNote, setStatusNote] = useState('');
  const [error, setError] = useState('');

  const loadRelated = useCallback(async () => {
    const [itemRows, noteRows, quotationRows] = await Promise.all([
      base44.entities.EnquiryItem.filter({ enquiry_id: enquiry.id }, { sort: 'created_date', limit: 50 }),
      base44.entities.EnquiryNote.filter({ enquiry_id: enquiry.id }, { sort: '-created_date', limit: 50 }),
      base44.entities.Quotation.filter({ enquiry_id: enquiry.id }, { sort: '-created_date', limit: 20 }),
    ]);
    setItems(itemRows.items || []);
    setNotes(noteRows.items || []);
    setQuotations(quotationRows.items || []);
  }, [enquiry.id]);

  useEffect(() => {
    loadRelated();
  }, [loadRelated]);

  const saveEnquiry = async () => {
    setSaving(true);
    setError('');
    try {
      const statusChanged = form.status !== enquiry.status;
      const history = Array.isArray(enquiry.status_history) ? enquiry.status_history : [];
      await base44.entities.Enquiry.update(enquiry.id, {
        ...form,
        status_history: statusChanged
          ? [...history, { status: form.status, at: new Date().toISOString(), by: user?.full_name || user?.email || 'Staff', note: statusNote }]
          : history,
      });
      await logActivity({
        action: statusChanged ? `Enquiry ${enquiry.reference_number} → ${form.status}` : `Enquiry ${enquiry.reference_number} updated`,
        entity_type: 'Enquiry',
        entity_id: enquiry.id,
        detail: statusChanged ? statusNote || 'Status changed' : 'Details or assignment updated',
        actor: user,
      });
      setStatusNote('');
      onUpdated();
    } catch (saveError) {
      setError('That change could not be saved. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const addNote = async () => {
    if (!note.trim()) return;
    await base44.entities.EnquiryNote.create({
      enquiry_id: enquiry.id,
      note: note.trim(),
      author_name: user?.full_name || user?.email || 'Staff',
      author_id: user?.id || '',
    });
    setNote('');
    loadRelated();
  };

  const saveQuotation = async () => {
    if (!quotation.amount.trim()) {
      setError('Add a quoted amount before saving the quotation.');
      return;
    }
    setSaving(true);
    await base44.entities.Quotation.create({
      enquiry_id: enquiry.id,
      quotation_reference: `Q-${enquiry.reference_number}`,
      amount: quotation.amount,
      currency: quotation.currency,
      validity_date: quotation.validity_date,
      terms: quotation.terms,
      status: quotation.status,
      prepared_by: user?.full_name || user?.email || 'Staff',
    });
    await base44.entities.Enquiry.update(enquiry.id, {
      quoted_amount: `${quotation.currency} ${quotation.amount}`,
      quote_currency: quotation.currency,
      quotation_validity: quotation.validity_date,
      status: quotation.status === 'Sent' ? 'Quotation Sent' : 'Quotation Prepared',
    });
    await logActivity({
      action: `Quotation recorded for ${enquiry.reference_number}`,
      entity_type: 'Quotation',
      entity_id: enquiry.id,
      detail: `${quotation.currency} ${quotation.amount}`,
      actor: user,
    });
    setQuotation(emptyQuotation());
    setSaving(false);
    loadRelated();
    onRefresh?.();
  };

  const openAttachment = async () => {
    try {
      const { signed_url } = await base44.integrations.Core.CreateFileSignedUrl({ file_uri: enquiry.attachment_uri });
      window.open(signed_url, '_blank', 'noopener');
    } catch (openError) {
      setError('This attachment could not be opened. It may have been removed.');
    }
  };

  const whatsapp = whatsappLink(enquiry.whatsapp_number || enquiry.phone, `Hello ${enquiry.customer_name}, regarding your packaging enquiry ${enquiry.reference_number} —`);

  return (
    <FormOverlay
      title={`Enquiry ${enquiry.reference_number}`}
      subtitle={`Received ${formatDate(enquiry.created_date, true)} · ${enquiry.item_count || 1} item(s)`}
      onClose={onClose}
      onSave={saveEnquiry}
      saving={saving}
      saveLabel="Save changes"
    >
      <div className="space-y-8">
        {error && <p className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[enquiry.status]}`}>{enquiry.status}</span>
          {enquiry.quoted_amount && <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">Quoted {enquiry.quoted_amount}</span>}
          {enquiry.assigned_to && <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">Assigned: {enquiry.assigned_to}</span>}
        </div>

        <section>
          <h3 className="tech-label">Customer</h3>
          <div className="mt-3 grid gap-2 text-sm">
            <p className="font-heading text-base font-bold">{enquiry.customer_name}</p>
            {enquiry.company_name && <p className="text-muted-foreground">{enquiry.company_name}</p>}
            <div className="flex flex-wrap gap-4 pt-1 text-sm">
              <a href={`mailto:${enquiry.email}`} className="inline-flex items-center gap-2 font-semibold hover:text-primary">
                <Mail className="h-4 w-4 text-primary" /> {enquiry.email}
              </a>
              <a href={telLink(enquiry.phone)} className="inline-flex items-center gap-2 font-semibold hover:text-primary">
                <Phone className="h-4 w-4 text-primary" /> {enquiry.phone}
              </a>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold hover:text-primary">
                  <MessageCircle className="h-4 w-4 text-primary" /> WhatsApp
                </a>
              )}
            </div>
            <p className="text-muted-foreground">
              {[enquiry.city, enquiry.state].filter(Boolean).join(', ') || 'Location not provided'} · Delivery: {enquiry.delivery_location || '—'} · Timeframe:{' '}
              {enquiry.expected_timeframe || '—'}
            </p>
            {enquiry.additional_requirements && <p className="whitespace-pre-line rounded-xl bg-secondary/60 p-3 text-sm">{enquiry.additional_requirements}</p>}
            {enquiry.attachment_uri && (
              <button type="button" onClick={openAttachment} className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-bold">
                <FileText className="h-3.5 w-3.5" /> Open private attachment ({enquiry.attachment_name || 'file'})
              </button>
            )}
          </div>
        </section>

        <section>
          <h3 className="tech-label">Requested items</h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="py-2 pr-4">Product / category</th>
                  <th className="py-2 pr-4">Size</th>
                  <th className="py-2 pr-4">Material</th>
                  <th className="py-2 pr-4">Printing</th>
                  <th className="py-2">Qty</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-border/60">
                    <td className="py-2 pr-4">
                      <span className="block font-semibold">{item.product_name || item.box_type || '—'}</span>
                      <span className="block text-xs text-muted-foreground">{item.category_name || '—'}</span>
                    </td>
                    <td className="py-2 pr-4 text-xs">
                      {[item.length, item.width, item.height].filter(Boolean).join(' × ') || '—'} {item.unit}
                    </td>
                    <td className="py-2 pr-4 text-xs">{[item.material, item.ply].filter(Boolean).join(' · ') || '—'}</td>
                    <td className="py-2 pr-4 text-xs">{item.printing || '—'}</td>
                    <td className="py-2 text-xs font-semibold">{item.quantity || '—'}</td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-3 text-sm text-muted-foreground">
                      No item records attached to this enquiry.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <Field label="Status">
            <Select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
              {ENQUIRY_STATUSES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Status note (recorded in history)">
            <TextInput value={statusNote} onChange={(event) => setStatusNote(event.target.value)} placeholder="Reason or summary" />
          </Field>
          <Field label="Assigned to">
            <TextInput value={form.assigned_to} onChange={(event) => setForm({ ...form, assigned_to: event.target.value })} placeholder="Staff name or email" />
          </Field>
          <Field label="Follow-up date">
            <TextInput type="date" min={todayInput()} value={form.follow_up_date} onChange={(event) => setForm({ ...form, follow_up_date: event.target.value })} />
          </Field>
          <Field label="Quoted amount (record)">
            <TextInput value={form.quoted_amount} onChange={(event) => setForm({ ...form, quoted_amount: event.target.value })} placeholder="e.g. INR 42,000" />
          </Field>
          <Field label="Quotation validity">
            <TextInput type="date" value={form.quotation_validity} onChange={(event) => setForm({ ...form, quotation_validity: event.target.value })} />
          </Field>
          <Field label="Order outcome" className="sm:col-span-2">
            <TextInput value={form.outcome} onChange={(event) => setForm({ ...form, outcome: event.target.value })} placeholder="e.g. Order confirmed for 5,000 units" />
          </Field>
        </section>

        <section>
          <h3 className="tech-label">Status history</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {(enquiry.status_history || []).map((entry, index) => (
              <li key={index} className="flex flex-wrap items-center gap-2 border-b border-border/60 pb-2">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[entry.status] || 'bg-secondary'}`}>{entry.status}</span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(entry.at, true)} · {entry.by} {entry.note ? `· ${entry.note}` : ''}
                </span>
              </li>
            ))}
            {(enquiry.status_history || []).length === 0 && <li className="text-sm text-muted-foreground">No history recorded yet.</li>}
          </ul>
        </section>

        <section>
          <h3 className="tech-label">Quotations</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {quotations.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2">
                <span className="font-semibold">
                  {row.quotation_reference} · {row.currency} {row.amount}
                </span>
                <span className="text-xs text-muted-foreground">
                  {row.status} · valid to {formatDate(row.validity_date)} · {row.prepared_by}
                </span>
              </li>
            ))}
            {quotations.length === 0 && <li className="text-sm text-muted-foreground">No quotation recorded yet.</li>}
          </ul>

          <div className="mt-4 grid gap-4 rounded-2xl border border-border p-4 sm:grid-cols-2">
            <Field label="Amount">
              <TextInput value={quotation.amount} onChange={(event) => setQuotation({ ...quotation, amount: event.target.value })} placeholder="42000" />
            </Field>
            <Field label="Currency">
              <TextInput value={quotation.currency} onChange={(event) => setQuotation({ ...quotation, currency: event.target.value })} />
            </Field>
            <Field label="Valid until">
              <TextInput type="date" value={quotation.validity_date} onChange={(event) => setQuotation({ ...quotation, validity_date: event.target.value })} />
            </Field>
            <Field label="Quotation status">
              <Select value={quotation.status} onChange={(event) => setQuotation({ ...quotation, status: event.target.value })}>
                {['Draft', 'Prepared', 'Sent', 'Accepted', 'Expired'].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Terms" className="sm:col-span-2">
              <TextArea rows={2} value={quotation.terms} onChange={(event) => setQuotation({ ...quotation, terms: event.target.value })} placeholder="Payment terms, lead time, freight basis" />
            </Field>
            <div className="sm:col-span-2">
              <button type="button" onClick={saveQuotation} disabled={saving} className="rounded-full bg-void px-5 py-2.5 text-sm font-bold text-void-foreground disabled:opacity-60">
                Record quotation
              </button>
            </div>
          </div>
        </section>

        <section>
          <h3 className="tech-label">Internal notes (never shown to customers)</h3>
          <div className="mt-3 space-y-2">
            {notes.map((entry) => (
              <div key={entry.id} className="rounded-xl border border-border p-3 text-sm">
                <p>{entry.note}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {entry.author_name} · {formatDate(entry.created_date, true)}
                </p>
              </div>
            ))}
            {notes.length === 0 && <p className="text-sm text-muted-foreground">No internal notes yet.</p>}
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <TextArea rows={2} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Add an internal note for the team" />
            <button type="button" onClick={addNote} className="w-fit rounded-full border border-border px-5 py-2.5 text-sm font-bold">
              Add note
            </button>
          </div>
        </section>
      </div>
    </FormOverlay>
  );
}