import { Link } from 'react-router-dom';
import Dieline from '@/components/site/Dieline';
import Reveal from '@/components/site/Reveal';
import { ANATOMY_CHIPS, ANATOMY_LAYERS } from '@/lib/industrial';

/**
 * 04 / Structural Drawing — the dieline set as a drawing sheet on paper, with
 * the layers it is built from beside it and the inputs a buyer decides listed
 * opposite. Light here on purpose: it sits between two dark plates, so the
 * drawing reads as a sheet taken off the press rather than another ink panel.
 */
export default function StructuralAnatomy() {
  return (
    <section className="border-b border-border bg-background py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <p className="section-mark">04 / Structural Drawing</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">Strength isn&apos;t an afterthought.</h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              Material, construction, dimensions and intended application all influence how a packaging solution
              performs.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="relative border border-border bg-card">
              <div aria-hidden="true" className="absolute inset-0 grid-field opacity-80" />
              <div className="relative p-3 sm:p-5">
                <Dieline tone="light" reference="RSC · GENERIC" revision="A" sheet="04" />
              </div>
            </div>
            <p className="mt-3 fig-caption">
              Fig. 04 · Regular slotted container dieline, drawn to your dimensions.
            </p>

            <ol className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {ANATOMY_LAYERS.map((layer) => (
                <li key={layer.code} className="flex items-start gap-3 border-t border-border pt-3">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-primary">{layer.code}</span>
                  <span>
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em]">{layer.label}</span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-muted-foreground">{layer.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="border border-border bg-card">
              <div className="sheet-head">
                <span>Specification inputs</span>
                <span>{String(ANATOMY_CHIPS.length).padStart(2, '0')}</span>
              </div>
              <ul>
                {ANATOMY_CHIPS.map((chip, index) => (
                  <li key={chip} className="flex items-center gap-4 border-b border-border px-6 py-4 last:border-b-0">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[0.95rem] font-medium uppercase tracking-[0.06em]">{chip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-l-2 border-primary pl-5">
              <p className="fig-caption">Issued with the quotation</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                The drawing above shows standard construction. Your dimensions, board grade and print are fixed on the
                drawing that goes out with the quotation — the same sheet the boxes are made to.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link to="/request-quote" className="btn-signal">
                Request a Quote ↗
              </Link>
              <Link to="/custom-packaging" className="link-arrow">
                Custom packaging
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}