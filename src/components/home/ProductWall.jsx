import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CategoryRow from '@/components/home/CategoryRow';
import FeaturedSpecs from '@/components/home/FeaturedSpecs';
import Reveal from '@/components/site/Reveal';
import { getCategories, getPublishedProductCount } from '@/lib/catalog';

/**
 * 02 / The range — the catalogue index. Every published category is a full row
 * with its own plate, description and applications, linking through to that
 * category's listing; the featured specifications beneath carry straight into
 * the quotation workflow. The specification register itself lives in 03, so the
 * two sections never repeat each other.
 */
export default function ProductWall() {
  const [categories, setCategories] = useState([]);
  const [count, setCount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    getCategories()
      .then((rows) => alive && setCategories(rows || []))
      .finally(() => alive && setLoading(false));
    getPublishedProductCount().then((value) => alive && setCount(value));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section id="product-range" className="border-b border-border bg-background py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <p className="section-mark">02 / The range</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 className="display-lg lg:col-span-7">Packaging without the guesswork.</h2>
            <div className="lg:col-span-5">
              <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">
                Every range below is live in the catalogue. Open one to see the formats, materials and options held for
                it.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link to="/request-quote" className="btn-signal">
                  Request a Quote ↗
                </Link>
                <Link to="/products" className="link-arrow">
                  Full catalogue
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {loading ? (
          <ul className="mt-12 border-t border-border" aria-busy="true">
            {[0, 1, 2, 3].map((row) => (
              <li key={row} className="flex items-center gap-7 border-b border-border py-6">
                <span className="hatch hidden h-[120px] w-[12rem] shrink-0 sm:block" />
                <span className="flex-1 space-y-3">
                  <span className="hatch block h-5 w-2/3" />
                  <span className="hatch block h-3 w-full max-w-lg" />
                </span>
              </li>
            ))}
          </ul>
        ) : categories.length === 0 ? (
          <div className="mt-12 border-y border-border py-12">
            <h3 className="display-md">Catalogue in preparation</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Published ranges appear here. In the meantime, send us the requirement and we will identify a suitable
              option.
            </p>
            <Link to="/request-quote" className="btn-signal mt-7">
              Specify your requirement ↗
            </Link>
          </div>
        ) : (
          <>
            <Reveal className="mt-12">
              <ul className="border-t border-border">
                {categories.map((category, index) => (
                  <CategoryRow key={category.slug} category={category} index={index} />
                ))}
              </ul>
            </Reveal>

            <FeaturedSpecs />

            <p className="fig-caption mt-8">
              {count
                ? `${count} published specification${count === 1 ? '' : 's'} on record`
                : 'Catalogue register'}
            </p>
          </>
        )}
      </div>
    </section>
  );
}