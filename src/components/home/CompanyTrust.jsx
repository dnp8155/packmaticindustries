import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { SOURCING_IMAGE } from '@/lib/catalog';
import { COMPANY_FACETS } from '@/lib/homeContent';
import { useSiteSettings } from '@/lib/settings';
import { companyName } from '@/lib/brand';

/** 10 / The company — sourcing role and capability facets. */
export default function CompanyTrust() {
  const settings = useSiteSettings();

  return (
    <section className="border-b border-border bg-background py-16 lg:py-24">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="section-mark">10 / About {companyName(settings)}</p>
          <h2 className="display-lg mt-6">Packaging sourced to your specification.</h2>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-muted-foreground">
            {companyName(settings)} sources and supplies packaging to specification. Send the requirement: dimensions,
            board grade, print and quantity. We come back with a format, a specification and a price you can act on.
          </p>

          <dl className="mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {COMPANY_FACETS.map((facet) => (
              <div key={facet.title} className="border-t border-border pt-5">
                <dt className="font-display text-[0.85rem] font-medium uppercase tracking-[0.08em]">{facet.title}</dt>
                <dd className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{facet.body}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-10 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
            Enquiries accepted nationwide. Supply is arranged for the delivery location you specify.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={120}>
          <figure className="overflow-hidden border border-border shadow-panel">
            <Image
              src={SOURCING_IMAGE}
              alt="Corrugated board samples, kraft swatches, a steel ruler and calipers on a sourcing bench"
              className="aspect-[4/5] w-full object-cover"
              fittingType="fill"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}