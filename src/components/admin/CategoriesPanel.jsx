import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Field, FormOverlay, ListInput, TextArea, TextInput, Toggle } from '@/components/admin/AdminField';
import { useAdminSession } from '@/lib/admin';
import { getAllCategories } from '@/lib/catalog';
import { logActivity } from '@/lib/enquiries';
import { slugify } from '@/lib/brand';

const blank = () => ({ name: '', slug: '', description: '', applications: [], image: '', display_order: 99, is_published: true });

export default function CategoriesPanel() {
  const { user } = useAdminSession();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      setRows((await getAllCategories()) || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const update = (patch) => setEditing((current) => ({ ...current, ...patch }));

  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      update({ image: file_url });
    } catch (uploadError) {
      setError('The image could not be uploaded.');
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    if (!editing.name.trim()) {
      setError('A category name is required.');
      return;
    }
    setSaving(true);
    setError('');
    const payload = { ...editing, slug: editing.slug?.trim() || slugify(editing.name) };
    const id = payload.id;
    delete payload.id;
    delete payload.created_date;
    delete payload.updated_date;
    delete payload.created_by_id;

    try {
      if (id) {
        await base44.entities.Category.update(id, payload);
        await logActivity({ action: `Category updated — ${payload.name}`, entity_type: 'Category', entity_id: id, detail: payload.is_published ? 'Published' : 'Hidden', actor: user });
      } else {
        const created = await base44.entities.Category.create(payload);
        await logActivity({ action: `Category created — ${payload.name}`, entity_type: 'Category', entity_id: created.id, detail: 'New category', actor: user });
      }
      setEditing(null);
      load();
    } catch (saveError) {
      setError('The category could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (row) => {
    await base44.entities.Category.delete(row.id);
    await logActivity({ action: `Category deleted — ${row.name}`, entity_type: 'Category', entity_id: row.id, detail: 'Record removed', actor: user });
    setEditing(null);
    load();
  };

  const move = async (row, direction) => {
    await base44.entities.Category.update(row.id, { display_order: Math.max(1, (row.display_order || 1) + direction) });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold">Categories</h1>
          <p className="mt-1 text-sm text-muted-foreground">Categories appear in the navigation, homepage grid and product filters.</p>
        </div>
        <button type="button" onClick={() => setEditing(blank())} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
          <Plus className="h-4 w-4" /> New category
        </button>
      </div>

      {loading ? (
        <div className="panel h-56 animate-pulse bg-secondary/50" aria-busy="true" />
      ) : (
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Applications</th>
                <th className="px-4 py-3">Visibility</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-border/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button type="button" onClick={() => move(row, -1)} className="rounded border border-border px-2 text-xs">
                        ↑
                      </button>
                      <span className="w-6 text-center text-xs">{row.display_order || '—'}</span>
                      <button type="button" onClick={() => move(row, 1)} className="rounded border border-border px-2 text-xs">
                        ↓
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="block font-semibold">{row.name}</span>
                    <span className="block text-xs text-muted-foreground">/{row.slug}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{(row.applications || []).join(' · ') || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${row.is_published ? 'bg-success/15 text-success' : 'bg-secondary text-muted-foreground'}`}>
                      {row.is_published ? 'Published' : 'Hidden'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button type="button" onClick={() => setEditing(row)} className="rounded-full border border-border px-3 py-1.5 text-xs font-bold">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <FormOverlay title={editing.id ? `Edit ${editing.name}` : 'New category'} onClose={() => setEditing(null)} onSave={save} saving={saving}>
          <div className="space-y-5">
            {error && <p className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" required>
                <TextInput value={editing.name} onChange={(event) => update({ name: event.target.value, slug: editing.slug || slugify(event.target.value) })} />
              </Field>
              <Field label="URL slug">
                <TextInput value={editing.slug} onChange={(event) => update({ slug: slugify(event.target.value) })} />
              </Field>
            </div>
            <Field label="Description" hint="Shown on the category card and page.">
              <TextArea rows={3} value={editing.description} onChange={(event) => update({ description: event.target.value })} />
            </Field>
            <ListInput label="Key applications" value={editing.applications} onChange={(applications) => update({ applications })} placeholder="Shipping, Storage, Export" />
            <Field label="Category image" hint="Stored publicly — anyone with the link can open it.">
              <div className="mt-2 flex flex-wrap items-center gap-3">
                {editing.image && <img src={editing.image} alt="" className="h-16 w-24 rounded-lg border border-border object-cover" />}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-bold hover:bg-accent">
                  {uploading ? 'Uploading…' : editing.image ? 'Replace image' : 'Upload image'}
                  <input type="file" accept="image/*" className="hidden" onChange={uploadImage} />
                </label>
              </div>
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Display order">
                <TextInput type="number" min="1" value={editing.display_order} onChange={(event) => update({ display_order: Number(event.target.value) })} />
              </Field>
              <Toggle label="Published" hint="Hidden categories leave the website but stay in the dashboard." checked={editing.is_published} onChange={(is_published) => update({ is_published })} />
            </div>
            {editing.id && (
              <button type="button" onClick={() => remove(editing)} className="rounded-full bg-destructive px-5 py-2.5 text-sm font-bold text-destructive-foreground">
                Delete this category
              </button>
            )}
          </div>
        </FormOverlay>
      )}
    </div>
  );
}