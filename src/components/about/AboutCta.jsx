import { Link } from 'react-router-dom';
import Reveal from '@/components/site/Reveal';

const CLOSING_NOTES = [
  { label: 'To quote', value: 'Dimensions, board preference, print requirement, quantity and delivery city.' },
  { label: 'If the spec is open', value: 'Send what you have. We work the rest out with you.' },
  { label: 'Specification-led', value: 'Every format is worked through from your product, dimensions and print requirement before it is quoted.' },
];

/** 08 — the deliberate conclusion of the page. */
export default function AboutCta() {
  return (
    <section className="surface-obsidian relative overflow-hidden text-void-foreground">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(80% 120% at 50% 118%, rgba(217,155,72,0.24), transparent 62%)' }}
      />

      <div className="shell relative py-24 lg:py-32">
        <Reveal>
          <p className="eyebrow text-primary">08 / Start an enquiry</p>
          <h2 className="display-xl mt-7 max-w-[16ch] text-white">Let&rsquo;s define your packaging requirement.</h2>
          <p className="mt-7 max-w-2xl text-[1.0625rem] leading-relaxed text-white/65">
            Share what you need to pack, your approximate dimensions and expected quantity. If the specification is
            incomplete, start with what you know.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link to="/request-quote?source=about-page" className="btn-signal">
              Start an enquiry
            </Link>
            <Link to="/products" className="btn-ghost-light">
              Explore products
            </Link>
          </div>
        </Reveal>

        <dl className="mt-16 grid gap-x-10 gap-y-6 border-t border-white/12 pt-8 sm:grid-cols-3">
          {CLOSING_NOTES.map((note) => (
            <div key={note.label}>
              <dt className="tech-label-light">{note.label}</dt>
              <dd className="mt-2 text-[13.5px] leading-relaxed text-white/70">{note.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}