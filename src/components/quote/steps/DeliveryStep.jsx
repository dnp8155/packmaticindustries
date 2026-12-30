import QuoteField from '@/components/quote/QuoteField';
import { fieldInput, fieldSelect, fieldTextarea } from '@/components/site/FormField';
import { COMMUNICATION_METHODS, DEFAULT_COUNTRY, INDIAN_STATES } from '@/lib/quoteOptions';
import { frequencyText } from '@/lib/quoteSpec';

export default function DeliveryStep({ form, update, errors, onEditSupply }) {
  const isIndia = form.delivery_country === DEFAULT_COUNTRY;
  const today = new Date().toISOString().slice(0, 10);
  const recurring = form.supply_frequency === 'Recurring';

  return (
    <div>
      <p className="section-mark">03 / Delivery &amp; supply</p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-border bg-secondary/40 px-4 py-3">
        <p className="text-[13px] text-muted-foreground">
          Supply frequency: <span className="text-foreground">{frequencyText(form) || 'Not specified'}</span>
        </p>
        <button type="button" onClick={onEditSupply} className="link-arrow">
          Change in step 02
        </button>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <QuoteField id="quote-d-country" label="Delivery country" required error={errors.delivery_country}>
          <input
            id="quote-d-country"
            value={form.delivery_country}
            onChange={(event) => update({ delivery_country: event.target.value })}
            className={fieldInput}
            aria-required="true"
          />
        </QuoteField>

        <QuoteField id="quote-d-state" label="State" required error={errors.delivery_state}>
          {isIndia ? (
            <select
              id="quote-d-state"
              value={form.delivery_state}
              onChange={(event) => update({ delivery_state: event.target.value })}
              className={fieldSelect}
              aria-required="true"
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
              id="quote-d-state"
              value={form.delivery_state}
              onChange={(event) => update({ delivery_state: event.target.value })}
              className={fieldInput}
              aria-required="true"
            />
          )}
        </QuoteField>

        <QuoteField id="quote-d-city" label="City" required error={errors.delivery_city}>
          <input
            id="quote-d-city"
            value={form.delivery_city}
            onChange={(event) => update({ delivery_city: event.target.value })}
            className={fieldInput}
            aria-required="true"
          />
        </QuoteField>

        <QuoteField id="quote-d-postal" label="Postal code" hint="Where applicable.">
          <input
            id="quote-d-postal"
            value={form.delivery_postal}
            onChange={(event) => update({ delivery_postal: event.target.value })}
            className={fieldInput}
          />
        </QuoteField>

        <QuoteField
          id="quote-d-address"
          label="Delivery address"
          className="sm:col-span-2"
          hint="Optional at this stage — a full street address is not needed for an initial quotation."
        >
          <input
            id="quote-d-address"
            value={form.delivery_address}
            onChange={(event) => update({ delivery_address: event.target.value })}
            className={fieldInput}
            placeholder="Optional"
          />
        </QuoteField>

        <QuoteField
          id="quote-d-date"
          label="Required delivery date"
          error={errors.required_date}
          hint="Optional. Delivery timing is confirmed with the quotation."
        >
          <input
            id="quote-d-date"
            type="date"
            min={today}
            value={form.required_date}
            onChange={(event) => update({ required_date: event.target.value })}
            className={fieldInput}
          />
        </QuoteField>

        <QuoteField id="quote-d-contact" label="Preferred communication method">
          <select
            id="quote-d-contact"
            value={form.preferred_contact}
            onChange={(event) => update({ preferred_contact: event.target.value })}
            className={fieldSelect}
          >
            {COMMUNICATION_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </QuoteField>

        {recurring && (
          <QuoteField
            id="quote-d-volume"
            label="Expected volume per cycle"
            className="sm:col-span-2"
            hint="Optional — an approximate future volume helps the supply review."
          >
            <input
              id="quote-d-volume"
              value={form.repeat_volume}
              onChange={(event) => update({ repeat_volume: event.target.value })}
              className={fieldInput}
              placeholder="e.g. 5,000 boxes per month"
            />
          </QuoteField>
        )}

        <QuoteField id="quote-d-notes" label="Delivery or handling instructions" className="sm:col-span-2">
          <textarea
            id="quote-d-notes"
            rows={3}
            value={form.delivery_notes}
            onChange={(event) => update({ delivery_notes: event.target.value })}
            className={fieldTextarea}
            placeholder="Loading constraints, receiving hours, handling notes"
          />
        </QuoteField>
      </div>
    </div>
  );
}