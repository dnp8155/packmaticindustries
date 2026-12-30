import { Link } from 'react-router-dom';
import Reveal from '@/components/site/Reveal';

/** The closing statement of the industries page. */
export default function IndustriesCta() {
  return (
    <section className="surface-obsidian relative overflow-hidden text-void-foreground">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(90% 120% at 50% 120%, rgba(184,73,45,0.22), transparent 62%)' }}
      />

      <div className="shell relative py-24 lg:py-32">
        <Reveal>
          <p className="eyebrow text-primary">08 / Start here</p>
          <h2 className="display-xl mt-7 max-w-[16ch] text-white">
            Your industry. Your requirements. One place to start.
          </h2>
          <p className="mt-7 max-w-2xl text-[1.0625rem] leading-relaxed text-white/65">
            Tell us what you need to pack, the quantity and the intended application. Our team will help you identify relevant
            packaging options.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/request-quote?source=industries-cta" className="btn-signal">
              Start a packaging enquiry
            </Link>
            <Link to="/products" className="btn-ghost-light">
              Explore all products
            </Link>
          </div>

          <p className="mt-10 max-w-2xl border-t border-white/12 pt-7 text-[12.5px] leading-relaxed text-white/60">
            Specifications, tolerances and any regulatory or food-contact requirements are confirmed in writing against your
            product and destination before supply. Nothing on this page constitutes a quoted specification.
          </p>
        </Reveal>
      </div>
    </section>
  );
}