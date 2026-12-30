import { Check } from 'lucide-react';
import { STEP_TITLES } from '@/lib/quoteOptions';
import { cn } from '@/lib/utils';

/**
 * Progress indicator. Steps ahead of the furthest completed one are not
 * clickable, so nothing on the rail looks reachable when it is not.
 */
export default function QuoteStepper({ step, furthest, onSelect }) {
  return (
    <ol className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
      {STEP_TITLES.map((title, index) => {
        const active = index === step;
        const done = index < furthest;
        const reachable = index <= furthest;
        return (
          <li key={title} className="bg-card">
            <button
              type="button"
              onClick={() => reachable && onSelect(index)}
              disabled={!reachable}
              aria-current={active ? 'step' : undefined}
              className={cn(
                'flex h-full w-full flex-col gap-2 px-4 py-3.5 text-left transition-colors',
                reachable ? 'cursor-pointer hover:bg-secondary/60' : 'cursor-default',
                active && 'bg-void text-void-foreground hover:bg-void'
              )}
            >
              <span className="flex items-center gap-2">
                <span
                  className={cn(
                    'grid h-4 w-4 shrink-0 place-items-center font-mono text-[9px]',
                    active ? 'bg-primary text-primary-foreground' : done ? 'bg-success text-success-foreground' : 'bg-secondary text-muted-foreground'
                  )}
                >
                  {done && !active ? <Check className="h-2.5 w-2.5" /> : String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={cn(
                    'font-mono text-[9.5px] uppercase tracking-[0.16em]',
                    active ? 'text-white/65' : 'text-muted-foreground'
                  )}
                >
                  Step {String(index + 1).padStart(2, '0')}
                </span>
              </span>
              <span className={cn('text-[13px] leading-snug', active ? 'text-white' : 'text-foreground')}>{title}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}