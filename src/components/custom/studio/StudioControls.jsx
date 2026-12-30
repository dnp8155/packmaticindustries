import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Shared controls for the studio panels, so every step reads the same. */

export function StepHeading({ index, title, note }) {
  return (
    <div className="border-b border-border pb-5">
      <p className="eyebrow text-primary">
        Step {String(index).padStart(2, '0')}
      </p>
      <h3 className="display-sm mt-3">{title}</h3>
      {note && <p className="mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-muted-foreground">{note}</p>}
    </div>
  );
}

export function Field({ label, required, hint, error, children }) {
  return (
    <label className="block">
      <span className="tech-label">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
      {hint && !error && <span className="mt-1.5 block text-[12px] text-muted-foreground">{hint}</span>}
      {error && <span className="mt-1.5 block text-[12px] text-destructive">{error}</span>}
    </label>
  );
}

export const inputClass =
  'mt-2 h-12 w-full border border-input bg-card px-4 text-sm outline-none transition-colors focus:border-primary';

export const selectClass =
  'mt-2 h-12 w-full border border-input bg-card px-3 text-sm outline-none transition-colors focus:border-primary';

export const areaClass =
  'mt-2 w-full border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary';

/** A selectable card, used for box styles and materials. */
export function OptionCard({ selected, onClick, title, note, children, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'flex w-full items-start gap-3 border p-4 text-left transition-colors',
        selected ? 'border-primary bg-primary/[0.07]' : 'border-border hover:border-foreground/40',
        className
      )}
    >
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="font-display text-[0.98rem] leading-tight">{title}</span>
          {selected && <Check className="h-3.5 w-3.5 shrink-0 text-primary" />}
        </span>
        {note && <span className="mt-1 block text-[12.5px] leading-relaxed text-muted-foreground">{note}</span>}
        {children}
      </span>
    </button>
  );
}

/** A compact selectable chip row. */
export function OptionRow({ options, value, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const optionValue = typeof option === 'string' ? option : option.label;
        const selected = value === optionValue;
        return (
          <button
            key={optionValue}
            type="button"
            onClick={() => onSelect(optionValue)}
            aria-pressed={selected}
            className={cn(
              'border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors',
              selected ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground'
            )}
          >
            {optionValue}
          </button>
        );
      })}
    </div>
  );
}

/** The standard escape hatch: every technical decision accepts "not sure". */
export function UnsureNote({ children }) {
  return <p className="mt-4 border-l-2 border-primary bg-secondary px-4 py-3 text-[12.5px] leading-relaxed text-muted-foreground">{children}</p>;
}