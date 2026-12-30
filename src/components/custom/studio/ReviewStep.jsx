import { Loader2, Paperclip } from 'lucide-react';
import { STUDIO_APPLICATIONS, findMaterial, findPrinting, findStyle, findWall } from '@/lib/boxStudio';
import { Field, StepHeading, areaClass, inputClass, selectClass } from './StudioControls';

/**
 * 06 — the additional requirements, the buyer's details and the review. Every
 * summary row carries an Edit control back to the step it came from, so the
 * configuration is never lost to a correction.
 */
export default function ReviewStep({ state, patch, errors, onEdit, onUpload, uploading, fileName }) {
  const style = findStyle(state.style);
  const material = findMaterial(state.material);
  const wall = findWall(state.wall);
  const printing = findPrinting(state.printing);
  const size = [state.length, state.width, state.height].filter(Boolean).join(' × ');

  const summary = [
    { step: 0, label: 'Box style', value: style?.label },
    { step: 1, label: 'Dimensions', value: size ? `${size} ${state.unit}` : 'To be confirmed with our team' },
    { step: 1, label: 'Dimension basis', value: state.dimensionBasis },
    { step: 2, label: 'Material preference', value: material?.label },
    { step: 2, label: 'Wall construction', value: wall?.label },
    { step: 2, label: 'Board specification', value: state.gsm },
    { step: 3, label: 'Printing', value: printing?.label },
    { step: 3, label: 'Finishing', value: state.finishing },
    { step: 4, label: 'Quantity', value: state.quantity ? Number(state.quantity).toLocaleString('en-IN') : '' },
    { step: 4, label: 'Requirement basis', value: state.quantityBasis },
    { step: 4, label: 'Delivery location', value: state.deliveryLocation },
  ];

  return (
    <div className="space-y-9">
      <StepHeading
        index={6}
        title="Review your requirement and send it"
        note="Add whatever context you have, check the configuration and send it. Nothing here is a quotation — the team reviews the brief and comes back with the available options and pricing."
      />

      <div>
        <p className="tech-label">Additional requirements</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field label="Product being packed">
            <input
              value={state.product}
              onChange={(event) => patch({ product: event.target.value })}
              placeholder="e.g. ceramic mugs, six per box"
              className={inputClass}
            />
          </Field>

          <Field label="Intended application">
            <select
              value={state.application}
              onChange={(event) => patch({ application: event.target.value })}
              className={selectClass}
            >
              <option value="">Select</option>
              {STUDIO_APPLICATIONS.map((application) => (
                <option key={application} value={application}>
                  {application}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Fragility or handling considerations">
            <input
              value={state.handling}
              onChange={(event) => patch({ handling: event.target.value })}
              placeholder="e.g. fragile, stack no more than five high"
              className={inputClass}
            />
          </Field>

          <Field label="Insert requirements">
            <input
              value={state.inserts}
              onChange={(event) => patch({ inserts: event.target.value })}
              placeholder="e.g. die-cut cradle for two units"
              className={inputClass}
            />
          </Field>

          <div className="sm:col-span-2">
            <Field label="Delivery or supply notes">
              <textarea
                rows={3}
                value={state.supplyNotes}
                onChange={(event) => patch({ supplyNotes: event.target.value })}
                placeholder="Delivery schedule, storage constraints, how the pallet should be built…"
                className={areaClass}
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <span className="tech-label">Reference image or drawing (optional)</span>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <label className="btn-ghost cursor-pointer">
                {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Paperclip className="h-4 w-4" />}
                {uploading ? 'Uploading…' : 'Attach a reference'}
                <input type="file" accept="image/*,.pdf,.doc,.docx,.xls,.xlsx" className="hidden" onChange={onUpload} />
              </label>
              {fileName && <span className="text-xs text-muted-foreground">{fileName}</span>}
            </div>
            <p className="mt-2 text-[12px] text-muted-foreground">
              A product photo, artwork or a drawing. Files are stored privately — only our team can open them, through a
              secure link.
            </p>
            {errors.attachment && <span className="mt-1 block text-[12px] text-destructive">{errors.attachment}</span>}
          </div>
        </div>
      </div>

      <div>
        <p className="tech-label">Your details</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field label="Full name" required error={errors.name}>
            <input
              value={state.name}
              onChange={(event) => patch({ name: event.target.value })}
              className={inputClass}
              autoComplete="name"
            />
          </Field>
          <Field label="Company name">
            <input
              value={state.company}
              onChange={(event) => patch({ company: event.target.value })}
              className={inputClass}
              autoComplete="organization"
            />
          </Field>
          <Field label="Business email" required error={errors.email}>
            <input
              type="email"
              value={state.email}
              onChange={(event) => patch({ email: event.target.value })}
              className={inputClass}
              autoComplete="email"
            />
          </Field>
          <Field label="Phone number" required error={errors.phone}>
            <input
              value={state.phone}
              onChange={(event) => patch({ phone: event.target.value })}
              className={inputClass}
              autoComplete="tel"
            />
          </Field>
        </div>
      </div>

      <div>
        <p className="tech-label">Your configuration</p>
        <dl className="mt-3 border-y border-border">
          {summary.map((row) => (
            <div key={row.label} className="ledger-row items-center">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{row.label}</dt>
              <dd className="flex items-center justify-between gap-4">
                <span className="text-[14px] leading-snug">{row.value || 'Not specified'}</span>
                <button
                  type="button"
                  onClick={() => onEdit(row.step)}
                  className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.16em] text-primary underline-offset-4 hover:underline"
                >
                  Edit
                </button>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="border-l-2 border-primary bg-secondary px-4 py-3.5 text-[12.5px] leading-relaxed text-muted-foreground">
        Continuing opens the enquiry form with this configuration carried across. You confirm your consent and submit there —
        the enquiry is only created once our backend accepts it, and you will receive an enquiry reference.
      </p>
    </div>
  );
}