import { ArrowRight, MessageCircle } from 'lucide-react';
import { Image } from '@/components/ui/image';
import IndustryStrip from '@/components/industries/IndustryStrip';
import useParallax from '@/hooks/use-parallax';

/** Technical annotations laid over the hero composition. */
const ANNOTATIONS = [
  { label: 'Material selection', x: 4, y: 14 },
  { label: 'Box construction', x: 55, y: 6 },
  { label: 'Application requirements', x: 1, y: 58 },
  { label: 'Custom specifications', x: 52, y: 76 },
];

const HERO_COMPOSITION_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/00d97d749_generated_image.png';

/**
 * The industries command centre: the statement on the left, the packaging
 * composition annotated on the right, and the sector strip along the bottom.
 */
export default function IndustriesHero({ industries, activeSlug, onSelect }) {
  const plateRef = useParallax({ max: 18, scale: 1.08 });

  return (
    <section className="surface-obsidian relative overflow-hidden text-void-foreground">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(120% 90% at 78% 0%, rgba(255,255,255,0.1), transparent 58%)' }}
      />

      <div className="shell relative pb-14 pt-28 lg:pb-20 lg:pt-36">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-primary">Industries / Packaging intelligence</p>
            <h1 className="display-hero mt-7 max-w-[15ch] text-white">
              Packaging for the way your industry works.
            </h1>
            <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-white/65">
              Different products. Different environments. Different packaging requirements. Explore packaging formats and
              customisation options suited to your business application.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button
                type="button"
                onClick={() => onSelect?.(activeSlug, { scroll: true })}
                className="btn-signal"
              >
                Explore industries
              </button>
              <a
                href="/request-quote?source=industries-hero"
                className="btn-ghost-light inline-flex items-center gap-2.5"
              >
                <MessageCircle className="h-4 w-4" />
                Discuss your requirement
              </a>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-2 gap-x-8 gap-y-5 border-t border-white/12 pt-7 sm:grid-cols-4">
              {['Formats', 'Board grades', 'Print methods', 'Finishes'].map((label) => (
                <div key={label}>
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/45">{label}</dt>
                  <dd className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/85">Confirmed</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative">
              <div className="relative overflow-hidden border border-white/12 bg-black">
                <div ref={plateRef} className="will-change-transform">
                  <Image
                    src={HERO_COMPOSITION_IMAGE}
                    alt="A layered composition of food, e-commerce, agricultural, retail and industrial packaging formats"
                    className="aspect-[4/3] w-full object-cover"
                    fittingType="fill"
                  />
                </div>
                <span aria-hidden="true" className="grain-layer" />
              </div>

              {ANNOTATIONS.map((annotation, index) => (
                <span
                  key={annotation.label}
                  className="glass-label absolute hidden items-center gap-2 whitespace-nowrap sm:inline-flex"
                  style={{ left: `${annotation.x}%`, top: `${annotation.y}%` }}
                >
                  <span aria-hidden="true" className="h-1 w-1 shrink-0 bg-primary" />
                  {annotation.label}
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 h-px w-10 origin-left bg-white/35"
                    style={{ left: '100%', transform: index % 2 === 0 ? 'none' : 'scaleX(-1)' }}
                  />
                </span>
              ))}

              <figcaption className="mt-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                <ArrowRight className="h-3.5 w-3.5" />
                Representative formats — specifications confirmed per enquiry
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <IndustryStrip industries={industries} activeSlug={activeSlug} onSelect={onSelect} />
    </section>
  );
}