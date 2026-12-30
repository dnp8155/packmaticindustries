import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { rangeImage } from '@/lib/catalog';

/**
 * One row of the range index. The plate carries the category, the description
 * and the applications sit beside it, and the whole row is the link through to
 * that category's own listing.
 */
export default function CategoryRow({ category, index }) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <li className="border-b border-border">
      <Link
        to={`/products/${category.slug}`}
        className="group grid grid-cols-[5.25rem_1fr] items-center gap-4 py-5 transition-colors hover:bg-foreground/[0.03] sm:grid-cols-[2.25rem_12rem_1fr_auto] sm:gap-7 sm:py-6"
      >
        <span className="hidden font-mono text-[11px] tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-primary sm:block">
          {number}
        </span>

        <span className="block overflow-hidden border border-border bg-secondary">
          <Image
            src={rangeImage(category.slug, category.image)}
            alt={`${category.name} packaging`}
            className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] sm:aspect-[16/10]"
            fittingType="fill"
          />
        </span>

        <span className="min-w-0">
          <span className="block font-display text-[1.25rem] font-medium leading-tight tracking-[-0.012em] transition-colors group-hover:text-primary lg:text-[1.7rem]">
            {category.name}
          </span>
          {category.description && (
            <span className="mt-2 block max-w-[54ch] text-[14.5px] leading-relaxed text-muted-foreground">
              {category.description}
            </span>
          )}
          {category.applications?.length > 0 && (
            <span className="mt-3 flex flex-wrap gap-1.5">
              {category.applications.slice(0, 4).map((application) => (
                <span
                  key={application}
                  className="border border-border px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground"
                >
                  {application}
                </span>
              ))}
            </span>
          )}
        </span>

        <span className="hidden items-center gap-3 sm:flex">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors group-hover:text-primary lg:inline">
            View range
          </span>
          <span className="grid h-10 w-10 place-items-center border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </span>
      </Link>
    </li>
  );
}