import { cn } from '@/lib/utils';

/** Shared input styling so every form on the site lines up the same way. */
export const fieldInput =
  'mt-2 h-12 w-full border border-input bg-card px-4 text-sm outline-none transition-colors focus:border-primary disabled:opacity-60';
export const fieldTextarea =
  'mt-2 w-full border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary';
export const fieldSelect = `${fieldInput} appearance-none`;

/**
 * Labelled field for the enquiry forms: a technical register label, an optional
 * required marker, a hint, and an accessible inline error. `highlight` brings a
 * field forward without changing its rules, so a visitor is never blocked by a
 * detail they do not have yet.
 */
export default function FormField({ label, htmlFor, required, error, hint, highlight, className = '', children }) {
  return (
    <div className={cn('block', highlight && 'border-l-2 border-primary/60 pl-3.5', className)}>
      <label htmlFor={htmlFor} className={cn('tech-label flex items-baseline gap-1.5', highlight && 'text-primary')}>
        {label}
        {required && (
          <>
            <span className="text-primary" aria-hidden="true">
              *
            </span>
            <span className="sr-only">(required)</span>
          </>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${htmlFor}-hint`} className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}