import { PROCESS_STEPS } from '@/lib/homeContent';
import Reveal from '@/components/site/Reveal';

/** 08 / Supply process — a ruled register of the steps, on the ink plate. */
export default function Process() {
  return (
    <section className="surface-graphite border-y border-white/10 py-16 text-void-foreground lg:py-24">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-4">
          <p className="section-mark">08 / Supply process</p>
          <h2 className="display-lg mt-6 text-white">
            From specification
            <br />
            to supply.
          </h2>
        </Reveal>

        <ol className="border-t border-white/15 lg:col-span-8">
          {PROCESS_STEPS.map((item, index) => (
            <Reveal
              as="li"
              key={item.step}
              delay={index * 60}
              className="grid gap-3 border-b border-white/15 py-7 sm:grid-cols-[76px_1fr] sm:gap-8"
            >
              <span className="font-mono text-[11px] tracking-[0.18em] text-primary">{item.step}</span>
              <div>
                <h3 className="display-sm text-white">{item.title}</h3>
                <p className="mt-2 max-w-[64ch] text-[14.5px] leading-relaxed text-white/60">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}