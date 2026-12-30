import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHero from '@/components/site/PageHero';
import ProductCard from '@/components/site/ProductCard';
import { getCategoryBySlug, getProductsForCategory, glyphForCategory } from '@/lib/catalog';
import { useSeo } from '@/lib/settings';

export default function CategoryDetail() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    Promise.all([getCategoryBySlug(slug), getProductsForCategory(slug)])
      .then(([categoryRow, productRows]) => {
        if (!alive) return;
        setCategory(categoryRow);
        setProducts(productRows || []);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [slug]);

  useSeo({
    title: category ? `${category.name} — Supplier & Bulk Enquiry` : 'Packaging Category',
    description: category?.description,
    canonicalPath: `/products/${slug}`,
  });

  if (!loading && !category) {
    return (
      <div className="shell py-40 text-center">
        <h1 className="display-md">This category is not available</h1>
        <p className="mt-3 text-muted-foreground">It may have been unpublished. Browse the full catalogue instead.</p>
        <Link to="/products" className="btn-signal mt-7">
          View all products
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Packaging category"
        title={category?.name || 'Packaging category'}
        subtitle={category?.description}
        image={category?.image}
        trail={[{ label: 'Products', to: '/products' }, { label: category?.name || 'Category' }]}
      >
        {category?.applications?.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-2">
            {category.applications.map((application) => (
              <li key={application} className="border border-white/18 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">
                {application}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to={`/request-quote?category=${encodeURIComponent(category?.name || '')}`} className="btn-signal">
            Request pricing for {category?.name || 'this category'}
          </Link>
          <Link to="/custom-packaging" className="btn-ghost-light">
            Need a custom specification?
          </Link>
        </div>
      </PageHero>

      <section className="shell py-14 lg:py-20">
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {[0, 1, 2].map((key) => (
              <div key={key} className="hatch h-80" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="sheet p-10 text-center">
            <p className="eyebrow text-primary">Awaiting publication</p>
            <h2 className="display-sm mt-4">No published products in this category yet</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              We regularly source bespoke sizes in this category. Send your specification and we will review the available options.
            </p>
            <Link to={`/request-quote?category=${encodeURIComponent(category?.name || '')}`} className="btn-signal mt-6">
              Send a requirement ↗
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id || product.slug} product={product} variant={glyphForCategory(product.category_slug)} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}