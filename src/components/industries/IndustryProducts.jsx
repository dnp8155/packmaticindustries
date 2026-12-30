import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import ProductCard from '@/components/site/ProductCard';
import Reveal from '@/components/site/Reveal';
import { getProductsForCategories } from '@/lib/catalog';
import { recommendedSlugs, resolveRecommended } from '@/lib/industries';

/**
 * From industry need to packaging solution: the real published formats that
 * answer the selected sector, read from the catalogue. When a sector has no
 * configured format, the section asks for the requirement instead of inventing
 * an entry.
 */
export default function IndustryProducts({ active, categories = [] }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const recommended = resolveRecommended(active, categories);
  const slugs = recommendedSlugs(active, categories).join(',');

  useEffect(() => {
    if (!active) return;
    let alive = true;
    setLoading(true);
    getProductsForCategories(slugs.split(',').filter(Boolean), { limit: 6 })
      .then((rows) => alive && setProducts(rows || []))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [active?.slug, slugs]);

  return (
    <section id="industry-products" className="scroll-mt-28 border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">05 / Product connection</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">
              From industry need
              <br />
              to packaging solution.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              {active
                ? `Published formats that answer a ${active.name.toLowerCase()} brief. Every entry is a real catalogue record with its own recorded specification.`
                : 'Published formats from the catalogue, matched to the sector you select.'}
            </p>
          </div>
        </Reveal>

        {active && recommended.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-2">
            {recommended.map((category) => (
              <li key={category.slug}>
                <Link to={`/products/${category.slug}`} className="chip transition-colors hover:border-primary hover:text-primary">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {loading ? (
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {[0, 1, 2].map((key) => (
              <div key={key} className="hatch aspect-[4/3]" />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id || product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="sheet mt-12 p-8 lg:p-10">
            <p className="eyebrow text-primary">No configured format yet</p>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              {active
                ? `No published catalogue entry is currently mapped to ${active.name}. Rather than show a placeholder, we would rather hear the requirement — tell us what you are packing and our team will come back with the formats that fit.`
                : 'Select a sector above to see the formats that answer it.'}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                to={`/request-quote?intended_use=${encodeURIComponent(active?.name || '')}&requirements=${encodeURIComponent(
                  `Industry: ${active?.name || ''}`
                )}&source=industries-no-match`}
                className="btn-signal"
              >
                Send {active?.name || 'your'} requirement
              </Link>
              <Link to="/products" className="link-arrow">
                Browse the full catalogue
              </Link>
            </div>
          </div>
        )}

        {products.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link
              to={`/request-quote?intended_use=${encodeURIComponent(active?.name || '')}&requirements=${encodeURIComponent(
                `Industry: ${active?.name || ''}`
              )}&source=industries-products`}
              className="btn-signal"
            >
              Request pricing for {active?.name}
            </Link>
            <a
              href="/request-quote?intent=advice&source=industries-products"
              className="link-arrow inline-flex items-center gap-2"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Need advice on the right format
            </a>
          </div>
        )}
      </div>
    </section>
  );
}