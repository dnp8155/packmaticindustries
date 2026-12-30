import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Field, ListInput, SectionCard, TextArea, TextInput } from '@/components/admin/AdminField';
import { DEFAULT_SETTINGS } from '@/lib/brand';
import { logActivity } from '@/lib/enquiries';
import { useAdminSession } from '@/lib/admin';

export default function SettingsPanel() {
  const { user } = useAdminSession();
  const [form, setForm] = useState(DEFAULT_SETTINGS);
  const [recordId, setRecordId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    base44.entities.SiteSettings.list({ sort: '-updated_date', limit: 1 }).then((result) => {
      const record = (result?.items || [])[0];
      if (!alive) return;
      if (record) {
        setRecordId(record.id);
        setForm({ ...DEFAULT_SETTINGS, ...record });
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  const update = (patch) => setForm((current) => ({ ...current, ...patch }));

  const uploadLogo = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setLogoUploading(true);
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      update({ logo_url: file_url });
    } catch (uploadError) {
      setError('The logo could not be uploaded. Please try a smaller image.');
    } finally {
      setLogoUploading(false);
    }
  };

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    const payload = { ...form };
    delete payload.id;
    delete payload.created_date;
    delete payload.updated_date;
    delete payload.created_by_id;

    try {
      if (recordId) await base44.entities.SiteSettings.update(recordId, payload);
      else {
        const created = await base44.entities.SiteSettings.create(payload);
        setRecordId(created.id);
      }
      await logActivity({ action: 'Site settings updated', entity_type: 'SiteSettings', entity_id: recordId || 'new', detail: 'Company, contact or content settings', actor: user });
      setMessage('Settings saved. Public pages update immediately.');
    } catch (saveError) {
      setError('Settings could not be saved. Only an admin account can change these.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold">Site settings</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Company, contact, brand and content details used across the public website. Admin access only.
          </p>
        </div>
        <button type="submit" disabled={saving} className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground disabled:opacity-60">
          {saving ? 'Saving…' : 'Save settings'}
        </button>
      </div>

      {message && <p className="rounded-xl bg-success/10 p-4 text-sm text-success">{message}</p>}
      {error && <p className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">{error}</p>}

      <SectionCard
        title="Company"
        description="The name shown in the navigation, footer and page titles. Replace the placeholder with your registered business name."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Company name" required>
            <TextInput value={form.company_name || ''} onChange={(event) => update({ company_name: event.target.value })} />
          </Field>
          <Field label="Tagline">
            <TextInput value={form.tagline || ''} onChange={(event) => update({ tagline: event.target.value })} />
          </Field>
          <Field label="Logo" hint="PNG or SVG with a transparent background works best.">
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-bold hover:bg-accent">
                {logoUploading ? 'Uploading…' : 'Upload logo'}
                <input type="file" accept="image/png,image/svg+xml,image/jpeg,image/webp" className="hidden" onChange={uploadLogo} />
              </label>
              {form.logo_url && (
                <button type="button" onClick={() => update({ logo_url: '' })} className="text-xs font-semibold text-muted-foreground hover:text-destructive">
                  Remove logo
                </button>
              )}
              <span className="text-xs text-muted-foreground">Stored publicly — anyone with the link can open it.</span>
            </div>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Primary colour" hint="Buttons and highlights">
              <input
                type="color"
                value={form.primary_color || '#D99B48'}
                onChange={(event) => update({ primary_color: event.target.value })}
                className="mt-2 h-11 w-full cursor-pointer rounded-xl border border-input bg-card p-1"
              />
            </Field>
            <Field label="Text colour" hint="Headline and body ink">
              <input
                type="color"
                value={form.ink_color || '#172D46'}
                onChange={(event) => update({ ink_color: event.target.value })}
                className="mt-2 h-11 w-full cursor-pointer rounded-xl border border-input bg-card p-1"
              />
            </Field>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Contact & WhatsApp" description="Leave a field blank to hide that action on the website — no invented numbers are ever shown.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Phone number">
            <TextInput value={form.phone || ''} onChange={(event) => update({ phone: event.target.value })} placeholder="+91 …" />
          </Field>
          <Field label="Email address">
            <TextInput type="email" value={form.email || ''} onChange={(event) => update({ email: event.target.value })} />
          </Field>
          <Field label="WhatsApp number" hint="Include the country code, e.g. 9198XXXXXXXX. WhatsApp actions are hidden until this is set.">
            <TextInput value={form.whatsapp_number || ''} onChange={(event) => update({ whatsapp_number: event.target.value })} />
          </Field>
          <Field label="Country">
            <TextInput value={form.country || ''} onChange={(event) => update({ country: event.target.value })} />
          </Field>
          <Field label="Address line 1">
            <TextInput value={form.address_line1 || ''} onChange={(event) => update({ address_line1: event.target.value })} />
          </Field>
          <Field label="Address line 2">
            <TextInput value={form.address_line2 || ''} onChange={(event) => update({ address_line2: event.target.value })} />
          </Field>
          <Field label="City">
            <TextInput value={form.city || ''} onChange={(event) => update({ city: event.target.value })} />
          </Field>
          <Field label="State">
            <TextInput value={form.state || ''} onChange={(event) => update({ state: event.target.value })} />
          </Field>
          <Field label="Map embed URL" className="sm:col-span-2" hint="Paste the embed link from your map provider to show a map on the contact page.">
            <TextInput value={form.map_embed_url || ''} onChange={(event) => update({ map_embed_url: event.target.value })} />
          </Field>
        </div>
      </SectionCard>

      <SectionCard title="Social links" description="Leave blank to hide.">
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            ['social_linkedin', 'LinkedIn URL'],
            ['social_instagram', 'Instagram URL'],
            ['social_facebook', 'Facebook URL'],
            ['social_x', 'X (Twitter) URL'],
          ].map(([key, label]) => (
            <Field key={key} label={label}>
              <TextInput value={form[key] || ''} onChange={(event) => update({ [key]: event.target.value })} />
            </Field>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Homepage hero" description="The first message visitors read.">
        <div className="grid gap-5">
          <Field label="Eyebrow label">
            <TextInput value={form.hero_eyebrow || ''} onChange={(event) => update({ hero_eyebrow: event.target.value })} />
          </Field>
          <Field label="Headline">
            <TextInput value={form.hero_headline || ''} onChange={(event) => update({ hero_headline: event.target.value })} />
          </Field>
          <Field label="Supporting text">
            <TextArea rows={3} value={form.hero_subtext || ''} onChange={(event) => update({ hero_subtext: event.target.value })} />
          </Field>
        </div>
      </SectionCard>

      <SectionCard title="SEO defaults" description="Used for page titles, meta descriptions and search listings.">
        <div className="grid gap-5">
          <Field label="Default page title">
            <TextInput value={form.seo_title || ''} onChange={(event) => update({ seo_title: event.target.value })} />
          </Field>
          <Field label="Default meta description">
            <TextArea rows={3} value={form.seo_description || ''} onChange={(event) => update({ seo_description: event.target.value })} />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        title="Legal pages"
        description="Leave blank to use the neutral baseline wording currently shown. Have your final policy reviewed before publishing."
      >
        <div className="grid gap-5">
          <Field label="Privacy policy" hint="One paragraph per line.">
            <TextArea rows={6} value={form.privacy_content || ''} onChange={(event) => update({ privacy_content: event.target.value })} />
          </Field>
          <Field label="Terms & conditions" hint="One paragraph per line.">
            <TextArea rows={6} value={form.terms_content || ''} onChange={(event) => update({ terms_content: event.target.value })} />
          </Field>
        </div>
      </SectionCard>

      <div className="flex justify-end">
        <button type="submit" disabled={saving} className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground disabled:opacity-60">
          {saving ? 'Saving…' : 'Save settings'}
        </button>
      </div>
    </form>
  );
}