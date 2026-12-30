import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import IndustryIcon from '@/components/industries/IndustryIcon';
import Reveal from '@/components/site/Reveal';
import { SPEC_CATEGORIES, editorialFor, resolveRecommended } from '@/lib/industries';
import { cn } from '@/lib/utils';

/**
 * Industry discovery. The list on the left is a real tab list — arrow keys,
 * Home and End move through it — and the panel on the right answers the
 * selection with the requirements, formats and questions that belong to it.
 */
export default function IndustrySelector({ industries = [], categories = [], active, onSelect }) {
  const [term, setTerm] = useState('');

  const filtered = useMemo(() => {
    const needle = term.trim().toLowerCase();
    if (!needle) return industries;
    return industries.filter((industry) =>
      [industry.name, industry.tagline, industry.description]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(needle))
    );
  }, [industries, term]);

  const editorial = editorialFor(active?.slug);
  const recommended = resolveRecommended(active, categories);
  const questions = SPEC_CATEGORIES.filter((spec) => editorial.focus.includes(spec.key));

  const onKeyDown = (event) => {
    const index = industries.findIndex((industry) => industry.slug === active?.slug);
    if (index < 0) return;
    let next = null;
    if (event.key === 'ArrowDown') next = (index + 1) % industries.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + industries.length) % industries.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = industries.length - 1;
    if (next === null) return;
    event.preventDefault();
    onSelect?.(industries[next].slug);
    event.currentTarget.querySelector(`[data-tab="${industries[next].slug}"]`)?.focus();
  };

  return (
    <section className="border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">02 / Industry selector</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">
              One packaging partner.
              <br />
              Multiple industry needs.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              Choose a sector to see what its brief usually has to settle, the formats that answer it and the questions our
              team confirms before a specification is issued.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <label className="block">
              <span className="tech-label">Find an industry</span>
              <span className="relative mt-2 block">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                  placeholder="Search sectors…"
                  className="h-12 w-full border border-input bg-card pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary"
                />
              </span>
            </label>

            <div
              role="tablist"
              aria-label="Industries"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="mt-4 border border-border bg-card"
            >
              {filtered.length === 0 ? (
                <p className="px-4 py-6 text-[13px] text-muted-foreground">
                  No sector matches &ldquo;{term}&rdquo;. Clear the search to see all {industries.length}.
                </p>
              ) : (
                filtered.map((industry) => {
                  const selected = industry.slug === active?.slug;
                  return (
                    <button
                      key={industry.slug}
                      type="button"
                      role="tab"
                      data-tab={industry.slug}
                      id={`industry-tab-${industry.slug}`}
                      aria-selected={selected}
                      aria-controls={`industry-panel-${industry.slug}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => onSelect?.(industry.slug)}
                      className={cn(
                        'flex w-full items-center gap-3 border-b border-border px-4 py-3.5 text-left transition-colors last:border-b-0',
                        selected ? 'bg-void text-void-foreground' : 'hover:bg-secondary'
                      )}
                    >
                      <IndustryIcon slug={industry.slug} className="h-4 w-4 shrink-0" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[0.98rem] leading-tight">{industry.name}</span>
                        {industry.tagline && (
                          <span
                            className={cn(
                              'mt-0.5 block truncate font-mono text-[9.5px] uppercase tracking-[0.14em]',
                              selected ? 'text-white/60' : 'text-muted-foreground'
                            )}
                          >
                            {industry.tagline}
                          </span>
                        )}
                      </span>
                      <ArrowRight className={cn('h-3.5 w-3.5 shrink-0', selected ? 'text-primary' : 'text-muted-foreground')} />
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {active && (
            <div
              role="tabpanel"
              id={`industry-panel-${active.slug}`}
              aria-labelledby={`industry-tab-${active.slug}`}
              tabIndex={-1}
              className="lg:col-span-8"
            >
              <div className="sheet">
                <div className="sheet-head">
                  <span>Application brief</span>
                  <span>{active.name}</span>
                </div>

                <div className="p-6 lg:p-8">
                  {active.tagline && <p className="eyebrow text-primary">{active.tagline}</p>}
                  <h3 className="display-md mt-4">{active.name}</h3>
                  {active.description && (
                    <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
                      {active.description}
                    </p>
                  )}

                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <p className="tech-label">Requirements to confirm</p>
                      <ul className="mt-3 space-y-2.5">
                        {(active.needs || []).map((need) => (
                          <li key={need} className="flex items-start gap-2.5 text-[14px] leading-snug">
                            <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-primary" />
                            {need}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="tech-label">Customisation options</p>
                      <ul className="mt-3 space-y-2.5">
                        {(active.customization || []).map((option) => (
                          <li key={option} className="flex items-start gap-2.5 text-[14px] leading-snug">
                            <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-foreground/25" />
                            {option}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {recommended.length > 0 && (
                    <div className="mt-8 border-t border-border pt-7">
                      <p className="tech-label">Recommended formats</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {recommended.map((category) => (
                          <li key={category.slug}>
                            <Link
                              to={`/products/${category.slug}`}
                              className="chip transition-colors hover:border-primary hover:text-primary"
                            >
                              {category.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {questions.length > 0 && (
                    <div className="mt-8 border-t border-border pt-7">
                      <p className="tech-label">Specification questions for this sector</p>
                      <dl className="mt-3 divide-y divide-border border-y border-border">
                        {questions.map((question) => (
                          <div key={question.key} className="py-3">
                            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
                              {question.label}
                            </dt>
                            <dd className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">{question.question}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  <p className="mt-8 flex items-start gap-2.5 border-l-2 border-primary bg-secondary px-4 py-3.5 text-[13px] leading-relaxed text-muted-foreground">
                    <span className="tech-label mt-0.5 shrink-0 text-primary">Confirmed in writing</span>
                    <span>{editorial.confirm}</span>
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                    <Link
                      to={`/request-quote?intended_use=${encodeURIComponent(active.name)}&requirements=${encodeURIComponent(
                        `Industry: ${active.name}`
                      )}&source=industries-selector`}
                      className="btn-signal"
                    >
                      Request a quote for {active.name}
                    </Link>
                    <Link to={editorial.ctaHref} className="link-arrow">
                      {editorial.cta}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}