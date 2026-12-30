import { useCallback, useEffect, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import ProductForm from '@/components/admin/ProductForm';
import { formatDate, useAdminSession } from '@/lib/admin';
import { getAllCategories, getAllProducts } from '@/lib/catalog';
import { logActivity } from '@/lib/enquiries';

export default function ProductsPanel() {
  const { user } = useAdminSession();
  const [rows, setRows] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [term, setTerm] = useState('');
  const [visibility, setVisibility] = useState('');
  const [editing, setEditing] = useState(null);
  const [confirmId, setConfirmId] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    const query = {};
    if (term.trim()) query.name = { $regex: term.trim(), $options: 'i' };
    if (visibility === 'published') query.is_published = true;
    if (visibility === 'draft') query.is_published = false;
    if (visibility === 'featured') query.is_featured = true;
    try {
      const result = await getAllProducts(query, { limit: 60 });
      setRows(result.items || []);
    } finally {
      setLoading(false);
    }
  }, [term, visibility]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    getAllCategories().then((list) => setCategories(list || []));
  }, []);

  const toggle = async (row, patch, label) => {
    await base44.entities.Product.update(row.id, patch);
    await logActivity({ action: `${label} — ${row.name}`, entity_type: 'Product', entity_id: row.id, detail: label, actor: user });
    load();
  };

  const remove = async (row) => {
    await base44.entities.Product.delete(row.id);
    await logActivity({ action: `Product deleted — ${row.name}`, entity_type: 'Product', entity_id: row.id, detail: 'Record removed', actor: user });
    setConfirmId('');
    load();
  };

  const sampleCount = rows.filter((row) => row.is_demo).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold">Products</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage the catalogue. Only published products are visible on the website.
            {sampleCount > 0 && <span className="text-foreground"> {sampleCount} sample record(s) shown — replace them with your real catalogue.</span>}
          </p>
        </div>
        <button type="button" onClick={() => setEditing({})} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
          <Plus className="h-4 w-4" /> New product
        </button>
      </div>

      <div className="panel grid gap-4 p-5 sm:grid-cols-2">
        <label className="block">
          <span className="tech-label">Search by name</span>
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-input bg-card px-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input value={term} onChange={(event) => setTerm(event.target.value)} placeholder="Product name" className="h-10 w-full bg-transparent text-sm outline-none" />
          </div>
        </label>
        <label className="block">
          <span className="tech-label">Show</span>
          <select value={visibility} onChange={(event) => setVisibility(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm">
            <option value="">All products</option>
            <option value="published">Published only</option>
            <option value="draft">Drafts only</option>
            <option value="featured">Featured only</option>
          </select>
        </label>
      </div>

      {loading ? (
        <div className="panel h-64 animate-pulse bg-secondary/50" aria-busy="true" />
      ) : rows.length === 0 ? (
        <div className="panel p-10 text-center">
          <h2 className="font-heading text-lg font-bold">No products found</h2>
          <p className="mt-2 text-sm text-muted-foreground">Adjust the filters, or add your first product.</p>
        </div>
      ) : (
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Specs</th>
                <th className="px-4 py-3">State</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-border/60">
                  <td className="px-4 py-3">
                    <span className="block font-semibold">{row.name}</span>
                    <span className="block font-mono text-xs text-muted-foreground">{row.sku || row.slug}</span>
                    {row.is_demo && <span className="mt-1 inline-block rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">Sample</span>}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{row.category_name || '—'}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{[row.material, row.ply, row.gsm, row.flute_type].filter(Boolean).join(' · ') || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${row.is_published ? 'bg-success/15 text-success' : 'bg-secondary text-muted-foreground'}`}>
                        {row.is_published ? 'Published' : 'Draft'}
                      </span>
                      {row.is_featured && <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">Featured</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(row.updated_date || row.created_date)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      <button type="button" onClick={() => setEditing(row)} className="rounded-full border border-border px-3 py-1.5 text-xs font-bold">
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => toggle(row, { is_published: !row.is_published }, row.is_published ? 'Unpublished' : 'Published')}
                        className="rounded-full border border-border px-3 py-1.5 text-xs font-bold"
                      >
                        {row.is_published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggle(row, { is_featured: !row.is_featured }, row.is_featured ? 'Removed from featured' : 'Marked featured')}
                        className="rounded-full border border-border px-3 py-1.5 text-xs font-bold"
                      >
                        {row.is_featured ? 'Unfeature' : 'Feature'}
                      </button>
                      {row.is_published && (
                        <a href={`/product/${row.slug}`} target="_blank" rel="noreferrer" className="rounded-full border border-border px-3 py-1.5 text-xs font-bold">
                          Preview
                        </a>
                      )}
                      {confirmId === row.id ? (
                        <button type="button" onClick={() => remove(row)} className="rounded-full bg-destructive px-3 py-1.5 text-xs font-bold text-destructive-foreground">
                          Confirm delete
                        </button>
                      ) : (
                        <button type="button" onClick={() => setConfirmId(row.id)} className="rounded-full border border-border px-3 py-1.5 text-xs font-bold text-muted-foreground">
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <ProductForm
          product={editing.id ? editing : null}
          categories={categories}
          user={user}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            load();
          }}
        />
      )}
    </div>
  );
}