import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { DARK_SHOWCASE_IMAGE } from '@/lib/catalog';
import { WHY_CHOOSE } from '@/lib/homeContent';

/**
 * 09 / Working with us — capability blocks beside a product still life. Set on
 * concrete rather than ink: the dark plates are spaced out through the page so
 * the eye gets a change of surface every section or two.
 */
export default function WhyChooseUs() {
  return (
    <section className="surface-concrete border-y border-border py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <p className="section-mark">09 / Working with us</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 className="display-lg lg:col-span-6">
              More than boxes.
              <br />
              A better way to buy packaging.
            </h2>
            <div className="lg:col-span-6">
              <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">
                We help businesses define suitable packaging options, confirm their specifications in writing and keep
                supply dependable as they scale.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link to="/request-quote" className="btn-signal">
                  Request a Quote ↗
                </Link>
                <Link to="/about" className="link-arrow">
                  How we work
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="overflow-hidden border border-border bg-void">
                <Image
                  src={DARK_SHOWCASE_IMAGE}
                  alt="Stacked kraft corrugated cartons and a rigid gift box under low-key studio lighting"
                  className="aspect-[4/5] w-full object-cover lg:aspect-[3/4]"
                  fittingType="fill"
                />
              </div>
              <figcaption className="mt-3 fig-caption">Fig. 09 · Cartons and rigid box, low-key plate</figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={120}>
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {WHY_CHOOSE.map((block, index) => (
                <div key={block.title} className="border-t border-foreground/25 pt-5">
                  <dt className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[0.95rem] font-medium uppercase tracking-[0.06em]">
                      {block.title}
                    </span>
                  </dt>
                  <dd className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{block.body}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-foreground/25 pt-6">
              <p className="max-w-lg font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
                Enquiries accepted nationwide · bulk and repeat supply
              </p>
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