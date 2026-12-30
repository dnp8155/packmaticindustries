import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ASSISTANCE, PROCESS_OUTLINE } from '@/lib/quoteOptions';
import { cn } from '@/lib/utils';

/** Contextual help for the active step; collapsible on mobile, always open on desktop. */
export default function AssistancePanel({ step }) {
  const [open, setOpen] = useState(false);
  const content = ASSISTANCE[step] || ASSISTANCE[0];

  return (
    <div className="sheet">
      <div className="sheet-head">
        <span>{content.title}</span>
        <span>
          {String(step + 1).padStart(2, '0')} / {String(ASSISTANCE.length).padStart(2, '0')}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left lg:hidden"
      >
        <span className="tech-label">{open ? 'Hide guidance' : 'Show guidance'}</span>
        <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform duration-300', open && 'rotate-180')} aria-hidden="true" />
      </button>

      <div className={cn('px-5 pb-6 lg:block lg:pt-6', open ? 'block pt-1' : 'hidden')}>
        <p className="text-[13.5px] leading-relaxed text-muted-foreground">{content.body}</p>

        <ul className="mt-4 space-y-2.5">
          {content.points.map((point) => (
            <li key={point} className="flex gap-3 text-[13px] leading-relaxed text-muted-foreground">
              <span aria-hidden="true" className="mt-[7px] h-[3px] w-[3px] shrink-0 bg-primary" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-border pt-5">
          <p className="tech-label">Quotation process</p>
          <ol className="mt-3 space-y-3">
            {PROCESS_OUTLINE.map((item, index) => (
              <li key={item} className="flex items-start gap-3">
                <span className="font-mono text-[10px] tracking-[0.18em] text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[13px] leading-snug text-foreground">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}