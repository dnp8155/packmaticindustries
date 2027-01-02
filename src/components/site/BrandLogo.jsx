import { Image } from '@/components/ui/image';
import BoxMark from '@/components/site/BoxMark';
import { cn } from '@/lib/utils';

/** Uploaded brand logo when the business has set one, otherwise the default box mark. */
export default function BrandLogo({ settings, className = 'h-10 w-10', iconClass = 'h-5 w-5' }) {
  if (settings?.logo_url) {
    return (
      <span className={cn('block overflow-hidden rounded-md bg-white p-0.5 shadow-sm', className)}>
        <img src={settings.logo_url} alt={`${settings.company_name || 'Packmatic'} logo`} className="h-full w-full object-contain" />
      </span>
    );
  }
  return (
    <span className={cn('grid place-items-center border border-white/15 bg-void text-primary', className)}>
      <BoxMark className={iconClass} />
    </span>
  );
}