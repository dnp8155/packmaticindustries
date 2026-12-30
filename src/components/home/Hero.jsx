import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import WhatsAppButton from '@/components/site/WhatsAppButton';
import useParallax from '@/hooks/use-parallax';
import { HERO_CARTON_IMAGE } from '@/lib/catalog';
import { useSiteSettings } from '@/lib/settings';

const FACTS = [
  ['Formats', 'Shipper · Retail · Mailer'],
  ['Materials', 'Kraft · Duplex · Virgin'],
  ['Board', '3 / 5 / 7 ply'],
  ['Supply', 'Bulk & repeat orders'],
];

/**
 * Opening spread: the statement set large in a reading serif with the two
 * commercial actions directly beneath it, carried by an oversized carton
 * installation. The headline and subtext stay editable from the dashboard.
 */
export default function Hero() {
  const settings = useSiteSettings();
  const plateRef = useParallax({ max: 22, scale: 1.1 });
  const headlineLines = String(settings.hero_headline || '')
    .split('.')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section className="border-b border-border bg-background pb-14 pt-28 lg:pb-20 lg:pt-36">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-border pb-4">
          <span className="tech-label">{settings.hero_eyebrow || 'Packaging systems · B2B supply'}</span>
          <span className="tech-label">{settings.tagline}</span>
        </div>

        <h1 className="display-hero mt-12 max-w-[16ch] lg:mt-16">
          {headlineLines.map((line, index) => (
            <span
              key={line}
              className={index === headlineLines.length - 1 && headlineLines.length > 1 ? 'block lg:pl-[0.14em]' : 'block'}
            >
              {line}
              <span className="text-primary">.</span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <p className="max-w-[56ch] text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
            {settings.hero_subtext}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-6 lg:justify-end">
            <Link to="/request-quote" className="btn-signal">
              Request a Quote ↗
            </Link>
            <Link to="/products" className="btn-ghost">
              Explore Products
            </Link>
            <WhatsAppButton settings={settings} variant="light" label="WhatsApp" />
          </div>
        </div>

        <figure className="relative mt-12 overflow-hidden border border-border bg-void lg:mt-16">
          <div ref={plateRef} className="origin-center">
            <Image
              src={HERO_CARTON_IMAGE}
              alt="Oversized kraft corrugated carton standing open with its flaps folded outward, the fluted medium exposed along every cut edge"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]"
              fittingType="fill"
              focalPointX={0.5}
              focalPointY={0.52}
            />
          </div>
          <div aria-hidden="true" className="grain-layer" />

          <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2 sm:left-6 sm:top-6">
            <span className="glass-label">Oversized carton · exposed fluting</span>
            <span className="glass-label hidden sm:inline-block">Folded panels · kraft board</span>
          </div>

          <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-white/15 bg-black/45 px-4 py-3 backdrop-blur-sm sm:px-6">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/75">
              Fig. 01 · Corrugated carton installation, kraft
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/75">Studio plate</span>
          </figcaption>
        </figure>

        <dl className="mt-14 grid gap-x-10 gap-y-6 border-t border-border pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {FACTS.map(([label, value]) => (
            <div key={label} className="lg:border-l lg:border-border lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
              <dt className="tech-label">{label}</dt>
              <dd className="mt-2 text-[13.5px] font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}