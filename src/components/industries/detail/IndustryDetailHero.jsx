import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { Breadcrumbs } from '@/components/site/PageHero';
import { editorialFor } from '@/lib/industries';

/** Sector opener — the plate a single industry is read from. */
export default function IndustryDetailHero({ industry }) {
  const editorial = editorialFor(industry.slug);

  return (
    <section className="surface-obsidian relative overflow-hidden pb-14 pt-28 text-void-foreground lg:pb-20 lg:pt-40">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-70" />
      <div className="shell relative">
        <Breadcrumbs trail={[{ label: 'Industries', to: '/industries' }, { label: industry.name }]} light />

        <div className="mt-8 grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-primary">{industry.tagline || 'Sector packaging'}</p>
            <h1 className="display-lg mt-6 max-w-[18ch] text-white">
              {editorial.headline || industry.name}
            </h1>
            {industry.description && (
              <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-white/65">
                {industry.description}
              </p>
            )}
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link to={`/request-quote?source=industry-${industry.slug}`} className="btn-signal">
                Request a quote
              </Link>
              <Link to="/products" className="btn-ghost-light">
                Explore products
              </Link>
            </div>
          </div>

          {industry.image && (
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-white/12">
                <Image
                  src={industry.image}
                  alt={`${industry.name} packaging`}
                  className="aspect-[4/3] w-full object-cover"
                  fittingType="fill"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}