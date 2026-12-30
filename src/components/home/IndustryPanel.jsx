import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';

/**
 * One industry application. Plate on one side, the requirement and the ranges
 * that answer it on the other; the sides alternate down the section so six
 * industries never read as six copies of the same block.
 */
export default function IndustryPanel({ industry, index, related = [], flip = false }) {
  const first = related[0];

  return (
    <article className="grid items-center gap-8 border-b border-foreground/20 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
      <figure className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
        <Link
          to={`/industries#${industry.slug}`}
          className="group block overflow-hidden border border-foreground/20 bg-void"
        >
          <Image
            src={industry.image}
            alt={`${industry.name} packaging`}
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            fittingType="fill"
          />
        </Link>
      </figure>

      <div className={`lg:col-span-6 ${flip ? 'lg:order-1' : ''}`}>
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[11px] tracking-[0.2em] text-primary">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="display-md">{industry.name}</h3>
        </div>

        {industry.tagline && (
          <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
            {industry.tagline}
          </p>
        )}

        {industry.description && (
          <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-foreground/75">{industry.description}</p>
        )}

        {related.length > 0 && (
          <div className="mt-7">
            <p className="fig-caption">Ranges for this application</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {related.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/products/${category.slug}`}
                    className="chip transition-colors hover:border-primary hover:text-primary"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link
            to={`/request-quote?category=${encodeURIComponent(first?.name || '')}&requirements=${encodeURIComponent(
              `Industry: ${industry.name}`
            )}&source=home-industry`}
            className="btn-signal"
          >
            Request a Quote ↗
          </Link>
          <Link to={`/industries#${industry.slug}`} className="link-arrow">
            Industry detail
          </Link>
        </div>
      </div>
    </article>
  );
}