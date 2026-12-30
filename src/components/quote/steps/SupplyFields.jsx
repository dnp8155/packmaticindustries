import { Loader2, Paperclip } from 'lucide-react';
import QuoteField from '@/components/quote/QuoteField';
import { fieldInput, fieldSelect, fieldTextarea } from '@/components/site/FormField';
import { APPLICATIONS, QUANTITY_UNITS, REPEAT_FREQUENCIES, SUPPLY_FREQUENCIES } from '@/lib/quoteOptions';

export default function SupplyFields({ form, update, errors, onUpload, uploading, uploadError }) {
  const recurring = form.supply_frequency === 'Recurring';

  return (
    <>
      <div className="mt-8 border-t border-border pt-7">
        <p className="tech-label text-primary">Quantity &amp; supply</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <QuoteField id="quote-quantity" label="Required quantity" required error={errors.quantity}>
            <input
              id="quote-quantity"
              type="number"
              min="1"
              value={form.quantity}
              onChange={(event) => update({ quantity: event.target.value })}
              className={fieldInput}
              placeholder="e.g. 5000"
              aria-required="true"
            />
          </QuoteField>

          <QuoteField id="quote-quantity-unit" label="Unit of measure">
            <select
              id="quote-quantity-unit"
              value={form.quantity_unit}
              onChange={(event) => update({ quantity_unit: event.target.value })}
              className={fieldSelect}
            >
              {QUANTITY_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </QuoteField>

          <QuoteField id="quote-frequency" label="Supply frequency">
            <select
              id="quote-frequency"
              value={form.supply_frequency}
              onChange={(event) => update({ supply_frequency: event.target.value })}
              className={fieldSelect}
            >
              {SUPPLY_FREQUENCIES.map((frequency) => (
                <option key={frequency} value={frequency}>
                  {frequency}
                </option>
              ))}
            </select>
          </QuoteField>

          {recurring && (
            <QuoteField id="quote-repeat" label="Approximate repeat frequency">
              <select
                id="quote-repeat"
                value={form.repeat_frequency}
                onChange={(event) => update({ repeat_frequency: event.target.value })}
                className={fieldSelect}
              >
                <option value="">Select a frequency</option>
                {REPEAT_FREQUENCIES.map((frequency) => (
                  <option key={frequency} value={frequency}>
                    {frequency}
                  </option>
                ))}
              </select>
            </QuoteField>
          )}
        </div>
      </div>

      <div className="mt-8 border-t border-border pt-7">
        <p className="tech-label text-primary">Additional requirements</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <QuoteField id="quote-packed" label="Product being packed">
            <input
              id="quote-packed"
              value={form.packed_product}
              onChange={(event) => update({ packed_product: event.target.value })}
              className={fieldInput}
              placeholder="e.g. glass bottles, apparel, bakery items"
            />
          </QuoteField>

          <QuoteField id="quote-application" label="Intended application">
            <select
              id="quote-application"
              value={form.application}
              onChange={(event) => update({ application: event.target.value })}
              className={fieldSelect}
            >
              <option value="">Select an application</option>
              {APPLICATIONS.map((application) => (
                <option key={application} value={application}>
                  {application}
                </option>
              ))}
            </select>
          </QuoteField>

          <QuoteField id="quote-handling" label="Special handling or protection">
            <input
              id="quote-handling"
              value={form.handling}
              onChange={(event) => update({ handling: event.target.value })}
              className={fieldInput}
              placeholder="e.g. moisture barrier, fragile"
            />
          </QuoteField>

          <QuoteField id="quote-inserts" label="Inserts or partitions">
            <input
              id="quote-inserts"
              value={form.inserts}
              onChange={(event) => update({ inserts: event.target.value })}
              className={fieldInput}
              placeholder="e.g. divider, foam insert, tray"
            />
          </QuoteField>

          <QuoteField id="quote-branding" label="Branding instructions" className="sm:col-span-2">
            <input
              id="quote-branding"
              value={form.branding}
              onChange={(event) => update({ branding: event.target.value })}
              className={fieldInput}
              placeholder="e.g. logo on two panels, handling marks"
            />
          </QuoteField>
        </div>

        <QuoteField id="quote-notes" label="Additional notes" className="mt-5">
          <textarea
            id="quote-notes"
            rows={3}
            value={form.notes}
            onChange={(event) => update({ notes: event.target.value })}
            className={fieldTextarea}
            placeholder="Anything else the packaging has to answer"
          />
        </QuoteField>

        <label className="mt-5 flex items-start gap-3">
          <input
            type="checkbox"
            checked={form.need_advice}
            onChange={(event) => update({ need_advice: event.target.checked })}
            className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]"
          />
          <span className="text-[13px] leading-relaxed text-muted-foreground">
            I would like the team to recommend options for anything left unspecified.
          </span>
        </label>

        <div className="mt-6">
          <span className="tech-label">Reference file (optional)</span>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <label className="btn-ghost cursor-pointer">
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Paperclip className="h-4 w-4" aria-hidden="true" />}
              {uploading ? 'Uploading…' : 'Attach a file'}
              <input
                type="file"
                accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                className="hidden"
                onChange={onUpload}
                disabled={uploading}
              />
            </label>
            {form.attachment_name && (
              <span className="text-xs text-muted-foreground">{form.attachment_name} · stored privately</span>
            )}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Drawings, artwork or a reference photo help. Files are stored privately — only our team can open them, through a
            secure link.
          </p>
          {uploadError && <p className="mt-1.5 text-xs text-destructive">{uploadError}</p>}
        </div>
      </div>
    </>
  );
}