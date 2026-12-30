import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Send } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import { MEASUREMENT_UNITS, STRENGTH_OPTIONS } from '@/lib/homeContent';
import { recommendedSlugs } from '@/lib/industries';
import { cn } from '@/lib/utils';

const STEPS = [
  { key: 'industry', label: 'Industry' },
  { key: 'category', label: 'Category' },
  { key: 'dimensions', label: 'Dimensions' },
  { key: 'material', label: 'Material' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'requirements', label: 'Requirements' },
  { key: 'contact', label: 'Your details' },
];

/** The escape hatch offered wherever the existing quote form accepts one. */
const NOT_SURE = 'Not sure — recommend an option';

const inputClass =
  'mt-2 h-12 w-full border border-input bg-card px-4 text-sm outline-none transition-colors focus:border-primary';
const textareaClass = 'mt-2 w-full border border-input bg-card px-4 py-3 text-sm outline-none focus:border-primary';

function Field({ label, children, required, hint }) {
  return (
    <label className="block">
      <span className="tech-label">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-[12px] text-muted-foreground">{hint}</span>}
    </label>
  );
}

/**
 * The multi-step requirement builder. It collects the brief here, then hands
 * every answer to the existing quotation form through its URL parameters — so
 * the enquiry still lands in the same backend with the same validation and the
 * same privacy rules. Nothing is priced or specified at this stage.
 */
export default function RequirementBuilder({ industries = [], categories = [], activeSlug }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const syncedRef = useRef('');

  const [form, setForm] = useState({
    industry: '',
    category: '',
    length: '',
    width: '',
    height: '',
    unit: 'mm',
    dimensionsUnknown: false,
    material: '',
    strength: '',
    quantity: '',
    requirements: '',
    name: '',
    company: '',
    email: '',
    phone: '',
  });

  // The sector chosen elsewhere on the page seeds the builder, but never
  // overwrites a choice the visitor made here.
  useEffect(() => {
    if (!activeSlug) return;
    setForm((current) =>
      current.industry === '' || current.industry === syncedRef.current ? { ...current, industry: activeSlug } : current
    );
    syncedRef.current = activeSlug;
  }, [activeSlug]);

  const industryRecord = industries.find((item) => item.slug === form.industry) || null;

  const categoryGroups = useMemo(() => {
    const recommended = new Set(recommendedSlugs(industryRecord, categories));
    return {
      recommended: categories.filter((category) => recommended.has(category.slug)),
      rest: categories.filter((category) => !recommended.has(category.slug)),
    };
  }, [industryRecord, categories]);

  const patch = (values) => setForm((current) => ({ ...current, ...values }));

  const validate = (target) => {
    const next = {};
    if (target === 0 && !form.industry) next.industry = 'Choose the industry this packaging is for';
    if (target === 1 && !form.category) next.category = 'Choose a format, or select “not sure” and we will advise';
    if (target === 2 && !form.dimensionsUnknown) {
      const filled = [form.length, form.width, form.height].filter((value) => String(value).trim());
      if (filled.length > 0 && filled.length < 3) next.dimensions = 'Give all three dimensions, or mark them as not sure yet';
    }
    if (target === 4) {
      const quantity = Number(form.quantity);
      if (!form.quantity || !Number.isFinite(quantity) || quantity <= 0) {
        next.quantity = 'Enter an approximate quantity — we confirm volumes at quotation';
      }
    }
    if (target === 6) {
      if (!form.name.trim()) next.name = 'Please enter your name';
      if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid business email';
      if (form.phone.replace(/\D/g, '').length < 8) next.phone = 'Enter a contactable phone number';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goTo = (target) => {
    if (target > step && !validate(step)) return;
    setStep(target);
    const anchor = document.getElementById('requirement-builder');
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const summaryRows = () => {
    const chosen = categories.find((category) => category.slug === form.category);
    const size = form.dimensionsUnknown
      ? 'Not sure yet'
      : [form.length, form.width, form.height].filter(Boolean).join(' × ') + ` ${form.unit}`;
    return [
      ['Industry', industryRecord?.name || 'Not specified'],
      ['Packaging category', chosen?.name || NOT_SURE],
      ['Dimensions', form.dimensionsUnknown ? 'Not sure yet' : size],
      ['Material', form.material || 'Not specified'],
      ['Construction', form.strength && form.strength !== 'Not sure yet' ? form.strength : 'Need advice'],
      ['Quantity', form.quantity ? Number(form.quantity).toLocaleString('en-IN') : 'Not specified'],
    ];
  };

  const handOff = () => {
    if (!validate(0) || !validate(1) || !validate(2) || !validate(4) || !validate(6)) {
      setStep(0);
      return;
    }
    const params = new URLSearchParams();
    const chosen = categories.find((category) => category.slug === form.category);

    if (chosen) params.set('category', chosen.name);
    else params.set('box_type', 'Need advice');
    if (!form.dimensionsUnknown) {
      if (form.length) params.set('length', form.length);
      if (form.width) params.set('width', form.width);
      if (form.height) params.set('height', form.height);
      params.set('unit', form.unit);
    }
    if (form.strength) params.set('strength', form.strength);
    if (form.material) params.set('material', form.material);
    params.set('quantity', form.quantity);
    if (industryRecord) params.set('intended_use', industryRecord.name);

    params.set(
      'requirements',
      [
        industryRecord ? `Industry: ${industryRecord.name}` : '',
        form.dimensionsUnknown ? 'Dimensions: to be confirmed with our team' : '',
        form.requirements.trim(),
      ]
        .filter(Boolean)
        .join('\n\n')
    );

    params.set('name', form.name);
    if (form.company) params.set('company', form.company);
    params.set('email', form.email);
    params.set('phone', form.phone);
    params.set('source', 'industries-requirement-builder');

    navigate(`/request-quote?${params.toString()}`);
  };

  return (
    <section id="requirement-builder" className="scroll-mt-28 surface-concrete border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">06 / Requirement builder</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">
              Build your packaging
              <br />
              requirement.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              Seven steps, no account needed. Where a detail is not settled yet, mark it as not sure and our team will advise
              before anything is specified.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={60}>
          <div className="sheet overflow-hidden">
            <div className="flex flex-wrap gap-2 border-b border-border p-5">
              {STEPS.map((item, index) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-current={index === step}
                  className={cn(
                    'px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors',
                    index === step ? 'bg-void text-void-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'
                  )}
                >
                  {String(index + 1).padStart(2, '0')} · {item.label}
                </button>
              ))}
            </div>

            <div className="p-6 lg:p-9">
              {step === 0 && (
                <div>
                  <p className="tech-label">Step 01 — Which industry is this packaging for?</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {industries.map((industry) => (
                      <button
                        key={industry.slug}
                        type="button"
                        onClick={() => patch({ industry: industry.slug })}
                        aria-pressed={form.industry === industry.slug}
                        className={cn(
                          'flex items-center justify-between gap-3 border px-4 py-3.5 text-left text-[14px] transition-colors',
                          form.industry === industry.slug
                            ? 'border-primary bg-primary/[0.07] text-foreground'
                            : 'border-border hover:border-foreground/40'
                        )}
                      >
                        {industry.name}
                        {form.industry === industry.slug && <Check className="h-4 w-4 shrink-0 text-primary" />}
                      </button>
                    ))}
                  </div>
                  {errors.industry && <p className="mt-3 text-xs text-destructive">{errors.industry}</p>}
                </div>
              )}

              {step === 1 && (
                <div>
                  <p className="tech-label">Step 02 — Which packaging category?</p>
                  <Field label="Packaging category" required>
                    <select
                      value={form.category}
                      onChange={(event) => patch({ category: event.target.value })}
                      className={inputClass}
                    >
                      <option value="">Select a category</option>
                      {categoryGroups.recommended.length > 0 && (
                        <optgroup label="Recommended for this sector">
                          {categoryGroups.recommended.map((category) => (
                            <option key={category.slug} value={category.slug}>
                              {category.name}
                            </option>
                          ))}
                        </optgroup>
                      )}
                      <optgroup label="All formats">
                        {categoryGroups.rest.map((category) => (
                          <option key={category.slug} value={category.slug}>
                            {category.name}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </Field>
                  <button
                    type="button"
                    onClick={() => patch({ category: '' })}
                    className={cn('mt-3 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors', !form.category ? 'text-primary' : 'text-muted-foreground hover:text-foreground')}
                  >
                    {NOT_SURE}
                  </button>
                  {errors.category && <p className="mt-3 text-xs text-destructive">{errors.category}</p>}
                </div>
              )}

              {step === 2 && (
                <div>
                  <p className="tech-label">Step 03 — Dimensions and measurement unit</p>
                  <div className="mt-4 grid gap-5 sm:grid-cols-4">
                    {['length', 'width', 'height'].map((dimension) => (
                      <Field key={dimension} label={dimension}>
                        <input
                          type="number"
                          min="1"
                          value={form[dimension]}
                          disabled={form.dimensionsUnknown}
                          onChange={(event) => patch({ [dimension]: event.target.value, dimensionsUnknown: false })}
                          className={cn(inputClass, form.dimensionsUnknown && 'opacity-50')}
                        />
                      </Field>
                    ))}
                    <Field label="Unit">
                      <select
                        value={form.unit}
                        disabled={form.dimensionsUnknown}
                        onChange={(event) => patch({ unit: event.target.value })}
                        className={cn(inputClass, form.dimensionsUnknown && 'opacity-50')}
                      >
                        {MEASUREMENT_UNITS.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <button
                    type="button"
                    onClick={() => patch({ length: '', width: '', height: '', dimensionsUnknown: true })}
                    className={cn(
                      'mt-4 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors',
                      form.dimensionsUnknown ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    Not sure yet — recommend an option
                  </button>
                  {errors.dimensions && <p className="mt-3 text-xs text-destructive">{errors.dimensions}</p>}
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <p className="tech-label sm:col-span-2">Step 04 — Material or construction preference, if known</p>
                  <Field label="Construction preference" hint="Leave as “not sure yet” and we will recommend a wall build.">
                    <select
                      value={form.strength}
                      onChange={(event) => patch({ strength: event.target.value })}
                      className={inputClass}
                    >
                      <option value="">Select</option>
                      {STRENGTH_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Material preference">
                    <input
                      value={form.material}
                      onChange={(event) => patch({ material: event.target.value })}
                      placeholder="Kraft, duplex, FBB, food-grade…"
                      className={inputClass}
                    />
                  </Field>
                </div>
              )}

              {step === 4 && (
                <div>
                  <p className="tech-label">Step 05 — Required quantity</p>
                  <div className="mt-4 max-w-sm">
                    <Field label="Quantity" required hint="An approximate figure is fine — we confirm volumes at quotation.">
                      <input
                        type="number"
                        min="1"
                        value={form.quantity}
                        onChange={(event) => patch({ quantity: event.target.value })}
                        placeholder="e.g. 5000"
                        className={inputClass}
                      />
                    </Field>
                  </div>
                  {errors.quantity && <p className="mt-3 text-xs text-destructive">{errors.quantity}</p>}
                </div>
              )}

              {step === 5 && (
                <div>
                  <p className="tech-label">Step 06 — Special requirements</p>
                  <div className="mt-4">
                    <Field label="Anything else we should know">
                      <textarea
                        rows={5}
                        value={form.requirements}
                        onChange={(event) => patch({ requirements: event.target.value })}
                        placeholder="Printing, finishes, inserts, delivery schedule, artwork status…"
                        className={textareaClass}
                      />
                    </Field>
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="grid gap-9 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="tech-label">Step 07 — Business contact information</p>
                    <div className="mt-4 grid gap-5 sm:grid-cols-2">
                      <Field label="Full name" required>
                        <input
                          value={form.name}
                          onChange={(event) => patch({ name: event.target.value })}
                          className={inputClass}
                          autoComplete="name"
                        />
                        {errors.name && <span className="mt-1 block text-xs text-destructive">{errors.name}</span>}
                      </Field>
                      <Field label="Company name">
                        <input
                          value={form.company}
                          onChange={(event) => patch({ company: event.target.value })}
                          className={inputClass}
                          autoComplete="organization"
                        />
                      </Field>
                      <Field label="Business email" required>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(event) => patch({ email: event.target.value })}
                          className={inputClass}
                          autoComplete="email"
                        />
                        {errors.email && <span className="mt-1 block text-xs text-destructive">{errors.email}</span>}
                      </Field>
                      <Field label="Phone number" required>
                        <input
                          value={form.phone}
                          onChange={(event) => patch({ phone: event.target.value })}
                          className={inputClass}
                          autoComplete="tel"
                        />
                        {errors.phone && <span className="mt-1 block text-xs text-destructive">{errors.phone}</span>}
                      </Field>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="sheet">
                      <div className="sheet-head">
                        <span>Your requirement</span>
                        <span>Review</span>
                      </div>
                      <dl className="px-5">
                        {summaryRows().map(([label, value]) => (
                          <div key={label} className="ledger-row">
                            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                              {label}
                            </dt>
                            <dd className="text-[14px] leading-snug">{value}</dd>
                          </div>
                        ))}
                      </dl>
                      {form.requirements.trim() && (
                        <p className="border-t border-border px-5 py-4 text-[13px] leading-relaxed text-muted-foreground">
                          {form.requirements}
                        </p>
                      )}
                    </div>
                    <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
                      Continuing opens the enquiry form with these answers filled in. You review the specification and confirm
                      consent there before anything is submitted.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-9 flex items-center justify-between gap-3 border-t border-border pt-6">
                <button
                  type="button"
                  onClick={() => goTo(Math.max(0, step - 1))}
                  disabled={step === 0}
                  className="btn-ghost inline-flex items-center gap-2 disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                {step < STEPS.length - 1 ? (
                  <button type="button" onClick={() => goTo(step + 1)} className="btn-steel inline-flex items-center gap-2">
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button type="button" onClick={handOff} className="btn-signal inline-flex items-center gap-2">
                    <Send className="h-4 w-4" />
                    Continue to enquiry
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}