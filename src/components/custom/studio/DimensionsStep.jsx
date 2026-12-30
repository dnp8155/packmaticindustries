import { DIMENSION_BASIS, UNITS, equivalentLabel } from '@/lib/boxStudio';
import { Field, OptionRow, StepHeading, UnsureNote, inputClass } from './StudioControls';

/** 02 — dimensions, with the unit actually converting what has been entered. */
export default function DimensionsStep({ state, patch, onUnitChange, error }) {
  const dimensions = [
    ['length', 'Length'],
    ['width', 'Width'],
    ['height', 'Height'],
  ];

  return (
    <div>
      <StepHeading
        index={2}
        title="What size does the box need to be?"
        note="Enter the size you need in whichever unit suits you. Leave the fields blank if the size is not settled yet — we will confirm it with you."
      />

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {dimensions.map(([key, label]) => (
          <Field key={key} label={label}>
            <input
              type="number"
              min="1"
              inputMode="decimal"
              value={state[key]}
              onChange={(event) => patch({ [key]: event.target.value })}
              placeholder="0"
              className={inputClass}
            />
            <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {equivalentLabel(state[key], state.unit) || '—'}
            </span>
          </Field>
        ))}
      </div>

      <div className="mt-7">
        <p className="tech-label">Measurement unit</p>
        <div className="mt-3">
          <OptionRow options={UNITS} value={state.unit} onSelect={onUnitChange} />
        </div>
        <p className="mt-2.5 text-[12px] text-muted-foreground">
          Switching the unit converts the figures you have already entered.
        </p>
      </div>

      <div className="mt-7">
        <p className="tech-label">Dimension basis</p>
        <div className="mt-3">
          <OptionRow
            options={DIMENSION_BASIS}
            value={state.dimensionBasis}
            onSelect={(value) => patch({ dimensionBasis: value })}
          />
        </div>
      </div>

      {error && <p className="mt-4 text-[12.5px] text-destructive">{error}</p>}

      <UnsureNote>
        Not sure of the size yet? Leave the fields blank and continue — the team confirms dimensions against the product
        before anything is quoted.
      </UnsureNote>
    </div>
  );
}