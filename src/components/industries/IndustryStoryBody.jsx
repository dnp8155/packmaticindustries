import { Link } from 'react-router-dom';
import { editorialFor } from '@/lib/industries';
import { cn } from '@/lib/utils';

/**
 * The content half of an industry story, shared by every layout. General
 * considerations (what the brief has to settle) sit apart from the sector
 * points our team confirms, and a bordered note carries the honest statement
 * about what is — and is not — verified for the sector.
 */
export default function IndustryStoryBody({ industry, index, dark = false }) {
  const editorial = editorialFor(industry.slug);
  const label = dark ? 'tech-label-light' : 'tech-label';

  return (
    <div>
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[11px] tracking-[0.2em] text-primary">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={cn('font-mono text-[10px] uppercase tracking-[0.18em]', dark ? 'text-white/60' : 'text-muted-foreground')}>
          {industry.name}
        </span>
      </div>

      <h3 className={cn('display-md mt-5 max-w-[20ch]', dark && 'text-white')}>{editorial.headline}</h3>

      {industry.tagline && (
        <p className={cn('mt-4 font-mono text-[10.5px] uppercase tracking-[0.18em]', dark ? 'text-white/60' : 'text-muted-foreground')}>
          {industry.tagline}
        </p>
      )}

      {industry.description && (
        <p className={cn('mt-5 max-w-[56ch] text-[15px] leading-relaxed', dark ? 'text-white/65' : 'text-foreground/75')}>
          {industry.description}
        </p>
      )}

      <div className={cn('mt-8 grid gap-8 border-t pt-7 sm:grid-cols-2', dark ? 'border-white/15' : 'border-border')}>
        <div>
          <p className={label}>General considerations</p>
          <ul className="mt-3 space-y-2.5">
            {editorial.considerations.map((item) => (
              <li
                key={item}
                className={cn('flex items-start gap-2.5 text-[14px] leading-snug', dark && 'text-white/70')}
              >
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-foreground/25" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {(industry.needs || []).length > 0 && (
          <div>
            <p className={label}>Points we confirm with you</p>
            <ul className="mt-3 space-y-2.5">
              {industry.needs.map((need) => (
                <li
                  key={need}
                  className={cn('flex items-start gap-2.5 text-[14px] leading-snug', dark && 'text-white/70')}
                >
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-primary" />
                  {need}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p
        className={cn(
          'mt-7 border-l-2 border-primary px-4 py-3.5 text-[13px] leading-relaxed',
          dark ? 'bg-white/[0.06] text-white/65' : 'bg-secondary text-muted-foreground'
        )}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">Confirmed in writing</span>
        <span className="mt-1.5 block">{editorial.confirm}</span>
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
        <Link
          to={editorial.ctaHref}
          className={dark ? 'btn-signal' : 'btn-steel'}
        >
          {editorial.cta}
        </Link>
        <Link
          to={`/request-quote?intended_use=${encodeURIComponent(industry.name)}&requirements=${encodeURIComponent(
            `Industry: ${industry.name}`
          )}&source=industries-story`}
          className={dark ? 'btn-ghost-light' : 'link-arrow'}
        >
          Request a quote
        </Link>
      </div>
    </div>
  );
}