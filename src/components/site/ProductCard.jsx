import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import BoxGlyph from '@/components/site/BoxGlyph';
import { rangeImage } from '@/lib/catalog';
import { cn } from '@/lib/utils';

const SPEC_ROWS = [
  { label: 'Material', key: 'material' },
  { label: 'Construction', key: 'ply' },
  { label: 'Board', key: 'gsm' },
  { label: 'Flute', key: 'flute_type' },
];

/**
 * Verified specification rows for a product. A field that is empty, or that
 * records "not applicable" for the construction, is left out entirely rather
 * than padded with a placeholder.
 */
export function specRows(product) {
  return SPEC_ROWS.filter((row) => {
    const value = product[row.key];
    return value && !/^not applicable/i.test(String(value));
  });
}

/**
 * Catalogue entry: the photograph carries the card, the name and description
 * read straight, and only the recorded technical attributes are listed.
 * Request Pricing is the one accented action; everything else stays quiet.
 */
export default function ProductCard({ product, variant = 'corrugated', onAddToQuote, inQuote = false }) {
  const image = product.images?.[0] || rangeImage(product.category_slug);
  const specs = specRows(product);
  const sizes = (product.dimensions || []).filter(Boolean).slice(0, 2).join(' · ');

  return (
    <article className="group flex flex-col">
      <Link
        to={`/product/${product.slug}`}
        aria-label={`View ${product.name}`}
        className="relative block overflow-hidden border border-border bg-void"
      >
        {image ? (
          <Image
            src={image}
            alt={product.name}
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            fittingType="fill"
          />
        ) : (
          <div className="grid aspect-[4/3] place-items-center bg-void p-6">
            <BoxGlyph variant={variant} className="h-full max-h-[180px] w-auto" label={`${product.name} illustration`} />
          </div>
        )}
        <span aria-hidden="true" className="grain-layer" />
        <span className="absolute left-0 top-0 border-b border-r border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm">
          {product.category_name}
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 grid h-9 w-9 place-items-center border-l border-t border-white/20 bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-display text-[1.15rem] font-medium leading-tight">
          <Link to={`/product/${product.slug}`} className="transition-colors hover:text-primary">
            {product.name}
          </Link>
        </h3>

        {product.short_description && (
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{product.short_description}</p>
        )}

        {(specs.length > 0 || sizes) && (
          <dl className="mt-4 divide-y divide-border border-y border-border">
            {specs.map((row) => (
              <div key={row.key} className="flex items-baseline justify-between gap-5 py-2">
                <dt className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {row.label}
                </dt>
                <dd className="text-right text-[12.5px] leading-snug">{product[row.key]}</dd>
              </div>
            ))}
            {sizes && (
              <div className="flex items-baseline justify-between gap-5 py-2">
                <dt className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Sizes</dt>
                <dd className="text-right text-[12.5px] leading-snug">{sizes}</dd>
              </div>
            )}
          </dl>
        )}

        {product.minimum_quantity && (
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Minimum order · {product.minimum_quantity}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-5">
          <Link
            to={`/request-quote?product=${encodeURIComponent(product.slug)}&category=${encodeURIComponent(
              product.category_name || ''
            )}&source=catalogue-card`}
            className="btn-signal !px-4 !py-2.5"
          >
            Request Pricing ↗
          </Link>
          <Link to={`/product/${product.slug}`} className="link-arrow">
            Details
          </Link>
          {onAddToQuote && (
            <button
              type="button"
              onClick={() => onAddToQuote(product)}
              aria-pressed={inQuote}
              className={cn(
                'ml-auto font-mono text-[10px] uppercase tracking-[0.16em] transition-colors',
                inQuote ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {inQuote ? 'In quote list' : 'Add to quote'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}