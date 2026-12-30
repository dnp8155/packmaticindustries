import { Link } from 'react-router-dom';
import ProductCard from '@/components/site/ProductCard';

/** Published catalogue formats that serve this sector. */
export default function IndustryRelatedProducts({ products = [] }) {
  if (products.length === 0) return null;

  return (
    <section className="border-b border-border bg-background py-16 lg:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-mark">03 / Catalogue</p>
            <h2 className="display-md mt-6">Formats from the catalogue.</h2>
          </div>
          <Link to="/products" className="link-arrow">
            All products
          </Link>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <p className="mt-10 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
          Published specifications only · pricing confirmed on enquiry
        </p>
      </div>
    </section>
  );
}