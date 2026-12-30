import { PencilLine } from 'lucide-react';
import {
  destinationText,
  dimensionsText,
  frequencyText,
  orNotSpecified,
  quantityText,
} from '@/lib/quoteSpec';

const SECTIONS = [
  {
    title: 'Contact information',
    step: 0,
    rows: (f) => [
      ['Name', f.customer_name],
      ['Company', f.company_name],
      ['Business email', f.email],
      ['Phone', f.phone],
      ['WhatsApp', f.whatsapp_number],
      ['Location', [f.city, f.state, f.country].filter(Boolean).join(', ')],
    ],
  },
  {
    title: 'Packaging category and product',
    step: 1,
    rows: (f) => [
      ['Enquiry type', f.enquiry_type],
      ['Category', f.category_name],
      ['Product', f.product_name || 'No specific product — advise me'],
    ],
  },
  { title: 'Box style', step: 1, rows: (f) => [['Box style', f.box_style]] },
  {
    title: 'Dimensions and units',
    step: 1,
    rows: (f) => [
      ['Dimensions', dimensionsText(f)],
      ['Dimension type', dimensionsText(f) ? f.dimension_type : ''],
    ],
  },
  {
    title: 'Material and construction',
    step: 1,
    rows: (f) => [
      ['Material', f.material],
      ['Ply / wall construction', f.ply],
      ['GSM / board specification', f.gsm],
      ['Material strength', f.strength],
    ],
  },
  {
    title: 'Printing and finishing',
    step: 1,
    rows: (f) => [
      ['Printing', f.printing],
      ['Finishing', f.finishing],
    ],
  },
  {
    title: 'Quantity and supply frequency',
    step: 1,
    rows: (f) => [
      ['Quantity', quantityText(f)],
      ['Supply frequency', frequencyText(f)],
    ],
  },
  {
    title: 'Delivery destination and timing',
    step: 2,
    rows: (f) => [
      ['Destination', destinationText(f)],
      ['Delivery address', f.delivery_address],
      ['Required delivery date', f.required_date],
      ['Preferred communication', f.preferred_contact],
      ['Delivery instructions', f.delivery_notes],
    ],
  },
  {
    title: 'Additional requirements',
    step: 1,
    rows: (f) => [
      ['Product being packed', f.packed_product],
      ['Intended application', f.application],
      ['Special handling or protection', f.handling],
      ['Inserts or partitions', f.inserts],
      ['Branding instructions', f.branding],
      ['Additional notes', f.notes],
      ['Reference file', f.attachment_name],
      ['Advice requested', f.need_advice ? 'Yes — recommend options for open specifications' : ''],
    ],
  },
];

export default function ReviewStep({ form, update, errors, onEdit }) {
  return (
    <div>
      <p className="section-mark">04 / Review &amp; submit</p>
      <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
        Check every section before submitting. Use Edit on any section to change it — the rest of your request is kept.
      </p>

      <div className="mt-7 border-t border-border">
        {SECTIONS.map((section) => (
          <section key={section.title} className="border-b border-border py-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="tech-label text-foreground">{section.title}</h3>
              <button
                type="button"
                onClick={() => onEdit(section.step)}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-primary transition-colors hover:text-foreground"
              >
                <PencilLine className="h-3.5 w-3.5" aria-hidden="true" /> Edit
              </button>
            </div>
            <dl className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {section.rows(form).map(([label, value]) => (
                <div key={label} className="flex flex-wrap items-baseline gap-x-2">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">{label}</dt>
                  <dd className="text-[13.5px] text-foreground">{orNotSpecified(value)}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <label className="mt-7 flex items-start gap-3">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(event) => update({ consent: event.target.checked })}
          className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]"
          aria-required="true"
          aria-invalid={errors.consent ? 'true' : undefined}
        />
        <span className="text-[13px] leading-relaxed text-muted-foreground">
          I confirm the information above is accurate to the best of my knowledge, and that our team may contact me about
          this requirement.
        </span>
      </label>
      {errors.consent && <p className="mt-2 text-xs text-destructive">{errors.consent}</p>}
    </div>
  );
}