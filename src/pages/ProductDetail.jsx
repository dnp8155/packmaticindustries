import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Boxes, Layers, Printer, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '@/components/site/PageHero';
import BoardProfile from '@/components/site/BoardProfile';
import ProductGallery from '@/components/site/ProductGallery';
import ProductSpecification from '@/components/catalog/ProductSpecification';
import Dieline from '@/components/site/Dieline';
import ProductCard, { specRows } from '@/components/site/ProductCard';
import WhatsAppButton from '@/components/site/WhatsAppButton';
import { base44 } from '@/api/base44Client';
import { getProductBySlug, getProductsForCategory, glyphForCategory } from '@/lib/catalog';
import { companyName } from '@/lib/brand';
import { useSeo, useSiteSettings } from '@/lib/settings';

export default function ProductDetail() {
  const { slug } = useParams();
  const settings = useSiteSettings();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState('');

  useEffect(() => {
    let alive = true;
    setLoading(true);
    getProductBySlug(slug)
      .then(async (row) => {
        if (!alive) return;
        setProduct(row);
        if (row) {
          base44.analytics.track({
            eventName: 'product_viewed',
            properties: { slug: row.slug, category: row.category_slug || null },
          });
          const rows = await getProductsForCategory(row.category_slug, { limit: 4 });
          if (alive) setRelated(rows.filter((item) => item.slug !== row.slug).slice(0, 3));
        }
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [slug]);

  useSeo({
    title: product ? product.seo_title || `${product.name} — Bulk Enquiry` : 'Product',
    description: product?.seo_description || product?.short_description,
    canonicalPath: `/product/${slug}`,
    jsonLd: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.short_description || product.full_description || undefined,
          sku: product.sku || undefined,
          category: product.category_name || undefined,
          image: product.images?.length ? product.images : undefined,
          brand: { '@type': 'Brand', name: companyName(settings) },
          offers:
            product.price_visibility === 'show_price' && product.price
              ? {
                  '@type': 'Offer',
                  price: String(product.price).replace(/[^\d.]/g, ''),
                  priceCurrency: 'INR',
                  url: `${window.location.origin}/product/${slug}`,
                  availability:
                    product.availability === 'available'
                      ? 'https://schema.org/InStock'
                      : 'https://schema.org/PreOrder',
                }
              : undefined,
        }
      : undefined,
  });

  if (loading) {
    return (
      <div className="shell grid gap-10 pb-20 pt-32 lg:grid-cols-2 lg:pt-40">
        <div className="hatch h-96" />
        <div className="space-y-4">
          <div className="hatch h-6 w-1/3" />
          <div className="hatch h-12 w-2/3" />
          <div className="hatch h-24" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="shell py-40 text-center">
        <h1 className="display-md">This product is not available</h1>
        <p className="mt-3 text-muted-foreground">It may be unpublished. Browse the catalogue for available packaging.</p>
        <Link to="/products" className="btn-signal mt-7">
          View all products
        </Link>
      </div>
    );
  }

  const specs = specRows(product);
  const dimensions = [product.dimensions?.[0], product.dimensions?.[1]].filter(Boolean).join(' · ');
  const whatsappMessage = `Hello ${companyName(settings)}, I would like to enquire about ${product.name}.${
    quantity ? `\nRequired quantity: ${quantity}` : ''
  }${dimensions ? `\nDimensions: ${dimensions}` : ''}\nPlease share the available specifications and quotation.`;

  const quoteParams = new URLSearchParams({
    product: product.slug,
    category: product.category_name || '',
    ...(quantity ? { quantity } : {}),
  });

  const sampleParams = new URLSearchParams({
    product: product.slug,
    category: product.category_name || '',
    box_type: product.name,
    intent: 'sample',
    source: 'product-sample',
    requirements: `Sample request for ${product.name}${dimensions ? ` (${dimensions})` : ''} before committing to a bulk order.`,
    ...(quantity ? { quantity } : {}),
  });

  return (
    <>
      <section className="surface-obsidian relative overflow-hidden pb-14 pt-28 text-void-foreground lg:pb-20 lg:pt-40">
        <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-70" />
        <div className="shell relative">
          <Breadcrumbs
            light
            trail={[
              { label: 'Products', to: '/products' },
              { label: product.category_name, to: `/products/${product.category_slug}` },
              { label: product.name },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ProductGallery product={product} />
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="tech-label-light">{product.category_name}</span>
                {product.sku && <span className="border border-white/20 px-2.5 py-1 font-mono text-[10.5px] text-white/75">{product.sku}</span>}
                {product.is_demo && <span className="border border-white/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">Sample record</span>}
              </div>

              <h1 className="display-md mt-5 max-w-[22ch] text-white">{product.name}</h1>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-white/65">
                {product.full_description || product.short_description}
              </p>

              <div className="mt-8 border border-white/12 p-5">
                <p className="tech-label-light">Pricing</p>
                <p className="mt-2 text-sm text-white/60">
                  {product.price_visibility === 'show_price' && product.price
                    ? product.price
                    : 'Pricing is quoted per requirement — size, material, printing and quantity all affect the rate.'}
                </p>
                <label className="mt-4 block">
                  <span className="tech-label-light">Your approximate quantity</span>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    placeholder="e.g. 5000"
                    className="mt-2 h-12 w-full border border-white/18 bg-white/[0.04] px-4 text-sm text-white outline-none focus:border-primary"
                  />
                </label>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    to={`/request-quote?${quoteParams.toString()}`}
                    className="btn-signal"
                  >
                    Request Pricing ↗
                  </Link>
                  <WhatsAppButton settings={settings} message={whatsappMessage} label="Enquire on WhatsApp" />
                  <Link to={`/request-quote?${sampleParams.toString()}`} className="btn-ghost-light">
                    Request a sample
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ...(product.minimum_quantity
                    ? [{ icon: Layers, label: 'Minimum order', value: product.minimum_quantity }]
                    : []),
                  { icon: Boxes, label: 'Availability', value: product.availability === 'available' ? 'Available' : product.availability === 'made_to_order' ? 'Made to order' : 'Requirement review' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3 border border-white/12 p-4">
                    <item.icon className="mt-0.5 h-4 w-4 text-primary" />
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">{item.label}</span>
                      <span className="text-sm font-medium text-white/90">{item.value}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-14 lg:py-20">
        <p className="section-mark">02 / Technical Drawing</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="display-md lg:col-span-6">The format, drawn out.</h2>
          <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
            A regular slotted container dieline with the recorded board profile for this format. Final material, GSM,
            ply and print are confirmed with your quotation.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="surface-obsidian relative overflow-hidden border border-white/12">
              <div aria-hidden="true" className="absolute inset-0 graph-field opacity-60" />
              <div className="relative p-3 sm:p-5">
                <Dieline
                  dimensions={product.dimensions}
                  material={product.material}
                  ply={product.ply}
                  reference={product.sku || product.slug}
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <BoardProfile product={product} />
            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              Specifications describe the format. They are confirmed in writing before an order is placed.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <ProductSpecification product={product} />
        </div>
      </section>

      <section className="surface-obsidian border-y border-white/10 py-14 text-void-foreground lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="section-mark">03 / Customisation</p>
            <h2 className="display-md mt-6 text-white">Built around what you pack.</h2>
            <ul className="mt-9 grid gap-px border border-white/12 bg-white/12 sm:grid-cols-3">
              {[
                { icon: Printer, title: 'Print & finish', note: 'Print, colour and finishing adjusted to your brand.' },
                { icon: Layers, title: 'Size & structure', note: 'Sizes built around your product footprint.' },
                { icon: Boxes, title: 'Repeat supply', note: 'Bulk volumes planned for repeat orders.' },
              ].map((item) => (
                <li key={item.title} className="surface-obsidian p-6">
                  <item.icon className="h-4 w-4 text-primary" />
                  <p className="mt-5 font-display text-[1.05rem] font-medium text-white">{item.title}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/65">{item.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <div className="border border-white/12 p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/60">Next step</p>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Send the requirement and our team reviews the specification before responding with the available options
                and pricing.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to={`/request-quote?${quoteParams.toString()}`} className="btn-signal">
                  Request pricing ↗
                </Link>
                <Link to="/custom-packaging" className="btn-ghost-light">
                  Custom specification
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="surface-concrete border-t border-border py-14 lg:py-20">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="section-mark">04 / Related formats</p>
                <h2 className="display-md mt-4">More from {product.category_name}.</h2>
              </div>
              <Link to={`/products/${product.category_slug}`} className="link-arrow">
                All {product.category_name}
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id || item.slug} product={item} variant={glyphForCategory(item.category_slug)} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}