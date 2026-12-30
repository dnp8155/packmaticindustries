import { ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { rangeImage } from '@/lib/catalog';

/**
 * 04 — the structure explorer. Each entry maps to a published catalogue
 * category, so nothing here describes a format the catalogue does not carry.
 * Selecting one prefills the studio.
 */
const STRUCTURES = [
  {
    key: 'rsc',
    title: 'Corrugated shipping cartons',
    category: 'corrugated-boxes',
    body: 'The general-purpose transit carton. Board grade and wall build are selected against the packed weight and route.',
  },
  {
    key: 'diecut',
    title: 'Custom die-cut packaging',
    category: 'die-cut-custom-boxes',
    body: 'Cut and creased to a drawn shape, so the pack follows the product rather than the product fitting the pack.',
  },
  {
    key: 'mailer',
    title: 'E-commerce mailers',
    category: 'mailer-boxes',
    body: 'A postal format that folds around the product for direct despatch, plain or printed inside and out.',
  },
  {
    key: 'carton',
    title: 'Folding cartons',
    category: 'printed-cartons',
    body: 'Light board cartons for retail presentation, where the print and the shelf presence carry the format.',
  },
  {
    key: 'rigid',
    title: 'Rigid presentation boxes',
    category: 'premium-rigid-boxes',
    body: 'A stiff wrapped box with a lid and base, used where the pack is part of the product experience.',
  },
  {
    key: 'inserts',
    title: 'Custom inserts and partitions',
    category: 'die-cut-custom-boxes',
    body: 'Internal fitment, dividers and cradles that hold components in place through handling and transit.',
  },
];

export default function BoxStyleExplorer({ onSelect }) {
  return (
    <section id="box-styles" className="scroll-mt-24 border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">03 / Box style explorer</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">
              Start with the
              <br />
              right structure.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              Six structures cover most briefs. Choose one to carry it into the configuration studio — you can change it at
              any point.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {STRUCTURES.map((structure, index) => (
            <Reveal key={structure.title} delay={index * 50}>
              <article className="group flex h-full flex-col">
                <div className="overflow-hidden border border-border bg-void">
                  <Image
                    src={rangeImage(structure.category)}
                    alt={structure.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    fittingType="fill"
                  />
                </div>
                <h3 className="mt-5 font-display text-[1.15rem] font-medium leading-tight">{structure.title}</h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{structure.body}</p>
                <button
                  type="button"
                  onClick={() => onSelect({ style: structure.key })}
                  className="mt-5 inline-flex items-center gap-2 self-start font-mono text-[10px] uppercase tracking-[0.16em] text-primary transition-colors hover:text-foreground"
                >
                  Use this structure
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}