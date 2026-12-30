import { ArrowRight } from 'lucide-react';
import { STEP_TITLES } from '@/lib/quoteOptions';

export default function QuoteHero() {
  const start = (event) => {
    event.preventDefault();
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => document.getElementById('quote-name')?.focus(), 420);
  };

  return (
    <section className="surface-obsidian relative overflow-hidden pb-12 pt-28 text-void-foreground lg:pb-16 lg:pt-36">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(110% 80% at 80% 0%, rgba(255,255,255,0.09), transparent 60%)' }}
      />
      <div className="shell relative grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow text-primary">Request a quote</p>
          <h1 className="display-lg mt-6 text-white">
            TELL US WHAT
            <br />
            YOU&rsquo;RE PACKING.
          </h1>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-white/65">
            Share your packaging requirements, quantity and delivery preferences. Our team will review your specifications
            and coordinate suitable available options and pricing.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button type="button" onClick={start} className="btn-signal">
              Start your quote <ArrowRight className="h-4 w-4" />
            </button>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/65">
              No account required · Bulk enquiries welcome
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ol className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/12 pt-5 lg:grid-cols-4 lg:gap-x-3">
            {STEP_TITLES.map((title, index) => (
              <li key={title}>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="mt-1.5 block text-[12.5px] leading-snug text-white/65">{title}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}