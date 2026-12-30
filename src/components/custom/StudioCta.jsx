import { Link } from 'react-router-dom';
import Reveal from '@/components/site/Reveal';

/** 07 — the closing statement of the custom packaging studio. */
export default function StudioCta({ onStart }) {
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
          <p className="eyebrow text-primary">07 / Start your brief</p>
          <h2 className="display-xl mt-7 max-w-[17ch] text-white">
            Define the packaging your product deserves.
          </h2>
          <p className="mt-7 max-w-2xl text-[1.0625rem] leading-relaxed text-white/65">
            Configure the structure, the size, the board and the finish, and send it to our team as a brief. Nothing is
            quoted or committed until the specification is confirmed with you.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button type="button" onClick={onStart} className="btn-signal">
              Start your packaging brief
            </button>
            <Link to="/products" className="btn-ghost-light">
              Explore all products
            </Link>
          </div>

          <p className="mt-10 max-w-2xl border-t border-white/12 pt-7 text-[12.5px] leading-relaxed text-white/60">
            Specifications, tolerances and any regulatory or food-contact requirements are confirmed in writing against your
            product and destination before supply. The preview on this page is an illustration, not a production drawing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}