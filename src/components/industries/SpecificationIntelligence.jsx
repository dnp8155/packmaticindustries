import { ArrowRight, HelpCircle } from 'lucide-react';
import BoxGlyph from '@/components/site/BoxGlyph';
import Reveal from '@/components/site/Reveal';
import { SPEC_CATEGORIES, editorialFor } from '@/lib/industries';
import { cn } from '@/lib/utils';

/**
 * The application defines the specification. A structure reference sits beside
 * the list of decisions a brief has to settle; selecting an industry lifts the
 * questions that sector usually turns on. No value is ever recommended here —
 * the panel only asks, and hands the visitor to the builder or to our team.
 */
export default function SpecificationIntelligence({ active, onBuild }) {
  const editorial = editorialFor(active?.slug);
  const focus = editorial.focus || [];

  return (
    <section className="surface-obsidian relative overflow-hidden py-20 text-void-foreground lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />
      <div className="shell relative">
        <Reveal>
          <p className="section-mark">04 / Specification intelligence</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg text-white lg:col-span-6">
              The application defines
              <br />
              the specification.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-white/65 lg:col-span-6">
              Eight decisions settle a packaging brief. Which of them matter first depends entirely on what is being packed —
              so the questions reorder themselves around the sector you selected.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden border border-white/12 bg-black graph-field">
              <div className="grid aspect-[4/3] place-items-center p-10">
                <BoxGlyph
                  variant="industrial"
                  className="h-full max-h-[300px] w-auto"
                  label="Packaging structure reference"
                />
              </div>

              <span aria-hidden="true" className="absolute left-4 top-4 h-4 w-4 border-l border-t border-white/40" />
              <span aria-hidden="true" className="absolute right-4 top-4 h-4 w-4 border-r border-t border-white/40" />
              <span aria-hidden="true" className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-white/40" />
              <span aria-hidden="true" className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-white/40" />

              <span className="glass-label absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
                Structure reference · not to scale
              </span>
            </div>
            <p className="fig-caption mt-3">
              A structural reference drawing. Board grade, wall build and tolerances are issued on your specification sheet.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80}>
            <div className="border border-white/12 bg-white/[0.04]">
              <div className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-3">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/60">
                  Specification interface
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-primary">
                  {active ? `Tuned to ${active.name}` : 'All sectors'}
                </span>
              </div>

              <ul>
                {SPEC_CATEGORIES.map((spec) => {
                  const lifted = focus.includes(spec.key);
                  return (
                    <li
                      key={spec.key}
                      className={cn(
                        'grid gap-1 border-b border-white/10 px-5 py-4 transition-colors last:border-b-0 sm:grid-cols-[minmax(0,12rem)_1fr] sm:gap-6',
                        lifted && 'bg-primary/[0.09]'
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={cn('h-1.5 w-1.5 shrink-0', lifted ? 'bg-primary' : 'bg-white/25')}
                        />
                        <span
                          className={cn(
                            'font-mono text-[10px] uppercase tracking-[0.16em]',
                            lifted ? 'text-primary' : 'text-white/60'
                          )}
                        >
                          {spec.label}
                        </span>
                      </span>
                      <span className={cn('text-[13.5px] leading-relaxed', lifted ? 'text-white/85' : 'text-white/60')}>
                        {spec.question}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/12 px-5 py-5">
                <button type="button" onClick={onBuild} className="btn-signal">
                  Build your packaging requirement
                </button>
                <a
                  href="/request-quote?intent=advice&source=industries-specification"
                  className="btn-ghost-light inline-flex items-center gap-2.5"
                >
                  <HelpCircle className="h-4 w-4" />
                  Not sure — ask our team
                </a>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-white/60">
              <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              Nothing here is a recommendation. We issue a structural specification only once the product, packed weight and
              route are known.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}