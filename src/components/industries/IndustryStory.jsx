import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import IndustryStoryBody from '@/components/industries/IndustryStoryBody';
import useParallax from '@/hooks/use-parallax';

/**
 * One industry, one composition. Four layouts cycle down the page — oversized
 * plate, dark full-bleed, cinematic banner and technical sheet — so ten sectors
 * never read as ten copies of the same row.
 */
export default function IndustryStory({ industry, index, active }) {
  const variant = index % 4;
  const number = String(index + 1).padStart(2, '0');

  const plate = (
    <Image
      src={industry.image}
      alt={`${industry.name} packaging`}
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      fittingType="fill"
    />
  );

  const marker = active ? (
    <span className="mb-6 inline-flex items-center gap-2 border border-primary px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-primary">
      <span aria-hidden="true" className="h-1.5 w-1.5 bg-primary" />
      Selected sector
    </span>
  ) : null;

  if (variant === 0) {
    return (
      <section id={industry.slug} className="scroll-mt-28 border-b border-border py-20 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-5">
            {marker}
            <IndustryStoryBody industry={industry} index={index} />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="group overflow-hidden border border-border bg-void">
              <div className="aspect-[16/10] w-full">{plate}</div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (variant === 1) {
    return (
      <DarkStory industry={industry} index={index} number={number} marker={marker} plate={plate} />
    );
  }

  if (variant === 2) {
    return (
      <section id={industry.slug} className="scroll-mt-28 border-b border-border py-20 lg:py-28">
        <div className="shell">
          <Reveal>
            <figure className="relative h-[40vh] min-h-[260px] w-full overflow-hidden border border-border bg-void lg:h-[56vh]">
              <div className="absolute inset-0">{plate}</div>
              <span aria-hidden="true" className="grain-layer" />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{ background: 'linear-gradient(180deg, rgba(23,24,22,0) 40%, rgba(23,24,22,0.86) 100%)' }}
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 lg:p-9">
                <span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/65">{number} / Sector</span>
                  <span className="display-lg mt-2 block text-white">{industry.name}</span>
                </span>
                <span className="glass-label">{industry.tagline}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              {marker}
              <IndustryStoryBody industry={industry} index={index} />
            </Reveal>
            <Reveal className="lg:col-span-7 lg:pt-2" delay={80}>
              <p className="tech-label">What this brief usually turns on</p>
              <p className="mt-4 max-w-[62ch] text-[1.0625rem] leading-relaxed text-muted-foreground">
                Every sector asks for the same four answers — what is being packed, how it travels, how it is presented and
                at what volume. What changes between industries is the order of importance. Choose the sector above and the
                specification questions reorder themselves to match.
              </p>
              <p className="mt-6 max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
                Nothing on this page is a quoted specification. It is the shape of the conversation our team has with you
                before a board grade, wall build or print method is written down.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={industry.slug} className="scroll-mt-28 surface-concrete border-b border-border py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <div className="sheet">
            <div className="sheet-head">
              <span>Fig. {number} · {industry.name}</span>
              <span>Application plate</span>
            </div>
            <div className="aspect-[16/11] w-full overflow-hidden">{plate}</div>
          </div>
          <p className="fig-caption mt-3">
            Representative photography — the format supplied is confirmed against your specification.
          </p>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={80}>
          {marker}
          <IndustryStoryBody industry={industry} index={index} />
        </Reveal>
      </div>
    </section>
  );
}

/** The dark full-bleed variant, kept separate so its parallax plate is its own. */
function DarkStory({ industry, index, number, marker, plate }) {
  const plateRef = useParallax({ max: 16, scale: 1.09 });

  return (
    <section id={industry.slug} className="scroll-mt-28 surface-obsidian relative overflow-hidden py-20 text-void-foreground lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />
      <div className="shell relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
        <Reveal className="lg:col-span-7">
          <figure className="relative overflow-hidden border border-white/12 bg-black">
            <div ref={plateRef} className="aspect-[16/11] w-full will-change-transform">
              {plate}
            </div>
            <span aria-hidden="true" className="grain-layer" />
            <span className="glass-label absolute bottom-4 left-4">{number} / {industry.name}</span>
          </figure>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={80}>
          {marker}
          <IndustryStoryBody industry={industry} index={index} dark />
        </Reveal>
      </div>
    </section>
  );
}