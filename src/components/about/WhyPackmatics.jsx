import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { ABOUT_DARK_IMAGE, BENEFITS } from '@/lib/aboutContent';

/** 05 — charcoal plate carrying a contrasting ivory content panel. */
export default function WhyPackmatics() {
  return (
    <section className="surface-obsidian relative overflow-hidden border-b border-white/10 text-void-foreground">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />

      <div className="shell relative py-16 lg:py-24">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <figure className="flex h-full flex-col">
              <div className="relative flex-1 overflow-hidden border border-white/12">
                <Image
                  src={ABOUT_DARK_IMAGE}
                  alt="Finished cartons and a rigid box arranged on a dark surface"
                  className="h-full min-h-[320px] w-full object-cover"
                  fittingType="fill"
                />
                <span aria-hidden="true" className="grain-layer" />
              </div>
              <figcaption className="fig-caption mt-3 text-white/60">
                Cartons and rigid formats reviewed against a requirement
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={60}>
            <div className="bg-background p-8 text-foreground lg:p-12">
              <p className="section-mark">05 / Why businesses work with us</p>
              <h2 className="display-md mt-6 max-w-[24ch]">One point of contact. A clearer packaging process.</h2>

              <dl className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {BENEFITS.map((benefit) => (
                  <div key={benefit.number} className="border-t border-border pt-4">
                    <dt className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-primary">{benefit.number}</span>
                      <span className="text-[14.5px] font-medium">{benefit.title}</span>
                    </dt>
                    <dd className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{benefit.body}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-border pt-8">
                <Link to="/request-quote?source=about-why" className="btn-signal">
                  Discuss your requirement
                </Link>
                <Link to="/contact" className="link-arrow">
                  Contact the team
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}