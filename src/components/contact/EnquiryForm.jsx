import { useEffect, useState } from 'react';
import { Loader2, TriangleAlert } from 'lucide-react';
import { getCategories } from '@/lib/catalog';
import { submitEnquiry } from '@/lib/enquiries';
import { MEASUREMENT_UNITS } from '@/lib/homeContent';
import { CUSTOM_TYPE, ENQUIRY_TYPES, PRICING_TYPES } from '@/lib/contactContent';
import FormField from '@/components/site/FormField';
import EnquirySuccess from '@/components/contact/EnquirySuccess';

const inputClass =
  'mt-2 h-12 w-full border border-input bg-card px-4 text-sm outline-none transition-colors focus:border-primary';
const textareaClass =
  'mt-2 w-full border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary';

const EMPTY = {
  name: '',
  company_name: '',
  email: '',
  phone: '',
  enquiry_type: ENQUIRY_TYPES[0],
  category_slug: '',
  quantity: '',
  unit: 'mm',
  length: '',
  width: '',
  height: '',
  material: '',
  customization: '',
  message: '',
};

const PHONE_HINT = 'Required so the team can discuss the specification with you.';

export default function EnquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');

  useEffect(() => {
    let alive = true;
    getCategories()
      .then((rows) => alive && setCategories(rows || []))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const emphasize = PRICING_TYPES.includes(form.enquiry_type);
  const isCustom = form.enquiry_type === CUSTOM_TYPE;

  /** Editing a field clears its error but never the values already entered. */
  const update = (patch) => {
    setForm((current) => ({ ...current, ...patch }));
    setErrors((current) => {
      const cleared = { ...current };
      Object.keys(patch).forEach((key) => delete cleared[key]);
      delete cleared.submit;
      return cleared;
    });
  };

  const fieldProps = (key, id, hint) => ({
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `${id}-error` : hint ? `${id}-hint` : undefined,
  });

  const validate = (values) => {
    const found = {};
    if (!values.name.trim()) found.name = 'Please enter your full name';
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) found.email = 'Enter a valid business email address';
    if (values.phone.replace(/\D/g, '').length < 8) found.phone = 'Enter a contactable phone number';
    if (!values.message.trim()) found.message = 'Tell us briefly what you need to pack';
    return found;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const found = validate(form);
    setErrors(found);
    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      const ids = { name: 'contact-name', email: 'contact-email', phone: 'contact-phone', message: 'enquiry-message' };
      document.getElementById(ids[firstKey])?.focus();
      return;
    }

    setStatus('submitting');
    try {
      const category = categories.find((row) => row.slug === form.category_slug);
      const result = await submitEnquiry({
        contact: {
          customer_name: form.name.trim(),
          company_name: form.company_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        items: [
          {
            category_slug: form.category_slug,
            category_name: category?.name || '',
            quantity: form.quantity,
            unit: form.unit,
            length: form.length,
            width: form.width,
            height: form.height,
            material: form.material,
            additional_requirements: form.customization,
          },
        ],
        meta: {
          additional_requirements: `Enquiry type: ${form.enquiry_type}\n\n${form.message.trim()}`,
          source: 'contact-page',
        },
      });
      setReference(result.reference);
      setStatus('done');
      setForm(EMPTY);
    } catch (error) {
      setErrors({ submit: error.message });
      setStatus('idle');
    }
  };

  if (status === 'done') {
    return (
      <EnquirySuccess
        reference={reference}
        onReset={() => {
          setReference('');
          setStatus('idle');
        }}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="sheet">
      <div className="sheet-head">
        <span>Packaging enquiry</span>
        <span>Reviewed by our team</span>
      </div>

      <div className="p-6 lg:p-9">
        <p className="section-mark">01 / Contact details</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <FormField label="Full name" htmlFor="contact-name" required error={errors.name}>
            <input
              id="contact-name"
              value={form.name}
              onChange={(event) => update({ name: event.target.value })}
              className={inputClass}
              autoComplete="name"
              aria-required="true"
              {...fieldProps('name', 'contact-name')}
            />
          </FormField>

          <FormField label="Company name" htmlFor="contact-company">
            <input
              id="contact-company"
              value={form.company_name}
              onChange={(event) => update({ company_name: event.target.value })}
              className={inputClass}
              autoComplete="organization"
              placeholder="Optional"
            />
          </FormField>

          <FormField label="Business email" htmlFor="contact-email" required error={errors.email}>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(event) => update({ email: event.target.value })}
              className={inputClass}
              autoComplete="email"
              aria-required="true"
              {...fieldProps('email', 'contact-email')}
            />
          </FormField>

          <FormField
            label="Phone number"
            htmlFor="contact-phone"
            required
            error={errors.phone}
            hint={PHONE_HINT}
          >
            <input
              id="contact-phone"
              type="tel"
              value={form.phone}
              onChange={(event) => update({ phone: event.target.value })}
              className={inputClass}
              autoComplete="tel"
              aria-required="true"
              {...fieldProps('phone', 'contact-phone', PHONE_HINT)}
            />
          </FormField>
        </div>

        <p className="section-mark mt-12">02 / Packaging requirements</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <FormField label="Enquiry type" htmlFor="enquiry-type">
            <select
              id="enquiry-type"
              value={form.enquiry_type}
              onChange={(event) => update({ enquiry_type: event.target.value })}
              className={inputClass}
            >
              {ENQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            label="Packaging category"
            htmlFor="enquiry-category"
            highlight={emphasize}
            hint={emphasize ? 'The category drives the pricing review.' : undefined}
          >
            <select
              id="enquiry-category"
              value={form.category_slug}
              onChange={(event) => update({ category_slug: event.target.value })}
              className={inputClass}
              {...fieldProps('category_slug', 'enquiry-category', emphasize ? 'The category drives the pricing review.' : undefined)}
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
              <option value="not-sure">Not sure — need advice</option>
            </select>
          </FormField>

          <FormField
            label="Approximate quantity"
            htmlFor="enquiry-quantity"
            highlight={emphasize}
            hint={emphasize ? 'An approximate figure is enough to begin.' : undefined}
          >
            <input
              id="enquiry-quantity"
              type="number"
              min="1"
              value={form.quantity}
              onChange={(event) => update({ quantity: event.target.value })}
              className={inputClass}
              placeholder="e.g. 5000"
              {...fieldProps('quantity', 'enquiry-quantity', emphasize ? 'An approximate figure is enough to begin.' : undefined)}
            />
          </FormField>

          <FormField label="Measurement unit" htmlFor="enquiry-unit">
            <select
              id="enquiry-unit"
              value={form.unit}
              onChange={(event) => update({ unit: event.target.value })}
              className={inputClass}
            >
              {MEASUREMENT_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="mt-6">
          <span className="tech-label">Dimensions, if known</span>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {['length', 'width', 'height'].map((dimension) => (
              <label key={dimension} className="block">
                <span className="tech-label">{dimension}</span>
                <input
                  id={`enquiry-${dimension}`}
                  type="number"
                  min="1"
                  value={form[dimension]}
                  onChange={(event) => update({ [dimension]: event.target.value })}
                  className={inputClass}
                  placeholder="—"
                />
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Approximate sizes are enough to begin — final dimensions are confirmed with the quotation.
          </p>
        </div>

        {isCustom && (
          <div className="mt-8 border-t border-border pt-7">
            <p className="tech-label text-primary">Custom specification</p>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <FormField label="Material preference" htmlFor="enquiry-material">
                <input
                  id="enquiry-material"
                  value={form.material}
                  onChange={(event) => update({ material: event.target.value })}
                  className={inputClass}
                  placeholder="Kraft, duplex, food-grade…"
                />
              </FormField>

              <FormField label="Printing or finishing" htmlFor="enquiry-customization">
                <input
                  id="enquiry-customization"
                  value={form.customization}
                  onChange={(event) => update({ customization: event.target.value })}
                  className={inputClass}
                  placeholder="Plain, one-colour, matt lamination…"
                />
              </FormField>
            </div>
          </div>
        )}

        <div className="mt-8 border-t border-border pt-7">
          <FormField
            label="Detailed requirements"
            htmlFor="enquiry-message"
            required
            error={errors.message}
            hint="Describe what you need to pack, and anything already decided about the format, board or printing."
          >
            <textarea
              id="enquiry-message"
              rows={5}
              value={form.message}
              onChange={(event) => update({ message: event.target.value })}
              className={textareaClass}
              aria-required="true"
              {...fieldProps(
                'message',
                'enquiry-message',
                'Describe what you need to pack, and anything already decided about the format, board or printing.'
              )}
            />
          </FormField>
        </div>

        {errors.submit && (
          <p
            role="alert"
            className="mt-6 flex items-start gap-2 border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
          >
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {errors.submit}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-6">
          <button type="submit" disabled={status === 'submitting'} aria-busy={status === 'submitting'} className="btn-signal disabled:opacity-60">
            {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
          </button>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Your details are stored securely and used only to respond to this enquiry.
          </p>
        </div>
      </div>
    </form>
  );
}