import Reveal from '@/components/site/Reveal';
import Dieline from '@/components/site/Dieline';
import { SPEC_REQUIREMENTS } from '@/lib/aboutContent';

/** 07 — the specification detail, on a drafting plate beside a nominal blank. */
export default function SpecificationDetails() {
  return (
    <section className="surface-concrete border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">07 / Approach to specifications</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display-lg lg:col-span-6">Details matter before supply.</h2>
            <p className="text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-5 lg:col-start-8">
              A requirement is only quotable once its details are settled. These are the ones we work through with you —
              and they are written down before anything is supplied.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <figure className="surface-obsidian border border-border p-6 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="tech-label-light">Reference drawing</p>
                <p className="tech-label-light">RSC · mm · TBC</p>
              </div>
              <Dieline
                className="mt-6"
                tone="dark"
                sheet="07"
                reference="TBC"
                material="To be confirmed"
                ply="To be confirmed"
              />
              <figcaption className="mt-6 border-t border-white/12 pt-4 text-[12.5px] leading-relaxed text-white/60">
                A nominal blank. Panel widths, flap depths and board grade are set once the requirement is confirmed with
                you.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={60}>
            <dl className="border-t border-border">
              {SPEC_REQUIREMENTS.map((item) => (
                <div key={item.number} className="grid grid-cols-[auto_1fr] gap-x-5 border-b border-border py-4">
                  <dt className="font-mono text-[10.5px] tracking-[0.16em] text-primary">{item.number}</dt>
                  <dd>
                    <span className="block text-[14.5px] font-medium">{item.title}</span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-muted-foreground">{item.body}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-7 border-l-2 border-primary pl-5 text-[13.5px] leading-relaxed text-muted-foreground">
              Specifications are confirmed with you before quotation or supply. Nothing on this page asserts a tested
              performance figure, a certification or a delivery guarantee.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}