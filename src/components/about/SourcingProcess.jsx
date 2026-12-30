import Reveal from '@/components/site/Reveal';
import { SOURCING_STEPS } from '@/lib/aboutContent';

/**
 * 04 — the sourcing process. A horizontal rail on desktop, a vertical rail on
 * mobile: the same five numbered nodes, connected by a single ruled line.
 */
export default function SourcingProcess() {
  return (
    <section className="border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">04 / Our process</p>
          <h2 className="display-lg mt-6 max-w-[22ch]">From your requirement to a coordinated supply.</h2>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-muted-foreground">
            Five stages, and nothing moves forward without your agreement at the confirmation stage. No stage commits you
            to an order.
          </p>
        </Reveal>

        <ol className="mt-16 grid gap-y-9 lg:grid-cols-5 lg:gap-x-8 lg:gap-y-0">
          {SOURCING_STEPS.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              delay={index * 60}
              className="relative border-l border-border pl-7 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] bg-primary lg:left-0 lg:top-[-5px]"
              />
              <span className="font-mono text-[10.5px] tracking-[0.2em] text-primary">{step.number}</span>
              <h3 className="display-sm mt-3">{step.title}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted-foreground">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}