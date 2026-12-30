import { useEffect, useState } from 'react';
import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { TECHNICAL_FLOOR_IMAGE, TECHNICAL_STACK_IMAGE, getPublishedProductCount } from '@/lib/catalog';
import { SPEC_REGISTER } from '@/lib/industrial';

/**
 * 03 / Supply register — the technical ledger behind the range: the board,
 * wall builds, flute profiles and formats actually on record in the catalogue,
 * set as a ruled specification table beside two documentary plates. The
 * vocabulary is the one quoted across the site; the record count is read from
 * the catalogue, so nothing unverified is published.
 */
export default function TechnicalRegister() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    let alive = true;
    getPublishedProductCount().then((value) => {
      if (alive) setCount(value);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="surface-obsidian border-y border-white/10 py-16 text-void-foreground lg:py-24">
      <div className="shell">
        <Reveal>
          <p className="section-mark">03 / Supply register</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg text-white lg:col-span-6">What we supply, on the record.</h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-white/65 lg:col-span-6">
              Specifications are drawn from the current catalogue. Capacity, lead time and pricing are quoted with your
              enquiry.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Packaging specifications available on record</caption>
              <thead>
                <tr className="border-y border-white/15">
                  <th
                    scope="col"
                    className="w-[36%] py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/50"
                  >
                    Register
                  </th>
                  <th scope="col" className="py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/50">
                    Options on record
                  </th>
                </tr>
              </thead>
              <tbody>
                {SPEC_REGISTER.map((row) => (
                  <tr key={row.label} className="border-b border-white/10 align-top">
                    <th
                      scope="row"
                      className="py-4 pr-6 font-display text-[0.95rem] font-medium uppercase tracking-[0.05em] text-white"
                    >
                      {row.label}
                    </th>
                    <td className="py-4 font-mono text-[11.5px] leading-relaxed text-white/65">
                      {row.values?.length ? row.values.join(' · ') : 'Confirmed per requirement'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/45">
              {count
                ? `${count} published specification${count === 1 ? '' : 's'} on record`
                : 'Catalogue register'}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <figure>
                <div className="overflow-hidden border border-white/12">
                  <Image
                    src={TECHNICAL_STACK_IMAGE}
                    alt="Stacked kraft corrugated cartons on pallets in a packaging warehouse"
                    className="aspect-[4/3] w-full object-cover"
                    fittingType="fill"
                  />
                </div>
                <figcaption className="mt-3 border-t border-white/12 pt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/50">
                  Fig. 02 · Palletised stock, kraft board
                </figcaption>
              </figure>

              <figure>
                <div className="overflow-hidden border border-white/12">
                  <Image
                    src={TECHNICAL_FLOOR_IMAGE}
                    alt="Corrugated board passing through a die-cutting press on a factory floor"
                    className="aspect-[4/3] w-full object-cover"
                    fittingType="fill"
                  />
                </div>
                <figcaption className="mt-3 border-t border-white/12 pt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/50">
                  Fig. 03 · Board conversion, die-cutting line
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}