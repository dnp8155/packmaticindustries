import { BOX_STYLES } from '@/lib/boxStudio';
import { OptionCard, StepHeading, UnsureNote } from './StudioControls';

/** 01 — the structure the buyer is starting from. */
export default function StyleStep({ state, patch, categories, error }) {
  const available = new Set(categories.map((category) => category.slug));

  return (
    <div>
      <StepHeading
        index={1}
        title="Which structure are you starting from?"
        note="Pick the format closest to what you have in mind. If nothing fits, choose Other / Not Sure — the structure can be worked out from the product."
      />

      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
        {BOX_STYLES.map((style) => (
          <OptionCard
            key={style.key}
            selected={state.style === style.key}
            onClick={() => patch({ style: style.key })}
            title={style.label}
            note={style.note}
          >
            {style.category && available.has(style.category) && (
              <span className="mt-2 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-primary">
                Catalogue format available
              </span>
            )}
          </OptionCard>
        ))}
      </div>

      {error && <p className="mt-4 text-[12.5px] text-destructive">{error}</p>}

      <UnsureNote>
        Every structure below can be supplied plain or printed, and sized to your product. Nothing is fixed at this stage —
        the team confirms the structure against the product and handling method before a specification is issued.
      </UnsureNote>
    </div>
  );
}