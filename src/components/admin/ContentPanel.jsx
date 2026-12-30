import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Field, FormOverlay, ListInput, TextArea, TextInput, Toggle } from '@/components/admin/AdminField';
import { useAdminSession } from '@/lib/admin';
import { getAllFaqs, getAllIndustries } from '@/lib/catalog';
import { logActivity } from '@/lib/enquiries';
import { slugify } from '@/lib/brand';

const blankFaq = () => ({ question: '', answer: '', display_order: 99, is_published: true });
const blankIndustry = () => ({ name: '', slug: '', tagline: '', description: '', image: '', needs: [], recommended: [], customization: [], display_order: 99, is_published: true });

export default function ContentPanel() {
  const { user } = useAdminSession();
  const [faqs, setFaqs] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [faqEditor, setFaqEditor] = useState(null);
  const [industryEditor, setIndustryEditor] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const [faqRows, industryRows] = await Promise.all([getAllFaqs(), getAllIndustries()]);
      setFaqs(faqRows || []);
      setIndustries(industryRows || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const stripMeta = (payload) => {
    const clean = { ...payload };
    delete clean.id;
    delete clean.created_date;
    delete clean.updated_date;
    delete clean.created_by_id;
    return clean;
  };

  const saveFaq = async () => {
    if (!faqEditor.question.trim() || !faqEditor.answer.trim()) {
      setError('A question and answer are both required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const payload = stripMeta(faqEditor);
      if (faqEditor.id) await base44.entities.Faq.update(faqEditor.id, payload);
      else await base44.entities.Faq.create(payload);
      await logActivity({ action: `FAQ ${faqEditor.id ? 'updated' : 'created'}`, entity_type: 'Faq', entity_id: faqEditor.id || 'new', detail: payload.question, actor: user });
      setFaqEditor(null);
      load();
    } catch (saveError) {
      setError('The FAQ could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  const saveIndustry = async () => {
    if (!industryEditor.name.trim()) {
      setError('An industry name is required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const payload = stripMeta({ ...industryEditor, slug: industryEditor.slug?.trim() || slugify(industryEditor.name) });
      if (industryEditor.id) await base44.entities.Industry.update(industryEditor.id, payload);
      else await base44.entities.Industry.create(payload);
      await logActivity({ action: `Industry ${industryEditor.id ? 'updated' : 'created'} — ${payload.name}`, entity_type: 'Industry', entity_id: industryEditor.id || 'new', detail: payload.tagline, actor: user });
      setIndustryEditor(null);
      load();
    } catch (saveError) {
      setError('The industry section could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  const uploadImage = async (event, apply) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      apply(file_url);
    } catch (uploadError) {
      setError('The image could not be uploaded.');
    } finally {
      setUploading(false);
    }
  };

  const removeFaq = async (row) => {
    await base44.entities.Faq.delete(row.id);
    await logActivity({ action: 'FAQ deleted', entity_type: 'Faq', entity_id: row.id, detail: row.question, actor: user });
    setFaqEditor(null);
    load();
  };

  const removeIndustry = async (row) => {
    await base44.entities.Industry.delete(row.id);
    await logActivity({ action: 'Industry section deleted', entity_type: 'Industry', entity_id: row.id, detail: row.name, actor: user });
    setIndustryEditor(null);
    load();
  };

  if (loading) return <div className="panel h-64 animate-pulse bg-secondary/50" aria-busy="true" />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold">Content</h1>
        <p className="mt-1 text-sm text-muted-foreground">Frequently asked questions and the industry sections shown on the homepage and industries page.</p>
      </div>

      {error && <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">{error}</p>}

      <section className="panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-lg font-extrabold">FAQs</h2>
          <button type="button" onClick={() => setFaqEditor(blankFaq())} className="inline-flex items-center gap-2 rounded-full bg-void px-4 py-2.5 text-xs font-bold text-void-foreground">
            <Plus className="h-3.5 w-3.5" /> Add FAQ
          </button>
        </div>
        <ul className="mt-5 divide-y divide-border">
          {faqs.map((row) => (
            <li key={row.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
              <div className="max-w-2xl">
                <p className="font-semibold">{row.question}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{row.answer}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${row.is_published ? 'bg-success/15 text-success' : 'bg-secondary text-muted-foreground'}`}>
                  {row.is_published ? 'Published' : 'Hidden'}
                </span>
                <button type="button" onClick={() => setFaqEditor(row)} className="rounded-full border border-border px-3 py-1.5 text-xs font-bold">
                  Edit
                </button>
              </div>
            </li>
          ))}
          {faqs.length === 0 && <li className="py-4 text-sm text-muted-foreground">No FAQs yet.</li>}
        </ul>
      </section>

      <section className="panel p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-lg font-extrabold">Industry sections</h2>
          <button type="button" onClick={() => setIndustryEditor(blankIndustry())} className="inline-flex items-center gap-2 rounded-full bg-void px-4 py-2.5 text-xs font-bold text-void-foreground">
            <Plus className="h-3.5 w-3.5" /> Add industry
          </button>
        </div>
        <ul className="mt-5 divide-y divide-border">
          {industries.map((row) => (
            <li key={row.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
              <div className="flex items-start gap-4">
                {row.image && <img src={row.image} alt="" className="h-14 w-20 rounded-lg border border-border object-cover" />}
                <div>
                  <p className="font-semibold">{row.name}</p>
                  <p className="text-sm text-muted-foreground">{row.tagline}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${row.is_published ? 'bg-success/15 text-success' : 'bg-secondary text-muted-foreground'}`}>
                  {row.is_published ? 'Published' : 'Hidden'}
                </span>
                <button type="button" onClick={() => setIndustryEditor(row)} className="rounded-full border border-border px-3 py-1.5 text-xs font-bold">
                  Edit
                </button>
              </div>
            </li>
          ))}
          {industries.length === 0 && <li className="py-4 text-sm text-muted-foreground">No industry sections yet.</li>}
        </ul>
      </section>

      {faqEditor && (
        <FormOverlay title={faqEditor.id ? 'Edit FAQ' : 'New FAQ'} onClose={() => setFaqEditor(null)} onSave={saveFaq} saving={saving}>
          <div className="space-y-5">
            <Field label="Question" required>
              <TextInput value={faqEditor.question} onChange={(event) => setFaqEditor({ ...faqEditor, question: event.target.value })} />
            </Field>
            <Field label="Answer" required>
              <TextArea rows={5} value={faqEditor.answer} onChange={(event) => setFaqEditor({ ...faqEditor, answer: event.target.value })} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Display order">
                <TextInput type="number" min="1" value={faqEditor.display_order} onChange={(event) => setFaqEditor({ ...faqEditor, display_order: Number(event.target.value) })} />
              </Field>
              <Toggle label="Published" checked={faqEditor.is_published} onChange={(is_published) => setFaqEditor({ ...faqEditor, is_published })} />
            </div>
            {faqEditor.id && (
              <button type="button" onClick={() => removeFaq(faqEditor)} className="rounded-full bg-destructive px-5 py-2.5 text-sm font-bold text-destructive-foreground">
                Delete this FAQ
              </button>
            )}
          </div>
        </FormOverlay>
      )}

      {industryEditor && (
        <FormOverlay title={industryEditor.id ? `Edit ${industryEditor.name}` : 'New industry section'} onClose={() => setIndustryEditor(null)} onSave={saveIndustry} saving={saving}>
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Industry name" required>
                <TextInput value={industryEditor.name} onChange={(event) => setIndustryEditor({ ...industryEditor, name: event.target.value, slug: industryEditor.slug || slugify(event.target.value) })} />
              </Field>
              <Field label="Anchor slug">
                <TextInput value={industryEditor.slug} onChange={(event) => setIndustryEditor({ ...industryEditor, slug: slugify(event.target.value) })} />
              </Field>
            </div>
            <Field label="Tagline">
              <TextInput value={industryEditor.tagline} onChange={(event) => setIndustryEditor({ ...industryEditor, tagline: event.target.value })} />
            </Field>
            <Field label="Description">
              <TextArea rows={3} value={industryEditor.description} onChange={(event) => setIndustryEditor({ ...industryEditor, description: event.target.value })} />
            </Field>
            <Field label="Image" hint="Stored publicly — anyone with the link can open it.">
              <div className="mt-2 flex flex-wrap items-center gap-3">
                {industryEditor.image && <img src={industryEditor.image} alt="" className="h-16 w-24 rounded-lg border border-border object-cover" />}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-bold hover:bg-accent">
                  {uploading ? 'Uploading…' : industryEditor.image ? 'Replace image' : 'Upload image'}
                  <input type="file" accept="image/*" className="hidden" onChange={(event) => uploadImage(event, (file_url) => setIndustryEditor((current) => ({ ...current, image: file_url })))} />
                </label>
              </div>
            </Field>
            <div className="grid gap-5">
              <ListInput label="Packaging needs" value={industryEditor.needs} onChange={(needs) => setIndustryEditor({ ...industryEditor, needs })} placeholder="Moisture tolerance, Stack strength" />
              <ListInput label="Recommended categories" value={industryEditor.recommended} onChange={(recommended) => setIndustryEditor({ ...industryEditor, recommended })} placeholder="Corrugated Boxes, Printed Cartons" />
              <ListInput label="Common customisations" value={industryEditor.customization} onChange={(customization) => setIndustryEditor({ ...industryEditor, customization })} placeholder="Multicolour print, Custom sizes" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Display order">
                <TextInput type="number" min="1" value={industryEditor.display_order} onChange={(event) => setIndustryEditor({ ...industryEditor, display_order: Number(event.target.value) })} />
              </Field>
              <Toggle label="Published" checked={industryEditor.is_published} onChange={(is_published) => setIndustryEditor({ ...industryEditor, is_published })} />
            </div>
            {industryEditor.id && (
              <button type="button" onClick={() => removeIndustry(industryEditor)} className="rounded-full bg-destructive px-5 py-2.5 text-sm font-bold text-destructive-foreground">
                Delete this section
              </button>
            )}
          </div>
        </FormOverlay>
      )}
    </div>
  );
}