import { useEffect, useState } from 'react';
import { Image } from '@/components/ui/image';
import BoxGlyph from '@/components/site/BoxGlyph';
import { glyphForCategory } from '@/lib/catalog';
import { cn } from '@/lib/utils';

/**
 * Product imagery. A format carrying one photograph renders exactly as it is;
 * when it carries several, they become a selectable set beside the main view.
 * A format with no photograph falls back to the technical illustration.
 */
export default function ProductGallery({ product }) {
  const images = (product.images || []).filter(Boolean);
  const [active, setActive] = useState(0);

  useEffect(() => setActive(0), [product.slug]);

  const current = images[Math.min(active, Math.max(images.length - 1, 0))];

  return (
    <div>
      <div className="relative overflow-hidden border border-white/12 bg-black">
        {current ? (
          <Image
            src={current}
            alt={product.name}
            className="aspect-[4/3] h-full w-full object-cover"
            fittingType="fill"
          />
        ) : (
          <div className="grid aspect-[4/3] place-items-center bg-graphite p-10">
            <BoxGlyph
              variant={glyphForCategory(product.category_slug)}
              className="h-full max-h-[260px] w-auto"
              label={`${product.name} illustration`}
            />
          </div>
        )}
        <span aria-hidden="true" className="grain-layer" />
      </div>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3">
          {images.map((src, index) => (
            <li key={`${src}-${index}`}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-current={active === index}
                className={cn(
                  'block w-full overflow-hidden border transition-colors',
                  active === index ? 'border-primary' : 'border-white/12 hover:border-white/45'
                )}
              >
                <Image src={src} alt="" className="aspect-[4/3] w-full object-cover" fittingType="fill" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
        {images.length > 0
          ? `Product photograph${images.length > 1 ? ` · ${Math.min(active, images.length - 1) + 1} of ${images.length}` : ''}`
          : 'Technical illustration'}
      </p>
    </div>
  );
}