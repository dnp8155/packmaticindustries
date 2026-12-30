import { useState } from 'react';
import { Check, Loader2, TriangleAlert } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import WhatsAppButton from '@/components/site/WhatsAppButton';
import { submitEnquiry } from '@/lib/enquiries';
import { ENQUIRY_INDUSTRIES, ENQUIRY_PRODUCT_TYPES } from '@/lib/industrial';
import { MEASUREMENT_UNITS } from '@/lib/homeContent';
import { companyName } from '@/lib/brand';
import { useSiteSettings } from '@/lib/settings';

const inputClass =
  'mt-2 h-12 w-full border border-white/18 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-primary';

function Field({ label, children, required }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
    </label>
  );
}

/** 07 / Industrial Enquiry — conversion composition wired to the real enquiry system. */
export default function EnquirySection() {
  const settings = useSiteSettings();
  const [form, setForm] = useState({
    product_type: ENQUIRY_PRODUCT_TYPES[0],
    length: '',
    width: '',
    height: '',
    unit: 'mm',
    quantity: '',
    industry: ENQUIRY_INDUSTRIES[0],
    customer_name: '',
    company_name: '',
    email: '',
    phone: '',
    consent: false,
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  const update = (patch) => setForm((current) => ({ ...current, ...patch }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.customer_name.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim()) || form.phone.replace(/\D/g, '').length < 8) {
      setError('Please add your name, a valid business email and a contactable phone number.');
      return;
    }
    if (!form.consent) {
      setError('Please confirm we may contact you about this enquiry.');
      return;
    }
    setError('');
    setStatus('submitting');
    try {
      const result = await submitEnquiry({
        contact: {
          customer_name: form.customer_name.trim(),
          company_name: form.company_name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        items: [
          {
            category_name: form.product_type,
            box_type: form.product_type,
            length: form.length,
            width: form.width,
            height: form.height,
            unit: form.unit,
            quantity: form.quantity,
            additional_requirements: `Industry: ${form.industry}`,
          },
        ],
        meta: {
          source: 'home-enquiry',
          consent: true,
          additional_requirements: `Industry: ${form.industry}`,
        },
      });
      setReference(result.reference);
      setStatus('done');
    } catch (submitError) {
      setError(submitError.message);
      setStatus('idle');
    }
  };

  return (
    <section id="enquiry" className="surface-obsidian border-t border-white/10 py-16 text-void-foreground lg:py-24">
      <div className="shell">
        <Reveal>
          <p className="section-mark">12 / Start an enquiry</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg text-white lg:col-span-6">
              What are
              <br />
              we packing today?
            </h2>
            <div className="lg:col-span-6">
              <p className="max-w-xl text-[1.0625rem] leading-relaxed text-white/65">
                Tell us the product, dimensions, quantity and application. We&apos;ll help you take the next step toward
                the right packaging solution.
              </p>
              <div className="mt-6">
                <WhatsAppButton
                  settings={settings}
                  label="Or message us on WhatsApp"
                  message={`Hello ${companyName(settings)}, I would like to enquire about packaging.`}
                />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          {status === 'done' ? (
            <div className="border border-white/12 p-8 lg:p-12">
              <span className="grid h-12 w-12 place-items-center bg-success text-success-foreground">
                <Check className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-medium uppercase tracking-[0.03em] text-white">Enquiry received</h3>
              <p className="mt-3 max-w-xl text-white/65">
                Your reference is <strong className="font-mono text-white">{reference}</strong>. Our team reviews the
                specification and responds with the available options and pricing.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setReference('');
                  setForm((current) => ({ ...current, consent: false }));
                }}
                className="btn-ghost-light mt-8"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="border border-white/12">
              <div className="grid gap-6 p-6 lg:grid-cols-12 lg:p-9">
                <div className="lg:col-span-4">
                  <Field label="Product type" required>
                    <select value={form.product_type} onChange={(event) => update({ product_type: event.target.value })} className={inputClass}>
                      {ENQUIRY_PRODUCT_TYPES.map((option) => (
                        <option key={option} value={option} className="text-foreground">
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="lg:col-span-4">
                  <Field label="Industry">
                    <select value={form.industry} onChange={(event) => update({ industry: event.target.value })} className={inputClass}>
                      {ENQUIRY_INDUSTRIES.map((option) => (
                        <option key={option} value={option} className="text-foreground">
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="lg:col-span-4">
                  <Field label="Quantity required" required>
                    <input
                      type="number"
                      min="1"
                      inputMode="numeric"
                      value={form.quantity}
                      onChange={(event) => update({ quantity: event.target.value })}
                      placeholder="e.g. 5000"
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="lg:col-span-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Dimensions</span>
                  <div className="mt-2 grid grid-cols-3 gap-3">
                    {[
                      ['Length', 'length'],
                      ['Width', 'width'],
                      ['Height', 'height'],
                    ].map(([label, key]) => (
                      <input
                        key={key}
                        type="number"
                        min="1"
                        inputMode="numeric"
                        value={form[key]}
                        onChange={(event) => update({ [key]: event.target.value })}
                        placeholder={label}
                        aria-label={label}
                        className="h-12 w-full border border-white/18 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-primary"
                      />
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">Unit</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {MEASUREMENT_UNITS.map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => update({ unit })}
                        aria-pressed={form.unit === unit}
                        className={
                          form.unit === unit
                            ? 'border border-primary bg-primary px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-primary-foreground'
                            : 'border border-white/18 px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/70 hover:border-white/40 hover:text-white'
                        }
                      >
                        {unit}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <Field label="Name" required>
                    <input value={form.customer_name} onChange={(event) => update({ customer_name: event.target.value })} autoComplete="name" className={inputClass} />
                  </Field>
                </div>
                <div className="lg:col-span-3">
                  <Field label="Company">
                    <input value={form.company_name} onChange={(event) => update({ company_name: event.target.value })} autoComplete="organization" className={inputClass} />
                  </Field>
                </div>
                <div className="lg:col-span-3">
                  <Field label="Business email" required>
                    <input type="email" value={form.email} onChange={(event) => update({ email: event.target.value })} autoComplete="email" className={inputClass} />
                  </Field>
                </div>
                <div className="lg:col-span-3">
                  <Field label="Phone" required>
                    <input value={form.phone} onChange={(event) => update({ phone: event.target.value })} autoComplete="tel" className={inputClass} />
                  </Field>
                </div>
              </div>

              <div className="flex flex-col gap-5 border-t border-white/12 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-9">
                <div className="max-w-xl">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(event) => update({ consent: event.target.checked })}
                      className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]"
                    />
                    <span className="text-[13px] leading-relaxed text-white/60">
                      I agree that {companyName(settings)} may contact me about this enquiry by email, phone or
                      WhatsApp.
                    </span>
                  </label>
                  {error && (
                    <p className="mt-4 flex items-start gap-2 text-[13px] text-primary">
                      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" /> {error}
                    </p>
                  )}
                </div>

                <button type="submit" disabled={status === 'submitting'} className="btn-signal shrink-0 disabled:opacity-60">
                  {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" />}
                  Start a Packaging Enquiry ↗
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}