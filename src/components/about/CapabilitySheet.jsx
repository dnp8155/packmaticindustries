import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { cn } from '@/lib/utils';

/** One capability, presented as an editorial plate rather than a rounded card. */
export default function CapabilitySheet({ capability, delay = 0 }) {
  return (
    <Reveal delay={delay} className={cn('group flex flex-col', capability.span)}>
      <Link to={capability.to} className="relative block overflow-hidden border border-white/12" aria-label={capability.title}>
        <Image
          src={capability.image}
          alt={capability.title}
          className={cn('w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]', capability.aspect)}
          fittingType="fill"
        />
        <span aria-hidden="true" className="grain-layer" />
        <span className="absolute left-0 top-0 border-b border-r border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm">
          {capability.number}
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 grid h-9 w-9 place-items-center border-l border-t border-white/20 bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>

      <h3 className="display-sm mt-5 text-white transition-colors group-hover:text-primary">{capability.title}</h3>
      <p className="mt-2.5 max-w-[54ch] text-[14px] leading-relaxed text-white/65">{capability.body}</p>

      <Link to={capability.to} className="link-arrow mt-4 self-start">
        {capability.cta}
      </Link>
    </Reveal>
  );
}