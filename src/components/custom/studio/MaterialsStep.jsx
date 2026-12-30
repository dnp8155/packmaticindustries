import { MATERIALS, WALL_BUILDS, findWall } from '@/lib/boxStudio';
import { cn } from '@/lib/utils';
import { Field, OptionCard, StepHeading, UnsureNote, inputClass } from './StudioControls';

/** 03 — board family, wall construction and board weight. */
export default function MaterialsStep({ state, patch }) {
  const wall = findWall(state.wall);

  return (
    <div>
      <StepHeading
        index={3}
        title="Which board should the box be made from?"
        note="A preference is enough. The board and wall build are selected against the product weight, handling method and route, and confirmed with you before supply."
      />

      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
        {MATERIALS.map((material) => (
          <OptionCard
            key={material.key}
            selected={state.material === material.key}
            onClick={() => patch({ material: material.key })}
            title={material.label}
            note={material.note}
          />
        ))}
      </div>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="tech-label">Ply / wall construction</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {WALL_BUILDS.map((option) => (
              <button
                key={option.key}
                type="button"
                onClick={() => patch({ wall: option.key })}
                aria-pressed={state.wall === option.key}
                className={cn(
                  'border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors',
                  state.wall === option.key
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground'
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            {wall ? wall.build : 'Confirmed with you'}
          </p>
        </div>

        <Field label="GSM or board specification, if known" hint="Leave blank if you are not sure — our team will advise.">
          <input
            value={state.gsm}
            onChange={(event) => patch({ gsm: event.target.value })}
            placeholder="e.g. 300"
            className={inputClass}
          />
        </Field>
      </div>

      <UnsureNote>
        No performance, load or barrier property is claimed for any board here. The wall build that goes into your quotation
        is confirmed against the requirement and issued on the specification sheet.
      </UnsureNote>
    </div>
  );
}