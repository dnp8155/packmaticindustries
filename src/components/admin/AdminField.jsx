import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Field({ label, hint, children, required, className = '' }) {
  return (
    <label className={cn('block', className)}>
      <span className="tech-label">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

const inputClass = 'mt-2 h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm outline-none focus:border-primary';

export function TextInput({ className = '', ...props }) {
  return <input {...props} className={cn(inputClass, className)} />;
}

export function TextArea({ rows = 4, className = '', ...props }) {
  return <textarea rows={rows} {...props} className={cn('mt-2 w-full rounded-xl border border-input bg-card px-3.5 py-3 text-sm outline-none focus:border-primary', className)} />;
}

export function Select({ className = '', ...props }) {
  return <select {...props} className={cn(inputClass, className)} />;
}

/** Comma-separated list editor bound to an array value. */
export function ListInput({ label, value = [], onChange, hint, placeholder }) {
  return (
    <Field label={label} hint={hint}>
      <TextInput
        value={(value || []).join(', ')}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(
            event.target.value
              .split(',')
              .map((entry) => entry.trim())
              .filter(Boolean)
          )
        }
      />
    </Field>
  );
}

export function Toggle({ label, checked, onChange, hint }) {
  return (
    <label className="flex items-start gap-3">
      <input type="checkbox" checked={Boolean(checked)} onChange={(event) => onChange(event.target.checked)} className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]" />
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
      </span>
    </label>
  );
}

export function SectionCard({ title, description, children, action }) {
  return (
    <section className="panel p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-lg font-extrabold">{title}</h2>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function FormOverlay({ title, subtitle, onClose, onSave, saving, children, saveLabel = 'Save', destructive }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-void/60 backdrop-blur-sm">
      <div className="mx-auto my-6 w-full max-w-3xl px-4">
        <div className="rounded-2xl border border-border bg-background shadow-lift-lg">
          <div className="flex items-start justify-between gap-4 border-b border-border p-6">
            <div>
              <h2 className="font-heading text-xl font-extrabold">{title}</h2>
              {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-accent">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="max-h-[70vh] overflow-y-auto p-6">{children}</div>
          <div className="flex items-center justify-end gap-3 border-t border-border p-5">
            <button type="button" onClick={onClose} className="rounded-full border border-border px-5 py-2.5 text-sm font-bold">
              Cancel
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={saving}
              className={cn(
                'rounded-full px-6 py-2.5 text-sm font-bold disabled:opacity-60',
                destructive ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground'
              )}
            >
              {saving ? 'Saving…' : saveLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}