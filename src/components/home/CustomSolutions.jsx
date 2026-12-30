import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { CUSTOM_OPEN_BOX_IMAGE } from '@/lib/catalog';

/** 06 / Custom Solutions — the hero within the page, on kraft board. */
export default function CustomSolutions() {
  return (
    <section id="custom-packaging" className="border-y border-border bg-background py-16 lg:py-24">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="section-mark">07 / Custom Solutions</p>
          <h2 className="display-lg mt-6">
            Not off the shelf.
            <br />
            Made for the requirement.
          </h2>
          <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-foreground/70">
            Need a specific dimension, box style, print treatment or bulk packaging arrangement? Share the
            requirement and let our team help identify a suitable solution.
          </p>
          <Link to="/custom-packaging" className="btn-steel mt-9">
            Discuss Your Requirement ↗
          </Link>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <figure className="relative">
            <div className="overflow-hidden border border-foreground/15 bg-cardboard shadow-panel">
              <Image
                src={CUSTOM_OPEN_BOX_IMAGE}
                alt="Open kraft corrugated box with its flaps folded outward"
                className="aspect-[5/4] w-full object-cover"
                fittingType="fit"
              />
            </div>

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
              <span className="absolute bottom-[7%] left-[12%] right-[12%] h-px bg-foreground/45" />
              <span className="absolute bottom-[7%] left-[12%] h-3 w-px bg-foreground/45" />
              <span className="absolute bottom-[7%] right-[12%] h-3 w-px bg-foreground/45" />
              <span className="absolute right-[7%] top-[22%] bottom-[7%] w-px bg-foreground/45" />
              <span className="absolute right-[7%] top-[22%] h-px w-3 bg-foreground/45" />
              <span className="absolute bottom-[7%] right-[7%] h-px w-3 bg-foreground/45" />
              <span className="absolute left-[26%] top-[30%] h-px w-[36%] rotate-[8deg] bg-foreground/35" />
            </div>

            <span className="absolute bottom-[2%] left-[12%] font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70">
              Length
            </span>
            <span className="absolute right-[2%] top-1/2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70 [writing-mode:vertical-rl]">
              Height
            </span>
            <span className="absolute left-[30%] top-[26%] font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">
              Width
            </span>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}