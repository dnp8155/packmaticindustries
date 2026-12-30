import { Link } from 'react-router-dom';
import Reveal from '@/components/site/Reveal';

/** Closing action for a sector page. */
export default function IndustryDetailCta({ industry }) {
  return (
    <section className="surface-obsidian relative overflow-hidden text-void-foreground">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(80% 120% at 50% 118%, rgba(217,155,72,0.22), transparent 62%)' }}
      />

      <div className="shell relative py-20 lg:py-28">
        <Reveal>
          <p className="eyebrow text-primary">Next step</p>
          <h2 className="display-xl mt-7 max-w-[18ch] text-white">
            Tell us what {industry.name.toLowerCase()} has to pack.
          </h2>
          <p className="mt-7 max-w-2xl text-[1.0625rem] leading-relaxed text-white/65">
            Share the product, approximate dimensions and expected quantity. We review the requirement and come back with
            the specification and a quotation.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to={`/request-quote?source=industry-${industry.slug}-cta`} className="btn-signal">
              Request a quote
            </Link>
            <Link to="/contact" className="btn-ghost-light">
              Contact Packmatics
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}