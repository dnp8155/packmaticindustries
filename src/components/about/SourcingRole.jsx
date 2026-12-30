import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { ABOUT_ROLE_IMAGE, ROLE_POINTS } from '@/lib/aboutContent';
import { companyName } from '@/lib/brand';
import { useSiteSettings } from '@/lib/settings';

/** 02 — what the sourcing role actually consists of, point by point. */
export default function SourcingRole() {
  const name = companyName(useSiteSettings());

  return (
    <section className="border-b border-border py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <p className="section-mark">02 / Our role</p>
          <h2 className="display-lg mt-6 max-w-[20ch]">The right packaging starts with the right specification.</h2>

          <div className="mt-7 max-w-[68ch] space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
            <p>
              Businesses rarely need &ldquo;a box&rdquo; — they need a pack that fits a product, survives a journey, meets
              a print standard and arrives in the right volume. Getting there means coordinating across formats, board
              grades and supply options.
            </p>
            <p>
              That coordination is the work {name} does. We review the requirement, turn it into a workable packaging
              specification, identify what is genuinely available to meet it, and keep one point of contact through
              quotation and supply.
            </p>
          </div>

          <dl className="mt-12 border-t border-border">
            {ROLE_POINTS.map((point) => (
              <div key={point.number} className="grid gap-x-6 gap-y-1.5 border-b border-border py-5 sm:grid-cols-[3rem_1fr]">
                <dt className="font-mono text-[10.5px] tracking-[0.16em] text-primary">{point.number}</dt>
                <dd>
                  <span className="block text-[15px] font-medium">{point.title}</span>
                  <span className="mt-1.5 block max-w-[62ch] text-[13.5px] leading-relaxed text-muted-foreground">
                    {point.body}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={60}>
          <figure>
            <div className="overflow-hidden border border-border">
              <Image
                src={ABOUT_ROLE_IMAGE}
                alt="Board samples and carton offcuts arranged by thickness on a specification bench"
                className="aspect-[4/5] w-full object-cover"
                fittingType="fill"
              />
            </div>
            <figcaption className="fig-caption mt-3">
              Board samples and carton offcuts during specification review
            </figcaption>
          </figure>

          <div className="sheet mt-7">
            <div className="sheet-head">
              <span>What we do</span>
              <span>Packaging partner</span>
            </div>
            <p className="p-5 text-[13.5px] leading-relaxed text-muted-foreground">
              {name} works from your requirement outward. Each format is matched to the board, print and finish that
              actually fit it, and we stay accountable for the specification we agree in writing.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}