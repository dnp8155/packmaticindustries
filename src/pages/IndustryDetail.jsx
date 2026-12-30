import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCategories, getIndustries, getProductsForCategories } from '@/lib/catalog';
import { recommendedSlugs } from '@/lib/industries';
import { useSeo } from '@/lib/settings';
import IndustryDetailHero from '@/components/industries/detail/IndustryDetailHero';
import IndustryRequirementSheet from '@/components/industries/detail/IndustryRequirementSheet';
import IndustryFormatOptions from '@/components/industries/detail/IndustryFormatOptions';
import IndustryRelatedProducts from '@/components/industries/detail/IndustryRelatedProducts';
import IndustryDetailCta from '@/components/industries/detail/IndustryDetailCta';

/**
 * A single sector, read as its own page: the brief it has to settle, the
 * categories it draws from, the published formats that serve it, and one route
 * into the enquiry flow.
 */
export default function IndustryDetail() {
  const { slug } = useParams();
  const [industry, setIndustry] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useSeo({
    title: industry ? `${industry.name} Packaging — Packmatics` : 'Industry not found — Packmatics',
    description:
      industry?.description ||
      'Packaging requirements reviewed sector by sector, with specifications confirmed before quotation.',
    canonicalPath: `/industries/${slug || ''}`,
  });

  useEffect(() => {
    let alive = true;
    setLoading(true);

    Promise.all([getIndustries(), getCategories()])
      .then(async ([industryRows, categoryRows]) => {
        const found = (industryRows || []).find((row) => row.slug === slug) || null;
        if (!alive) return;
        setIndustry(found);
        if (!found) return;

        const slugs = recommendedSlugs(found, categoryRows || []);
        setCategories((categoryRows || []).filter((category) => slugs.includes(category.slug)));
        const rows = await getProductsForCategories(slugs, { limit: 8 });
        if (alive) setProducts(rows || []);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [slug]);

  // Only after loading has finished, so a real page never flashes a 404 to crawlers.
  useEffect(() => {
    if (loading || industry) return undefined;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, [loading, industry]);

  if (loading) {
    return (
      <div className="shell grid gap-6 py-32" aria-busy="true">
        <div className="hatch h-64" />
        <div className="hatch h-40" />
      </div>
    );
  }

  if (!industry) {
    return (
      <section className="shell py-32 text-center">
        <p className="eyebrow text-primary">Not found</p>
        <h1 className="display-md mt-5">That industry page doesn&rsquo;t exist.</h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          The sector may have been renamed or removed. Browse the full industry directory instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/industries" className="btn-signal">
            All industries
          </Link>
          <Link to="/products" className="btn-ghost">
            Explore products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <IndustryDetailHero industry={industry} />
      <IndustryRequirementSheet industry={industry} />
      <IndustryFormatOptions industry={industry} categories={categories} />
      <IndustryRelatedProducts products={products} />
      <IndustryDetailCta industry={industry} />
    </>
  );
}