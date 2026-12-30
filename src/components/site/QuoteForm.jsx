import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Loader2, Paperclip, Plus, Trash2, TriangleAlert } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { getCategories, getProductBySlug, getProductsBySlugs, getProductsForCategory } from '@/lib/catalog';
import { MEASUREMENT_UNITS, PRINTING_OPTIONS, STRENGTH_OPTIONS } from '@/lib/homeContent';
import { submitEnquiry } from '@/lib/enquiries';
import { companyName, whatsappLink } from '@/lib/brand';
import { useSiteSettings } from '@/lib/settings';
import WhatsAppButton from '@/components/site/WhatsAppButton';

const emptyItem = () => ({
  category_slug: '',
  category_name: '',
  product_slug: '',
  product_name: '',
  box_type: '',
  length: '',
  width: '',
  height: '',
  unit: 'mm',
  material: '',
  ply: '',
  printing: '',
  quantity: '',
  additional_requirements: '',
});

const STEPS = ['Your details', 'Packaging required', 'Delivery', 'Review'];

const inputClass =
  'mt-2 h-12 w-full border border-input bg-card px-4 text-sm outline-none transition-colors focus:border-primary';

const textareaClass =
  'mt-2 w-full border border-input bg-card px-4 py-3 text-sm outline-none focus:border-primary';

function Field({ label, children, required }) {
  return (
    <label className="block">
      <span className="tech-label">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
    </label>
  );
}

export default function QuoteForm({ initial = {} }) {
  const settings = useSiteSettings();
  const [step, setStep] = useState(0);
  const [categories, setCategories] = useState([]);
  const [categoryProducts, setCategoryProducts] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState(initial.attachment_name || '');

  const [contact, setContact] = useState({
    customer_name: initial.name || '',
    company_name: initial.company || '',
    email: initial.email || '',
    phone: initial.phone || '',
    whatsapp_number: '',
    city: '',
    state: '',
  });

  const [items, setItems] = useState([
    {
      ...emptyItem(),
      category_name: initial.category || '',
      product_slug: initial.product || '',
      box_type: initial.box_type || '',
      length: initial.length || '',
      width: initial.width || '',
      height: initial.height || '',
      unit: initial.unit || 'mm',
      material: initial.material || '',
      ply: initial.strength && initial.strength !== 'Not sure yet' ? initial.strength : '',
      printing: initial.printing || '',
      quantity: initial.quantity || '',
      additional_requirements: initial.intended_use ? `Intended use: ${initial.intended_use}` : '',
    },
  ]);

  const [meta, setMeta] = useState({
    delivery_location: initial.delivery_location || '',
    expected_timeframe: initial.timeframe || '',
    additional_requirements: initial.requirements || '',
    attachment_uri: initial.attachment_uri || '',
    attachment_name: initial.attachment_name || '',
    consent: false,
  });

  useEffect(() => {
    let alive = true;
    getCategories().then((rows) => alive && setCategories(rows || []));
    return () => {
      alive = false;
    };
  }, []);

  // A product link carries the product across from the catalogue.
  useEffect(() => {
    const slug = initial.products ? '' : initial.product;
    if (!slug) return;
    let alive = true;
    getProductBySlug(slug).then((product) => {
      if (!alive || !product) return;
      setItems((current) =>
        current.map((item, index) =>
          index === 0
            ? {
                ...item,
                product_slug: product.slug,
                product_name: product.name,
                category_slug: product.category_slug,
                category_name: product.category_name || item.category_name,
                box_type: item.box_type || product.ply || '',
                material: item.material || product.material || '',
              }
            : item
        )
      );
      loadCategoryProducts(product.category_slug);
    });
    return () => {
      alive = false;
    };
  }, []);

  // A consolidated quote list carries several formats across at once, so one
  // enquiry covers every requirement the buyer gathered in the catalogue.
  useEffect(() => {
    const slugs = String(initial.products || '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);
    if (slugs.length === 0) return;
    let alive = true;
    getProductsBySlugs(slugs).then((rows) => {
      if (!alive || rows.length === 0) return;
      setItems(
        rows.map((product) => ({
          ...emptyItem(),
          category_slug: product.category_slug || '',
          category_name: product.category_name || '',
          product_slug: product.slug,
          product_name: product.name,
          box_type: '',
          material: product.material || '',
          additional_requirements: [
            product.ply ? `Recorded construction: ${product.ply}` : '',
            product.dimensions?.length ? `Recorded sizes: ${product.dimensions.slice(0, 3).join(' · ')}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
        }))
      );
      rows.forEach((product) => loadCategoryProducts(product.category_slug));
    });
    return () => {
      alive = false;
    };
  }, []);

  // A category link carries the category name across; resolve it to the filter value.
  useEffect(() => {
    if (!categories.length) return;
    setItems((current) => {
      const resolved = current.map((item) => {
        if (item.category_slug || !item.category_name) return item;
        const needle = String(item.category_name).toLowerCase();
        const match =
          categories.find((category) => category.name.toLowerCase() === needle) ||
          categories.find((category) => category.name.toLowerCase().includes(needle) || needle.includes(category.name.toLowerCase()));
        return match ? { ...item, category_slug: match.slug, category_name: match.name } : item;
      });
      resolved.forEach((item) => item.category_slug && loadCategoryProducts(item.category_slug));
      return resolved;
    });
  }, [categories]);

  useEffect(() => {
    if (!contact.email) return;
    base44.auth
      .me()
      .then((user) => {
        if (!user) return;
        setContact((current) => ({
          ...current,
          customer_name: current.customer_name || user.full_name || '',
          email: current.email || user.email || '',
        }));
      })
      .catch(() => {});
  }, [contact.email]);

  const updateItem = (index, patch) =>
    setItems((current) => current.map((item, i) => (i === index ? { ...item, ...patch } : item)));

  const loadCategoryProducts = async (slug) => {
    if (!slug || categoryProducts[slug]) return;
    const rows = await getProductsForCategory(slug, { limit: 24 });
    setCategoryProducts((current) => ({ ...current, [slug]: rows }));
  };

  const totals = useMemo(() => ({ items: items.length }), [items]);

  const validate = (target) => {
    const next = {};
    if (target === 0) {
      if (!contact.customer_name.trim()) next.customer_name = 'Please enter your name';
      if (!/^\S+@\S+\.\S+$/.test(contact.email.trim())) next.email = 'Enter a valid business email';
      if (contact.phone.replace(/\D/g, '').length < 8) next.phone = 'Enter a contactable phone number';
    }
    if (target === 1) {
      items.forEach((item, index) => {
        if (!item.category_name && !item.box_type) next[`item-${index}-category`] = 'Choose a packaging category or box type';
        if (!item.quantity) next[`item-${index}-quantity`] = 'Add an approximate quantity';
      });
    }
    if (target === 2) {
      if (!meta.delivery_location.trim()) next.delivery_location = 'Tell us where this needs to be delivered';
      if (!meta.consent) next.consent = 'Please confirm we may contact you about this enquiry';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goTo = (target) => {
    if (target > step && !validate(step)) return;
    setStep(target);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setErrors({ attachment: 'Please upload a file under 8 MB' });
      return;
    }
    setUploading(true);
    setErrors({});
    try {
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
      setMeta((current) => ({ ...current, attachment_uri: file_uri, attachment_name: file.name }));
      setFileName(file.name);
    } catch (error) {
      setErrors({ attachment: 'The file could not be uploaded. You can also email it to us after submitting.' });
    } finally {
      setUploading(false);
    }
  };

  const submit = async () => {
    if (!validate(0) || !validate(1) || !validate(2)) {
      setStep(0);
      return;
    }
    setStatus('submitting');
    try {
      const result = await submitEnquiry({ contact, items, meta: { ...meta, source: initial.source || 'quote-form' } });
      setReference(result.reference);
      setStatus('done');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setErrors({ submit: error.message });
      setStatus('idle');
    }
  };

  if (status === 'done') {
    return (
      <div className="panel p-8 lg:p-12">
        <span className="grid h-14 w-14 place-items-center bg-success text-success-foreground">
          <Check className="h-7 w-7" />
        </span>
        <h2 className="mt-6 font-heading text-2xl font-extrabold">Enquiry received</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Your enquiry reference is <strong className="font-mono text-foreground">{reference}</strong>. Our team reviews the
          specification and responds with the available options and pricing.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-border p-4">
            <p className="tech-label">Items requested</p>
            <p className="mt-1 font-heading text-xl font-extrabold">{totals.items}</p>
          </div>
          <div className="rounded-2xl border border-border p-4">
            <p className="tech-label">Delivery location</p>
            <p className="mt-1 text-sm font-semibold">{meta.delivery_location}</p>
          </div>
          <div className="rounded-2xl border border-border p-4">
            <p className="tech-label">Response channel</p>
            <p className="mt-1 text-sm font-semibold">{contact.email}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton
            settings={settings}
            message={`Hello ${companyName(settings)}, I have submitted enquiry ${reference}. Please share the available specifications and quotation.`}
            label="Follow up on WhatsApp"
          />
          <Link to="/products" className="btn-ghost">
            Keep browsing products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap gap-2 border-b border-border p-5">
        {STEPS.map((label, index) => (
          <button
            key={label}
            type="button"
            onClick={() => goTo(index)}
            className={`px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
              index === step ? 'bg-void text-void-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'
            }`}
          >
            {String(index + 1).padStart(2, '0')} · {label}
          </button>
        ))}
      </div>

      <div className="p-6 lg:p-9">
        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" required>
              <input
                value={contact.customer_name}
                onChange={(e) => setContact({ ...contact, customer_name: e.target.value })}
                className={inputClass}
                autoComplete="name"
              />
              {errors.customer_name && <span className="mt-1 block text-xs text-destructive">{errors.customer_name}</span>}
            </Field>
            <Field label="Company name">
              <input value={contact.company_name} onChange={(e) => setContact({ ...contact, company_name: e.target.value })} className={inputClass} autoComplete="organization" />
            </Field>
            <Field label="Business email" required>
              <input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className={inputClass} autoComplete="email" />
              {errors.email && <span className="mt-1 block text-xs text-destructive">{errors.email}</span>}
            </Field>
            <Field label="Phone number" required>
              <input value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={inputClass} autoComplete="tel" />
              {errors.phone && <span className="mt-1 block text-xs text-destructive">{errors.phone}</span>}
            </Field>
            <Field label="WhatsApp number (optional)">
              <input value={contact.whatsapp_number} onChange={(e) => setContact({ ...contact, whatsapp_number: e.target.value })} className={inputClass} />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="City">
                <input value={contact.city} onChange={(e) => setContact({ ...contact, city: e.target.value })} className={inputClass} />
              </Field>
              <Field label="State">
                <input value={contact.state} onChange={(e) => setContact({ ...contact, state: e.target.value })} className={inputClass} />
              </Field>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            {items.map((item, index) => (
              <div key={index} className="border border-border p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-heading text-sm font-bold">Item {index + 1}</p>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setItems((current) => current.filter((_, i) => i !== index))}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  )}
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Packaging category">
                    <select
                      value={item.category_slug}
                      onChange={(e) => {
                        const selected = categories.find((c) => c.slug === e.target.value);
                        updateItem(index, { category_slug: e.target.value, category_name: selected?.name || '', product_slug: '', product_name: '' });
                        loadCategoryProducts(e.target.value);
                      }}
                      className={inputClass}
                    >
                      <option value="">Select a category</option>
                      {categories.map((category) => (
                        <option key={category.slug} value={category.slug}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    {errors[`item-${index}-category`] && (
                      <span className="mt-1 block text-xs text-destructive">{errors[`item-${index}-category`]}</span>
                    )}
                  </Field>

                  <Field label="Specific product (optional)">
                    <select
                      value={item.product_slug}
                      onChange={(e) => {
                        const selected = (categoryProducts[item.category_slug] || []).find((p) => p.slug === e.target.value);
                        updateItem(index, { product_slug: e.target.value, product_name: selected?.name || '', box_type: selected?.ply || item.box_type });
                      }}
                      className={inputClass}
                      disabled={!item.category_slug}
                    >
                      <option value="">Any / need advice</option>
                      {(categoryProducts[item.category_slug] || []).map((product) => (
                        <option key={product.slug} value={product.slug}>
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Box style or type">
                    <input value={item.box_type} onChange={(e) => updateItem(index, { box_type: e.target.value })} placeholder="e.g. RSC, mailer, die-cut" className={inputClass} />
                  </Field>

                  <div className="grid grid-cols-3 gap-3">
                    {['length', 'width', 'height'].map((dimension) => (
                      <Field key={dimension} label={dimension}>
                        <input
                          type="number"
                          min="1"
                          value={item[dimension]}
                          onChange={(e) => updateItem(index, { [dimension]: e.target.value })}
                          className={inputClass}
                        />
                      </Field>
                    ))}
                  </div>

                  <Field label="Measurement unit">
                    <select value={item.unit} onChange={(e) => updateItem(index, { unit: e.target.value })} className={inputClass}>
                      {MEASUREMENT_UNITS.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Material preference">
                    <input value={item.material} onChange={(e) => updateItem(index, { material: e.target.value })} placeholder="Kraft, duplex, food-grade…" className={inputClass} />
                  </Field>

                  <Field label="Ply or strength">
                    <select value={item.ply} onChange={(e) => updateItem(index, { ply: e.target.value })} className={inputClass}>
                      <option value="">Select</option>
                      {STRENGTH_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Printing requirement">
                    <select value={item.printing} onChange={(e) => updateItem(index, { printing: e.target.value })} className={inputClass}>
                      <option value="">Select</option>
                      {PRINTING_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Quantity required" required>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, { quantity: e.target.value })}
                      placeholder="e.g. 5000"
                      className={inputClass}
                    />
                    {errors[`item-${index}-quantity`] && (
                      <span className="mt-1 block text-xs text-destructive">{errors[`item-${index}-quantity`]}</span>
                    )}
                  </Field>
                </div>

                <Field label="Additional requirements for this item">
                  <textarea
                    rows={2}
                    value={item.additional_requirements}
                    onChange={(e) => updateItem(index, { additional_requirements: e.target.value })}
                    className={textareaClass}
                  />
                </Field>
              </div>
            ))}

            <button
              type="button"
              onClick={() => setItems((current) => [...current, emptyItem()])}
              className="btn-ghost !border-dashed"
            >
              <Plus className="h-4 w-4" /> Add another product requirement
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Delivery location" required>
              <input value={meta.delivery_location} onChange={(e) => setMeta({ ...meta, delivery_location: e.target.value })} placeholder="City, state or full address" className={inputClass} />
              {errors.delivery_location && <span className="mt-1 block text-xs text-destructive">{errors.delivery_location}</span>}
            </Field>
            <Field label="Expected delivery timeframe">
              <input value={meta.expected_timeframe} onChange={(e) => setMeta({ ...meta, expected_timeframe: e.target.value })} placeholder="e.g. within 3 weeks" className={inputClass} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Additional requirements">
                <textarea
                  rows={4}
                  value={meta.additional_requirements}
                  onChange={(e) => setMeta({ ...meta, additional_requirements: e.target.value })}
                  className={textareaClass}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <span className="tech-label">Reference image or specification (optional)</span>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <label className="btn-ghost cursor-pointer">
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Paperclip className="h-4 w-4" />}
                  {uploading ? 'Uploading…' : 'Attach a file'}
                  <input type="file" accept="image/*,.pdf,.doc,.docx,.xls,.xlsx" className="hidden" onChange={upload} />
                </label>
                {fileName && <span className="text-xs text-muted-foreground">{fileName} · stored privately</span>}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Files are stored privately — only our team can open them, through a secure link.
              </p>
              {errors.attachment && <span className="mt-1 block text-xs text-destructive">{errors.attachment}</span>}
            </div>
            <label className="flex items-start gap-3 sm:col-span-2">
              <input
                type="checkbox"
                checked={meta.consent}
                onChange={(e) => setMeta({ ...meta, consent: e.target.checked })}
                className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]"
              />
              <span className="text-sm text-muted-foreground">
                I agree that {companyName(settings)} may contact me about this enquiry by email, phone or WhatsApp.
              </span>
            </label>
            {errors.consent && <span className="text-xs text-destructive sm:col-span-2">{errors.consent}</span>}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <p className="tech-label">Contact</p>
              <p className="mt-2 text-sm">
                <strong>{contact.customer_name}</strong>
                {contact.company_name && ` · ${contact.company_name}`}
                <br />
                {contact.email} · {contact.phone}
                {contact.whatsapp_number && ` · WhatsApp ${contact.whatsapp_number}`}
                <br />
                {[contact.city, contact.state].filter(Boolean).join(', ')}
              </p>
            </div>
            <div>
              <p className="tech-label">Requirements</p>
              <ul className="mt-2 space-y-3">
                {items.map((item, index) => (
                  <li key={index} className="rounded-2xl border border-border p-4 text-sm">
                    <p className="font-semibold">
                      {index + 1}. {item.product_name || item.category_name || item.box_type || 'Packaging requirement'}
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      {[item.length, item.width, item.height].filter(Boolean).join(' × ') || 'Size to be advised'} {item.unit}
                      {item.material && ` · ${item.material}`}
                      {item.ply && ` · ${item.ply}`}
                      {item.printing && ` · ${item.printing}`}
                      {item.quantity && ` · Qty ${item.quantity}`}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 text-sm">
              <div>
                <p className="tech-label">Delivery</p>
                <p className="mt-1">{meta.delivery_location}</p>
              </div>
              <div>
                <p className="tech-label">Timeframe</p>
                <p className="mt-1">{meta.expected_timeframe || 'To be advised'}</p>
              </div>
              <div>
                <p className="tech-label">Attachment</p>
                <p className="mt-1">{meta.attachment_name || 'None'}</p>
              </div>
            </div>
            {errors.submit && (
              <p className="flex items-start gap-2 rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
                <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {errors.submit}
              </p>
            )}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-6">
          <button
            type="button"
            onClick={() => goTo(Math.max(0, step - 1))}
            disabled={step === 0}
            className="btn-ghost disabled:opacity-40"
          >
            Back
          </button>
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={() => goTo(step + 1)} className="btn-steel">
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={status === 'submitting'}
              className="btn-signal disabled:opacity-60"
            >
              {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" />}
              Submit enquiry ↗
            </button>
          )}
        </div>
      </div>
    </div>
  );
}