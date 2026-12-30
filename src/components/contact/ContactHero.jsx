import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/** A restrained draughting plate — one oblique box with dimension callouts. */
function ScopePlate() {
  return (
    <figure className="border border-white/12 p-7">
      <figcaption className="tech-label-light">Fig. 01 · Enquiry scope</figcaption>
      <svg
        viewBox="0 0 320 214"
        className="mt-6 w-full"
        role="img"
        aria-label="Line drawing of a packaging box with dimension callouts"
      >
        <g fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" strokeLinejoin="round">
          <path d="M62 84 L162 50 L266 82 L166 118 Z" />
          <path d="M62 84 L62 146 L166 182 L166 118" />
          <path d="M166 118 L266 82 L266 144 L166 182" />
        </g>
        <g fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 4">
          <path d="M162 50 L162 24" />
          <path d="M266 82 L296 72" />
          <path d="M62 146 L32 156" />
        </g>
        <g fill="none" stroke="hsl(var(--primary))" strokeWidth="1.2" strokeLinecap="round">
          <path d="M42 92 L42 152" />
          <path d="M36 98 L42 92 L48 98" />
          <path d="M36 146 L42 152 L48 146" />
        </g>
        <circle cx="266" cy="82" r="2.6" fill="hsl(var(--primary))" />
      </svg>
      <div className="mt-5 flex items-center justify-between border-t border-white/12 pt-4">
        <span className="tech-label-light">Formats · Bulk · Custom</span>
        <span className="tech-label-light text-primary">Open enquiry</span>
      </div>
    </figure>
  );
}

export default function ContactHero() {
  return (
    <section className="surface-obsidian relative overflow-hidden pb-16 pt-28 text-void-foreground lg:pb-24 lg:pt-40">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(110% 80% at 78% 0%, rgba(255,255,255,0.09), transparent 60%)' }}
      />
      <div className="shell relative grid items-end gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-primary">Contact / Packaging enquiries</p>
          <h1 className="display-xl mt-7 text-white">
            LET&rsquo;S TALK
            <br />
            PACKAGING.
          </h1>
          <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-white/65">
            Have a packaging requirement, bulk order or custom specification in mind? Share what you need to pack and our
            team can help you explore suitable sourcing options.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#enquiry-form" className="btn-signal">
              Send an enquiry <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/products" className="btn-ghost-light">
              Explore products
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ScopePlate />
        </div>
      </div>
    </section>
  );
}