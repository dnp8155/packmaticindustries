import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import BoardCrossSection from '@/components/site/BoardCrossSection';
import Reveal from '@/components/site/Reveal';
import { MATERIAL_SECTION_IMAGE } from '@/lib/catalog';
import { BOARD_LAYERS, BOARD_PROFILES, FLUTE_PROFILES, SPEC_CONFIRMATIONS } from '@/lib/industrial';

/**
 * 01 / Material Lab — the board itself, opened up. A dimensioned section and a
 * macro plate of the cut edge sit above the wall builds and flute profiles held
 * on reference; the closing register states plainly what is fixed in writing
 * before anything is printed or cut, so a reference figure is never mistaken
 * for a verified stock specification.
 */
export default function MaterialLab() {
  return (
    <section id="material-lab" className="surface-kraft border-y border-border py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <p className="section-mark">01 / Material Lab</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">The board is the structure.</h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              Liners, fluted medium and wall build decide how a carton carries weight, takes print and survives the
              journey. Everything else is drawn around them.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="border border-border bg-card">
              <div className="sheet-head">
                <span>Board section · single wall</span>
                <span>Illustrative</span>
              </div>
              <div className="relative p-4 sm:p-7">
                <div aria-hidden="true" className="absolute inset-0 grid-field opacity-70" />
                <div className="relative">
                  <BoardCrossSection tone="light" />
                </div>
              </div>
            </div>

            <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-3">
              {BOARD_LAYERS.map((layer) => (
                <div key={layer.code} className="border-t border-foreground/25 pt-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                    {layer.code} · {layer.label}
                  </dt>
                  <dd className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{layer.note}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <figure>
              <div className="overflow-hidden border border-border bg-void">
                <Image
                  src={MATERIAL_SECTION_IMAGE}
                  alt="Corrugated board cut in cross-section showing the outer liner, fluted medium and inner liner"
                  className="aspect-[4/3] w-full object-cover"
                  fittingType="fill"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Macro · board edge, cut across the flutes
              </figcaption>
            </figure>

            <div className="mt-8 border border-border bg-card">
              <div className="sheet-head">
                <span>Wall builds on reference</span>
                <span>03</span>
              </div>
              <ul>
                {BOARD_PROFILES.map((profile) => (
                  <li
                    key={profile.code}
                    className="grid grid-cols-[2.25rem_1fr] gap-4 border-b border-border px-5 py-4 last:border-b-0"
                  >
                    <span className="font-mono text-[10.5px] tracking-[0.18em] text-primary">{profile.code}</span>
                    <span>
                      <span className="block display-sm">{profile.label}</span>
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        {profile.build} · flutes {profile.flutes}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="border border-border bg-card">
            <div className="sheet-head">
              <span>Flute profiles · typical ranges, mm</span>
              <span>Reference</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <caption className="sr-only">Typical published flute pitch and height ranges by flute profile</caption>
                <thead>
                  <tr className="border-b border-border">
                    {['Flute', 'Pitch', 'Height', 'Typical use'].map((head) => (
                      <th
                        key={head}
                        scope="col"
                        className="px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {FLUTE_PROFILES.map((flute) => (
                    <tr key={flute.code} className="border-b border-border last:border-b-0">
                      <th scope="row" className="px-5 py-3.5 font-mono text-[11px] tracking-[0.18em] text-primary">
                        {flute.code}
                      </th>
                      <td className="px-5 py-3.5 font-mono text-[11.5px] text-muted-foreground">{flute.pitch}</td>
                      <td className="px-5 py-3.5 font-mono text-[11.5px] text-muted-foreground">{flute.height}</td>
                      <td className="px-5 py-3.5 text-[13.5px]">{flute.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 grid gap-10 border-t border-foreground/25 pt-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="fig-caption">Fixed on the specification sheet</p>
              <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {SPEC_CONFIRMATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13.5px] leading-relaxed">
                    <span aria-hidden="true" className="mt-2 h-1 w-3 shrink-0 bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[14.5px] leading-relaxed text-muted-foreground">
                The section and the ranges above are reference figures for board construction, not the specification of
                any one stock line. The build quoted to you is confirmed against your requirement and written down
                before anything is printed or cut.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link to="/request-quote" className="btn-signal">
                  Request a Quote ↗
                </Link>
                <Link to="/products" className="link-arrow">
                  See the ranges
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}