import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import WhatsAppButton from '@/components/site/WhatsAppButton';
import { orNotSpecified, quantityText } from '@/lib/quoteSpec';
import { PROCESS_OUTLINE } from '@/lib/quoteOptions';

/** Shown only after the enquiry backend has confirmed the record was created. */
export default function QuoteSuccess({ reference, form, settings, onReset }) {
  const facts = [
    ['Packaging category', orNotSpecified(form.category_name)],
    ['Requested quantity', orNotSpecified(quantityText(form))],
    ['Contact email', orNotSpecified(form.email)],
  ];

  return (
    <section className="surface-obsidian relative overflow-hidden py-16 text-void-foreground lg:py-24">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />
      <div className="shell relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="grid h-12 w-12 place-items-center bg-success text-success-foreground">
            <Check className="h-6 w-6" />
          </span>
          <h1 className="display-lg mt-7 text-white">YOUR PACKAGING REQUIREMENT IS WITH US.</h1>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-white/65">
            Your enquiry has been submitted successfully. Keep your enquiry reference for future communication with our
            team.
          </p>

          {reference && (
            <div className="mt-8 border border-white/12 p-5">
              <p className="tech-label-light">Enquiry reference</p>
              <p className="mt-2 font-mono text-xl tracking-[0.08em] text-white">{reference}</p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="btn-signal">
              Explore more products
            </Link>
            <WhatsAppButton
              settings={settings}
              variant="outline"
              label="Follow up on WhatsApp"
              message={`Hello, I have submitted packaging enquiry ${reference}.`}
            />
            <button type="button" onClick={onReset} className="btn-ghost-light">
              Submit another request
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border border-white/12">
            <dl className="divide-y divide-white/12">
              {facts.map(([label, value]) => (
                <div key={label} className="px-5 py-4">
                  <dt className="tech-label-light">{label}</dt>
                  <dd className="mt-1.5 text-[14px] text-white">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-white/12 px-5 py-5">
              <p className="tech-label-light">What happens next</p>
              <ol className="mt-3 space-y-3">
                {PROCESS_OUTLINE.map((item, index) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[13px] leading-snug text-white/65">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}