import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { cn } from '@/lib/utils';

export function Breadcrumbs({ trail = [], light = false }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        'flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em]',
        light ? 'text-white/45' : 'text-muted-foreground'
      )}
    >
      <Link to="/" className="transition-colors hover:text-primary">
        Home
      </Link>
      {trail.map((crumb) => (
        <span key={crumb.label} className="flex items-center gap-1.5">
          <ChevronRight className="h-3 w-3" />
          {crumb.to ? (
            <Link to={crumb.to} className="transition-colors hover:text-primary">
              {crumb.label}
            </Link>
          ) : (
            <span className={light ? 'text-white/80' : 'font-medium text-foreground'}>{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/** Dark industrial page opener used by every inner page. */
export default function PageHero({ eyebrow, title, subtitle, image, trail, children }) {
  return (
    <section className="surface-obsidian relative overflow-hidden pb-14 pt-28 text-void-foreground lg:pb-20 lg:pt-40">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(110% 80% at 80% 0%, rgba(255,255,255,0.09), transparent 60%)' }}
      />
      <div className="shell relative">
        {trail && <Breadcrumbs trail={trail} light />}
        <div className="mt-8 grid items-end gap-12 lg:grid-cols-12">
          <div className={image ? 'lg:col-span-7' : 'lg:col-span-12'}>
            {eyebrow && <p className="eyebrow text-primary">{eyebrow}</p>}
            <h1 className="display-lg mt-6 max-w-[18ch] text-white">{title}</h1>
            {subtitle && <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-white/65">{subtitle}</p>}
            {children}
          </div>
          {image && (
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-white/12">
                <Image src={image} alt={title} className="aspect-[4/3] w-full object-cover" fittingType="fill" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}