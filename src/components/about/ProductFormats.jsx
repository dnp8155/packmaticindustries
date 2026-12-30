import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '@/components/site/Reveal';
import FormatCard from '@/components/about/FormatCard';
import { getProductsForCategories } from '@/lib/catalog';
import { FORMAT_CATEGORIES } from '@/lib/aboutContent';

const PLACEHOLDERS = ['a', 'b', 'c', 'd', 'e', 'f'];

/**
 * 06 — real catalogue records, one per format family. A family with no
 * published product is left out rather than filled with a placeholder.
 */
export default function ProductFormats() {
  const [formats, setFormats] = useState(null);

  useEffect(() => {
    let alive = true;
    getProductsForCategories(
      FORMAT_CATEGORIES.map((entry) => entry.slug),
      { limit: 60 }
    )
      .then((rows) => {
        if (!alive) return;
        const picked = FORMAT_CATEGORIES.map((entry) => ({
          ...entry,
          product: rows.find((row) => row.category_slug === entry.slug),
        })).filter((entry) => entry.product);
        setFormats(picked);
      })
      .catch(() => alive && setFormats([]));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">06 / Product range</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display-lg lg:col-span-7">Packaging formats for different applications.</h2>
            <p className="text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
              A selection from the catalogue — each format opens its own specification page.
            </p>
          </div>
        </Reveal>

        {formats === null ? (
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PLACEHOLDERS.map((key) => (
              <div key={key} className="hatch aspect-[4/3] border border-border" />
            ))}
          </div>
        ) : formats.length > 0 ? (
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {formats.map((format) => (
              <FormatCard key={format.slug} format={format} />
            ))}
          </div>
        ) : null}

        <div className="mt-14 border-t border-border pt-8">
          <Link to="/products" className="btn-steel">
            Explore all products
          </Link>
        </div>
      </div>
    </section>
  );
}