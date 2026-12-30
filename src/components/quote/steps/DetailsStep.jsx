import QuoteField from '@/components/quote/QuoteField';
import { fieldInput, fieldSelect } from '@/components/site/FormField';
import { DEFAULT_COUNTRY, INDIAN_STATES } from '@/lib/quoteOptions';

export default function DetailsStep({ form, update, errors }) {
  const isIndia = form.country === DEFAULT_COUNTRY;

  const setPhone = (value) =>
    update({ phone: value, ...(form.whatsapp_same ? { whatsapp_number: value } : {}) });

  const setWhatsappSame = (checked) =>
    update({ whatsapp_same: checked, whatsapp_number: checked ? form.phone : form.whatsapp_number });

  return (
    <div>
      <p className="section-mark">01 / Your details</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <QuoteField id="quote-name" label="Full name" required error={errors.customer_name}>
          <input
            id="quote-name"
            value={form.customer_name}
            onChange={(event) => update({ customer_name: event.target.value })}
            className={fieldInput}
            autoComplete="name"
            aria-required="true"
          />
        </QuoteField>

        <QuoteField id="quote-company" label="Company name">
          <input
            id="quote-company"
            value={form.company_name}
            onChange={(event) => update({ company_name: event.target.value })}
            className={fieldInput}
            autoComplete="organization"
            placeholder="Optional"
          />
        </QuoteField>

        <QuoteField id="quote-email" label="Business email" required error={errors.email}>
          <input
            id="quote-email"
            type="email"
            value={form.email}
            onChange={(event) => update({ email: event.target.value })}
            className={fieldInput}
            autoComplete="email"
            aria-required="true"
          />
        </QuoteField>

        <QuoteField id="quote-phone" label="Phone number" required error={errors.phone} hint="Required so the team can discuss the specification.">
          <input
            id="quote-phone"
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(event) => setPhone(event.target.value)}
            className={fieldInput}
            autoComplete="tel"
            placeholder={isIndia ? '+91 ' : ''}
            aria-required="true"
          />
        </QuoteField>

        <div className="sm:col-span-2">
          <QuoteField id="quote-whatsapp" label="WhatsApp number" hint="Optional — only if it differs from your phone number.">
            <input
              id="quote-whatsapp"
              type="tel"
              inputMode="tel"
              value={form.whatsapp_number}
              onChange={(event) => update({ whatsapp_number: event.target.value })}
              className={fieldInput}
              disabled={form.whatsapp_same}
              placeholder="Optional"
            />
          </QuoteField>
          <label className="mt-3 flex items-start gap-3">
            <input
              type="checkbox"
              checked={form.whatsapp_same}
              onChange={(event) => setWhatsappSame(event.target.checked)}
              className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]"
            />
            <span className="text-[13px] leading-relaxed text-muted-foreground">
              My WhatsApp number is the same as my phone number.
            </span>
          </label>
        </div>

        <QuoteField id="quote-city" label="City">
          <input
            id="quote-city"
            value={form.city}
            onChange={(event) => update({ city: event.target.value })}
            className={fieldInput}
            autoComplete="address-level2"
          />
        </QuoteField>

        <QuoteField id="quote-state" label="State">
          {isIndia ? (
            <select
              id="quote-state"
              value={form.state}
              onChange={(event) => update({ state: event.target.value })}
              className={fieldSelect}
              autoComplete="address-level1"
            >
              <option value="">Select a state</option>
              {INDIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          ) : (
            <input
              id="quote-state"
              value={form.state}
              onChange={(event) => update({ state: event.target.value })}
              className={fieldInput}
              autoComplete="address-level1"
            />
          )}
        </QuoteField>

        <QuoteField id="quote-country" label="Country" className="sm:col-span-2" hint="Defaults to India — change it if you are enquiring from elsewhere.">
          <input
            id="quote-country"
            value={form.country}
            onChange={(event) => update({ country: event.target.value })}
            className={fieldInput}
            autoComplete="country-name"
          />
        </QuoteField>
      </div>
    </div>
  );
}