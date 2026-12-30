import { useEffect, useRef } from 'react';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { cn } from '@/lib/utils';

/**
 * The industry navigation strip under the hero. Horizontally swipeable on a
 * phone, keyboard reachable everywhere, and it keeps the selected sector in
 * view when the selection changes elsewhere on the page.
 */
export default function IndustryStrip({ industries = [], activeSlug, onSelect }) {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !activeSlug) return;
    const active = list.querySelector(`[data-industry="${activeSlug}"]`);
    if (!active) return;
    const left = active.offsetLeft - list.clientWidth / 2 + active.clientWidth / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [activeSlug]);

  if (industries.length === 0) return null;

  return (
    <div className="relative border-t border-white/12 bg-black/25 backdrop-blur-sm">
      <div className="shell py-3.5">
        <div className="flex items-center gap-5">
          <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 lg:block">
            {String(industries.length).padStart(2, '0')} sectors
          </span>
          <ul
            ref={listRef}
            className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {industries.map((industry) => {
              const selected = industry.slug === activeSlug;
              return (
                <li key={industry.slug} className="snap-start">
                  <button
                    type="button"
                    data-industry={industry.slug}
                    onClick={() => onSelect?.(industry.slug)}
                    aria-current={selected}
                    className={cn(
                      'flex shrink-0 items-center gap-2.5 border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors',
                      selected
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-white/15 text-white/70 hover:border-white/45 hover:text-white'
                    )}
                  >
                    <IndustryIcon slug={industry.slug} className="h-3.5 w-3.5" />
                    {industry.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}