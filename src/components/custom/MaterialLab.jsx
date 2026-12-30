import { ArrowRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { FINISHING_OPTIONS, PRINTING_STUDIO } from '@/lib/boxStudio';
import { cn } from '@/lib/utils';

const KRAFT_BOARD =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/d5a661e31_generated_image.png';
const CORRUGATED_BOARD =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/10bffaaf2_generated_image.png';
const CARTON_BOARD =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/646637688_generated_image.png';
const PRINTING_PLATE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/7c3a383e5_generated_image.png';
const FINISHING_PLATE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/e25db6d06_generated_image.png';

const BOARDS = [
  {
    key: 'kraft',
    label: 'Kraft board',
    image: KRAFT_BOARD,
    note: 'Unbleached liner board with the fibre left visible. The natural tone is the finish.',
  },
  {
    key: 'corrugated',
    label: 'Corrugated board',
    image: CORRUGATED_BOARD,
    note: 'A fluted medium between two liners. The flute profile and wall build set the board.',
  },
  {
    key: 'cartonboard',
    label: 'Folding carton board',
    image: CARTON_BOARD,
    note: 'A light, smooth-surfaced board for retail cartons and printed presentation.',
  },
];

/** 05 — the material and finishing lab. Every panel transfers a real selection. */
export default function MaterialLab({ onSelect }) {
  return (
    <section className="surface-concrete border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">04 / Material and finishing lab</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">
              The board decides
              <br />
              the character.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              Three board families carry almost every brief, and the surface treatment decides how the pack reads in the
              hand. Choose a material here and it carries straight into the studio.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {BOARDS.map((board, index) => (
            <Reveal key={board.key} delay={index * 60}>
              <article className="group flex h-full flex-col">
                <div className="overflow-hidden border border-border bg-void">
                  <Image
                    src={board.image}
                    alt={`Macro detail of ${board.label}`}
                    className="aspect-[5/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    fittingType="fill"
                  />
                </div>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Board family</p>
                <h3 className="mt-2.5 font-display text-[1.15rem] font-medium leading-tight">{board.label}</h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{board.note}</p>
                <button
                  type="button"
                  onClick={() => onSelect({ material: board.key })}
                  className="mt-5 inline-flex items-center gap-2 self-start font-mono text-[10px] uppercase tracking-[0.16em] text-primary transition-colors hover:text-foreground"
                >
                  Use this board
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="sheet h-full">
              <div className="sheet-head">
                <span>Printing register</span>
                <span>Transfer to studio</span>
              </div>
              <div className="p-6">
                <div className="overflow-hidden border border-border">
                  <Image
                    src={PRINTING_PLATE}
                    alt="Macro detail of a printed board sheet with registration marks and colour control patches"
                    className="aspect-[16/9] w-full object-cover"
                    fittingType="fill"
                  />
                </div>
                <p className="mt-5 text-[13.5px] leading-relaxed text-muted-foreground">
                  Print method and colour count are settled during specification review. Artwork is not needed to open an
                  enquiry.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {PRINTING_STUDIO.map((option) => (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => onSelect({ printing: option.key })}
                      className={cn(
                        'border border-border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary hover:text-primary'
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="sheet h-full">
              <div className="sheet-head">
                <span>Finishing register</span>
                <span>Transfer to studio</span>
              </div>
              <div className="p-6">
                <div className="overflow-hidden border border-border">
                  <Image
                    src={FINISHING_PLATE}
                    alt="Macro detail of matte, gloss and foiled board samples side by side"
                    className="aspect-[16/9] w-full object-cover"
                    fittingType="fill"
                  />
                </div>
                <p className="mt-5 text-[13.5px] leading-relaxed text-muted-foreground">
                  Finishing depends on the board and the print method — the team confirms what suits the structure you
                  select.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {FINISHING_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onSelect({ finishing: option })}
                      className="border border-border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10" delay={60}>
          <p className="border-l-2 border-primary bg-card px-5 py-4 text-[13px] leading-relaxed text-muted-foreground">
            The final material and construction depend on the dimensions, the application, the handling requirements and
            confirmation by the supplier. No certification, food-contact suitability, moisture resistance or load capacity is
            claimed for any board shown here — those are confirmed in writing against your product and destination.
          </p>
        </Reveal>
      </div>
    </section>
  );
}