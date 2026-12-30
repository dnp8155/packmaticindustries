import { useMemo, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * One collapsible filter group. A long option list gets its own search box so a
 * value can be found without scrolling the whole sidebar. `single` switches the
 * group to a mutually exclusive choice, used for the category.
 */
export default function FilterGroup({
  label,
  options = [],
  selected = [],
  onToggle,
  onClear,
  searchable = false,
  single = false,
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [term, setTerm] = useState('');

  const visible = useMemo(() => {
    const needle = term.trim().toLowerCase();
    if (!needle) return options;
    return options.filter((option) => option.label.toLowerCase().includes(needle));
  }, [options, term]);

  return (
    <div className="border-b border-border py-4">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="font-mono text-[10.5px] uppercase tracking-[0.18em]">
          {label}
          {selected.length > 0 && <span className="ml-2 text-primary">{selected.length}</span>}
        </span>
        <ChevronDown
          className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="mt-3">
          {searchable && options.length > 6 && (
            <div className="mb-3 flex items-center border border-input bg-card px-2.5">
              <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder={`Search ${label.toLowerCase()}`}
                aria-label={`Search ${label}`}
                className="h-9 w-full bg-transparent px-2.5 text-[13px] outline-none placeholder:text-muted-foreground"
              />
            </div>
          )}

          {visible.length === 0 ? (
            term.trim() ? (
              <p className="px-2 text-[13px] text-muted-foreground">No matching option.</p>
            ) : null
          ) : (
            <ul className="space-y-0.5">
              {visible.map((option) => {
                const active = selected.includes(option.value);

                if (single) {
                  return (
                    <li key={option.value}>
                      <button
                        type="button"
                        onClick={() => onToggle(option.value)}
                        aria-pressed={active}
                        className={cn(
                          'w-full border-l-2 px-3 py-1.5 text-left text-[13.5px] transition-colors',
                          active
                            ? 'border-primary font-medium text-foreground'
                            : 'border-transparent text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {option.label}
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={option.value}>
                    <button
                      type="button"
                      onClick={() => onToggle(option.value)}
                      aria-pressed={active}
                      className={cn(
                        'flex w-full items-start gap-2.5 px-2 py-1.5 text-left text-[13.5px] leading-snug transition-colors',
                        active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center border',
                          active ? 'border-primary bg-primary text-primary-foreground' : 'border-input'
                        )}
                      >
                        {active && <Check className="h-2.5 w-2.5" />}
                      </span>
                      {option.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {selected.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-3 w-3" aria-hidden="true" /> Clear {label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}