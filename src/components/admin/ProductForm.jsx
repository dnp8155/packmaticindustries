import { useMemo, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Field, FormOverlay, ListInput, Select, TextArea, TextInput, Toggle } from '@/components/admin/AdminField';
import { slugify } from '@/lib/brand';
import { logActivity } from '@/lib/enquiries';

const blank = () => ({
  name: '',
  slug: '',
  sku: '',
  category_slug: '',
  category_name: '',
  short_description: '',
  full_description: '',
  images: [],
  material: '',
  ply: '',
  gsm: '',
  flute_type: '',
  dimensions: [],
  printing_options: [],
  finishing_options: [],
  applications: [],
  minimum_quantity: '',
  price_visibility: 'request_quote',
  price: '',
  availability: 'review_required',
  is_featured: false,
  is_published: false,
  seo_title: '',
  seo_description: '',
});

export default function ProductForm({ product, categories, onClose, onSaved, user }) {
  const [form, setForm] = useState(() => (product ? { ...blank(), ...product } : blank()));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const update = (patch) => setForm((current) => ({ ...current, ...patch }));
  const existing = useMemo(() => Boolean(product?.id), [product]);

  const uploadImages = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError('');
    try {
      const uploaded = [];
      for (const file of files) {
        const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
        uploaded.push(file_url);
      }
      update({ images: [...(form.images || []), ...uploaded] });
    } catch (uploadError) {
      setError('One of the images could not be uploaded. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    if (!form.name.trim()) {
      setError('A product name is required.');
      return;
    }
    setSaving(true);
    setError('');
    const selected = categories.find((category) => category.slug === form.category_slug);
    const payload = {
      ...form,
      slug: form.slug?.trim() || slugify(form.name),
      category_name: selected?.name || form.category_name || '',
    };
    delete payload.id;
    delete payload.created_date;
    delete payload.updated_date;
    delete payload.created_by_id;

    try {
      if (existing) {
        await base44.entities.Product.update(product.id, payload);
        await logActivity({ action: `Product updated — ${payload.name}`, entity_type: 'Product', entity_id: product.id, detail: payload.is_published ? 'Published' : 'Saved as draft', actor: user });
      } else {
        const created = await base44.entities.Product.create(payload);
        await logActivity({ action: `Product created — ${payload.name}`, entity_type: 'Product', entity_id: created.id, detail: payload.is_published ? 'Published' : 'Draft', actor: user });
      }
      onSaved();
    } catch (saveError) {
      setError('The product could not be saved. Check the required fields and try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormOverlay
      title={existing ? `Edit ${product.name}` : 'New product'}
      subtitle="Only published products appear on the public website."
      onClose={onClose}
      onSave={save}
      saving={saving}
      saveLabel={form.is_published ? 'Save & publish' : 'Save product'}
    >
      <div className="space-y-6">
        {error && <p className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Product name" required>
            <TextInput value={form.name} onChange={(event) => update({ name: event.target.value, slug: form.slug || slugify(event.target.value) })} />
          </Field>
          <Field label="URL slug" hint="Used in the product page address.">
            <TextInput value={form.slug} onChange={(event) => update({ slug: slugify(event.target.value) })} />
          </Field>
          <Field label="SKU / internal reference">
            <TextInput value={form.sku} onChange={(event) => update({ sku: event.target.value })} />
          </Field>
          <Field label="Category">
            <Select value={form.category_slug} onChange={(event) => update({ category_slug: event.target.value })}>
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Short description" className="sm:col-span-2" hint="Shown on product cards.">
            <TextArea rows={2} value={form.short_description} onChange={(event) => update({ short_description: event.target.value })} />
          </Field>
          <Field label="Full description" className="sm:col-span-2">
            <TextArea rows={4} value={form.full_description} onChange={(event) => update({ full_description: event.target.value })} />
          </Field>
        </div>

        <div>
          <p className="tech-label">Product images</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {(form.images || []).map((url) => (
              <div key={url} className="relative h-24 w-24 overflow-hidden rounded-xl border border-border">
                <img src={url} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => update({ images: form.images.filter((entry) => entry !== url) })}
                  className="absolute right-1 top-1 rounded-full bg-void/80 px-2 py-0.5 text-[10px] font-bold text-void-foreground"
                >
                  Remove
                </button>
              </div>
            ))}
            <label className="grid h-24 w-24 cursor-pointer place-items-center rounded-xl border border-dashed border-border text-xs font-bold hover:bg-accent">
              {uploading ? 'Adding…' : 'Add image'}
              <input type="file" accept="image/*" multiple className="hidden" onChange={uploadImages} />
            </label>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Images are stored publicly — anyone with the link can open them. Without an image the product shows a technical illustration.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Material">
            <TextInput value={form.material} onChange={(event) => update({ material: event.target.value })} />
          </Field>
          <Field label="Ply">
            <TextInput value={form.ply} onChange={(event) => update({ ply: event.target.value })} />
          </Field>
          <Field label="GSM">
            <TextInput value={form.gsm} onChange={(event) => update({ gsm: event.target.value })} />
          </Field>
          <Field label="Flute type">
            <TextInput value={form.flute_type} onChange={(event) => update({ flute_type: event.target.value })} />
          </Field>
          <Field label="Minimum order quantity" hint="Leave blank to show “confirmed after review”.">
            <TextInput value={form.minimum_quantity} onChange={(event) => update({ minimum_quantity: event.target.value })} />
          </Field>
          <Field label="Availability">
            <Select value={form.availability} onChange={(event) => update({ availability: event.target.value })}>
              <option value="review_required">Requirement review</option>
              <option value="available">Available</option>
              <option value="made_to_order">Made to order</option>
            </Select>
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <ListInput label="Available dimensions" value={form.dimensions} onChange={(dimensions) => update({ dimensions })} placeholder="300 × 200 × 150 mm, Custom sizes" />
          <ListInput label="Intended applications" value={form.applications} onChange={(applications) => update({ applications })} placeholder="Shipping, Storage" />
          <ListInput label="Printing options" value={form.printing_options} onChange={(printing_options) => update({ printing_options })} placeholder="Plain, One colour, Full colour" />
          <ListInput label="Finishing options" value={form.finishing_options} onChange={(finishing_options) => update({ finishing_options })} placeholder="Matt lamination, Foil stamping" />
          <Field label="Price visibility">
            <Select value={form.price_visibility} onChange={(event) => update({ price_visibility: event.target.value })}>
              <option value="request_quote">Request a quote only</option>
              <option value="show_price">Show a price on the product page</option>
            </Select>
          </Field>
          {form.price_visibility === 'show_price' && (
            <Field label="Price display text" hint="Shown exactly as typed, e.g. “From ₹18 per box”.">
              <TextInput value={form.price} onChange={(event) => update({ price: event.target.value })} />
            </Field>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="SEO title">
            <TextInput value={form.seo_title} onChange={(event) => update({ seo_title: event.target.value })} />
          </Field>
          <Field label="SEO description">
            <TextInput value={form.seo_description} onChange={(event) => update({ seo_description: event.target.value })} />
          </Field>
        </div>

        <div className="grid gap-4 rounded-2xl border border-border p-4 sm:grid-cols-2">
          <Toggle label="Featured on the homepage" checked={form.is_featured} onChange={(is_featured) => update({ is_featured })} />
          <Toggle
            label="Published"
            hint="Drafts are visible to staff only — they never appear on the public website."
            checked={form.is_published}
            onChange={(is_published) => update({ is_published })}
          />
        </div>
      </div>
    </FormOverlay>
  );
}