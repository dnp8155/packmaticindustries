import { QUANTITY_BASIS } from '@/lib/boxStudio';
import { Field, OptionRow, StepHeading, UnsureNote, inputClass } from './StudioControls';

/** 05 — volume, how often, and where it goes. */
export default function QuantityStep({ state, patch, error }) {
  return (
    <div>
      <StepHeading
        index={5}
        title="How many, and how often?"
        note="An approximate figure is enough to begin. Volumes are confirmed at quotation, and pricing depends on the quantity you settle on."
      />

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field label="Required quantity" required hint="An approximate figure is fine." error={error}>
          <input
            type="number"
            min="1"
            inputMode="numeric"
            value={state.quantity}
            onChange={(event) => patch({ quantity: event.target.value })}
            placeholder="e.g. 5000"
            className={inputClass}
          />
        </Field>

        <div>
          <p className="tech-label">Requirement basis</p>
          <div className="mt-3">
            <OptionRow
              options={QUANTITY_BASIS}
              value={state.quantityBasis}
              onSelect={(value) => patch({ quantityBasis: value })}
            />
          </div>
        </div>
      </div>

      <div className="mt-7 max-w-md">
        <Field label="Delivery location" hint="Where the order needs to reach. You can refine this on the enquiry form.">
          <input
            value={state.deliveryLocation}
            onChange={(event) => patch({ deliveryLocation: event.target.value })}
            placeholder="City, state or full address"
            className={inputClass}
          />
        </Field>
      </div>

      <UnsureNote>
        Recurring requirements are quoted on the same basis as a first run, with the repeat volume and schedule agreed
        alongside it.
      </UnsureNote>
    </div>
  );
}