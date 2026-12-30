import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { getFeaturedProducts, rangeImage } from '@/lib/catalog';

/**
 * Featured specifications — the formats held on record, each with its own route
 * into the quotation workflow. Renders nothing when the catalogue is empty, so
 * the page never shows a hollow block.
 */
export default function FeaturedSpecs() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let alive = true;
    getFeaturedProducts().then((rows) => {
      if (alive) setProducts((rows || []).slice(0, 4));
    });
    return () => {
      alive = false;
    };
  }, []);

  if (products.length === 0) return null;

  return (
    <div className="mt-14 border-t border-border pt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="fig-caption">Featured specifications</p>
        <Link to="/products" className="link-arrow">
          All specifications ↗
        </Link>
      </div>

      <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
        {products.map((product) => {
          const spec = [product.material, product.minimum_quantity ? `MOQ ${product.minimum_quantity}` : null]
            .filter(Boolean)
            .join(' · ');
          return (
            <li key={product.id || product.slug} className="border-b border-border">
              <div className="group flex items-center gap-5 py-5">
                <Link to={`/product/${product.slug}`} className="flex min-w-0 flex-1 items-center gap-5">
                  <span className="h-[68px] w-[68px] shrink-0 overflow-hidden border border-border bg-secondary">
                    <Image
                      src={product.images?.[0] || rangeImage(product.category_slug)}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      fittingType="fill"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block display-sm transition-colors group-hover:text-primary">{product.name}</span>
                    {spec && (
                      <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        {spec}
                      </span>
                    )}
                  </span>
                </Link>
                <Link
                  to={`/request-quote?product=${encodeURIComponent(product.slug)}&category=${encodeURIComponent(product.category_name || '')}&source=home-featured`}
                  className="shrink-0 border border-border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Enquire
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}