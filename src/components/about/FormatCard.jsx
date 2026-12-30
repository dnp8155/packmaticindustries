import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { rangeImage } from '@/lib/catalog';

/** A real catalogue record, shown as a format rather than a shop listing. */
export default function FormatCard({ format }) {
  const { product, label } = format;
  const image = product.images?.[0] || rangeImage(product.category_slug);
  const href = `/product/${product.slug}`;

  return (
    <article className="group flex flex-col">
      <Link to={href} className="relative block overflow-hidden border border-border bg-void" aria-label={`View ${product.name}`}>
        <Image
          src={image}
          alt={product.name}
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          fittingType="fill"
        />
        <span aria-hidden="true" className="grain-layer" />
        <span className="absolute left-0 top-0 border-b border-r border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm">
          {label}
        </span>
      </Link>

      <h3 className="display-sm mt-5">
        <Link to={href} className="transition-colors hover:text-primary">
          {product.name}
        </Link>
      </h3>
      {product.short_description && (
        <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-muted-foreground">{product.short_description}</p>
      )}
      <Link to={href} className="link-arrow mt-4 self-start">
        View format
      </Link>
    </article>
  );
}