import { ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import useParallax from '@/hooks/use-parallax';

const STUDIO_HERO_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/07ed889dd_generated_image.png';

/** The four decisions a packaging brief turns on, laid over the composition. */
const ANNOTATIONS = [
  { label: 'Length / Width / Height', x: 3, y: 12 },
  { label: 'Material / Construction', x: 55, y: 6 },
  { label: 'Printing / Finishing', x: 2, y: 60 },
  { label: 'Order quantity', x: 57, y: 78 },
];

/**
 * 01 — the custom packaging studio opener. An open carton with its flaps and a
 * fitted insert, annotated with the specification the page goes on to collect.
 */
export default function StudioHero({ onStart, onExplore }) {
  const plateRef = useParallax({ max: 18, scale: 1.08 });

  return (
    <section className="surface-obsidian relative overflow-hidden text-void-foreground">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(120% 90% at 76% 0%, rgba(255,255,255,0.1), transparent 58%)' }}
      />

      <div className="shell relative pb-20 pt-28 lg:pb-28 lg:pt-36">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-primary">Custom packaging studio</p>
            <h1 className="display-hero mt-7 max-w-[14ch] text-white">
              Your product is unique. Your packaging should be too.
            </h1>
            <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-white/65">
              From box construction and dimensions to material, printing and finishing, define your packaging requirements
              and request a tailored quotation.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button type="button" onClick={onStart} className="btn-signal">
                Start your packaging brief
              </button>
              <button type="button" onClick={onExplore} className="btn-ghost-light inline-flex items-center gap-2.5">
                Explore box styles
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-9 max-w-lg border-t border-white/12 pt-6 text-[12.5px] leading-relaxed text-white/60">
              No account needed, and no finished specification required. Answer what you know — our team confirms the rest
              with you before anything is quoted.
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative">
              <div className="relative overflow-hidden border border-white/12 bg-black">
                <div ref={plateRef} className="will-change-transform">
                  <Image
                    src={STUDIO_HERO_IMAGE}
                    alt="An open corrugated carton with its flaps folded out and a fitted die-cut insert inside"
                    className="aspect-[4/3] w-full object-cover"
                    fittingType="fill"
                  />
                </div>
                <span aria-hidden="true" className="grain-layer" />
              </div>

              {ANNOTATIONS.map((annotation) => (
                <span
                  key={annotation.label}
                  className="glass-label absolute hidden items-center gap-2 whitespace-nowrap sm:inline-flex"
                  style={{ left: `${annotation.x}%`, top: `${annotation.y}%` }}
                >
                  <span aria-hidden="true" className="h-1 w-1 shrink-0 bg-primary" />
                  {annotation.label}
                </span>
              ))}

              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                Open carton · folded flaps · fitted insert — representative of the studio configuration
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}