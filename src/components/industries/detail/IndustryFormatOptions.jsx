import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/** The categories this sector draws from, and the changes worked through with the buyer. */
export default function IndustryFormatOptions({ industry, categories }) {
  const options = (industry.customization || []).filter(Boolean);

  return (
    <section className="border-b border-border bg-card py-16 lg:py-24">
      <div className="shell">
        <p className="section-mark">02 / Formats</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display-lg lg:col-span-6">Categories and options that fit.</h2>
          <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
            The catalogue categories this sector usually draws from, and the specification points that are worked through
            with you before supply.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="tech-label">Relevant product categories</p>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/products/${category.slug}`}
                    className="group flex items-start justify-between gap-6 py-4"
                  >
                    <span className="min-w-0">
                      <span className="block font-display text-lg text-foreground transition-colors group-hover:text-primary">
                        {category.name}
                      </span>
                      {category.description && (
                        <span className="mt-1 block text-[13.5px] leading-relaxed text-muted-foreground">
                          {category.description}
                        </span>
                      )}
                    </span>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
              {categories.length === 0 && (
                <li className="py-4 text-[13.5px] text-muted-foreground">
                  Categories are matched to your requirement on enquiry.
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <p className="tech-label">Suitable packaging options</p>
            <ul className="mt-4 space-y-3">
              {options.map((item) => (
                <li key={item} className="flex gap-3 text-[14px] leading-relaxed text-foreground/80">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-primary" />
                  {item}
                </li>
              ))}
              {options.length === 0 && (
                <li className="text-[14px] text-muted-foreground">
                  Options are set out per requirement once the brief is confirmed.
                </li>
              )}
            </ul>
            <Link to="/custom-packaging" className="link-arrow mt-7">
              Custom packaging
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}