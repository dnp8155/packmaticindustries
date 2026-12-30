import { FINISHING_OPTIONS, PRINTING_STUDIO } from '@/lib/boxStudio';
import { OptionCard, OptionRow, StepHeading, UnsureNote } from './StudioControls';

/** 04 — printing and finishing. */
export default function AppearanceStep({ state, patch }) {
  return (
    <div>
      <StepHeading
        index={4}
        title="How should the box look?"
        note="Choose the closest match. Artwork is not needed to start an enquiry — the print method and colour count are settled during specification review."
      />

      <div className="mt-6">
        <p className="tech-label">Printing</p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {PRINTING_STUDIO.map((option) => (
            <OptionCard
              key={option.key}
              selected={state.printing === option.key}
              onClick={() => patch({ printing: option.key })}
              title={option.label}
            />
          ))}
        </div>
      </div>

      <div className="mt-7">
        <p className="tech-label">Finishing</p>
        <div className="mt-3">
          <OptionRow
            options={FINISHING_OPTIONS}
            value={state.finishing}
            onSelect={(value) => patch({ finishing: value })}
          />
        </div>
        <p className="mt-2.5 text-[12px] text-muted-foreground">
          Finishing depends on the board and the print method — the team confirms what suits the structure you selected.
        </p>
      </div>

      <UnsureNote>
        Choose <strong>Not sure</strong> for either field and the team will recommend an approach once the product and
        quantity are known.
      </UnsureNote>
    </div>
  );
}