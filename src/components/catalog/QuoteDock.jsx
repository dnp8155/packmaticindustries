import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

/**
 * The consolidated quote list. Products are gathered here from the catalogue and
 * submitted as one enquiry, so a buyer with several packaging requirements fills
 * the form once. Comparison is offered from the same list.
 *
 * On mobile it sits above the site's contact bar so both stay reachable.
 */
export default function QuoteDock({ items = [], onRemove, onClear, onCompare }) {
  if (items.length === 0) return null;

  const slugs = items.map((item) => item.slug).join(',');
  const quoteHref = `/request-quote?products=${encodeURIComponent(slugs)}&source=catalogue-quote-list`;

  return (
    <div className="fixed inset-x-0 bottom-[68px] z-40 border-t border-white/15 bg-void text-void-foreground lg:bottom-0">
      <div className="shell flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="flex min-w-0 items-center gap-3">
          <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">
            Quote list · {items.length}
          </p>
          <ul className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-0.5">
            {items.map((item) => (
              <li key={item.id || item.slug} className="shrink-0">
                <button
                  type="button"
                  onClick={() => onRemove(item)}
                  className="inline-flex items-center gap-2 border border-white/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white/60"
                >
                  {item.name}
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button type="button" onClick={onClear} className="btn-ghost-light !px-4 !py-3">
            Clear
          </button>
          <button
            type="button"
            onClick={onCompare}
            disabled={items.length < 2}
            className="btn-ghost-light !px-4 !py-3 disabled:opacity-40"
          >
            Compare specs
          </button>
          <Link to={quoteHref} className="btn-signal flex-1 justify-center whitespace-nowrap lg:flex-none">
            Request pricing · {items.length}
          </Link>
        </div>
      </div>
    </div>
  );
}