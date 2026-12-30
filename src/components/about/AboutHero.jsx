import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { Breadcrumbs } from '@/components/site/PageHero';
import { ABOUT_HERO_IMAGE, HERO_FACTS } from '@/lib/aboutContent';
import { companyName } from '@/lib/brand';
import { useSiteSettings } from '@/lib/settings';
import { cn } from '@/lib/utils';

const MARKS = [
  'left-0 top-0 border-l border-t',
  'right-0 top-0 border-r border-t',
  'left-0 bottom-0 border-l border-b',
  'right-0 bottom-0 border-r border-b',
];

/** 01 — the opening statement: sourcing partner, stated plainly. */
export default function AboutHero() {
  const settings = useSiteSettings();
  const name = companyName(settings);

  return (
    <section className="surface-obsidian relative overflow-hidden pb-16 pt-28 text-void-foreground lg:pb-20 lg:pt-36">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(120% 90% at 12% 0%, rgba(255,255,255,0.075), transparent 58%)' }}
      />

      <div className="shell relative">
        <Breadcrumbs trail={[{ label: 'About Us' }]} light />

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-primary">01 / About {name}</p>
            <h1 className="display-xl mt-6 text-white">Packaging built around your specification.</h1>
            <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-white/65">
              Packaging supplied to your specifications. From corrugated cartons and printed packaging to mailers and rigid
              boxes, {name} helps businesses define, quote and receive the packaging their products require.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link to="/request-quote?source=about-hero" className="btn-signal">
                Discuss your requirement
              </Link>
              <Link to="/products" className="btn-ghost-light">
                Explore packaging
              </Link>
            </div>
          </div>

          <figure className="relative lg:col-span-6">
            <div className="relative overflow-hidden border border-white/12">
              <Image
                src={ABOUT_HERO_IMAGE}
                alt="Packaging materials, finished cartons and structural samples on a workbench"
                className="aspect-[4/3] w-full object-cover"
                fittingType="fill"
              />
              <span aria-hidden="true" className="grain-layer" />
              <span className="glass-label absolute left-4 top-4">Fig. 01 — Formats &amp; structural samples</span>
              <span className="absolute bottom-0 left-0 right-0 border-t border-white/15 bg-black/45 px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
                Dimensions · material · print · quantity
              </span>
            </div>
            {MARKS.map((position) => (
              <span
                key={position}
                aria-hidden="true"
                className={cn('pointer-events-none absolute h-5 w-5 border-primary/70', position)}
              />
            ))}
          </figure>
        </div>

        <dl className="mt-14 grid gap-x-10 gap-y-6 border-t border-white/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label}>
              <dt className="tech-label-light">{fact.label}</dt>
              <dd className="mt-2 text-[13.5px] leading-relaxed text-white/70">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}