import { ArrowRight } from 'lucide-react';
import WhatsAppButton from '@/components/site/WhatsAppButton';

/** Closing plate — the last thing a visitor sees is the way back to the form. */
export default function ContactCta({ settings }) {
  return (
    <section className="surface-obsidian relative overflow-hidden py-16 text-void-foreground lg:py-24">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />
      <div className="shell relative grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow text-primary">Next step</p>
          <h2 className="display-lg mt-6 max-w-[22ch] text-white">YOUR NEXT PACKAGING REQUIREMENT STARTS HERE.</h2>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-white/65">
            From a single product enquiry to recurring bulk supply requirements, start with the details you already know.
          </p>
        </div>

        <div className="lg:col-span-4 lg:justify-self-end">
          <div className="flex flex-wrap gap-3">
            <a href="#enquiry-form" className="btn-signal">
              Start your enquiry <ArrowRight className="h-4 w-4" />
            </a>
            <WhatsAppButton settings={settings} variant="outline" label="WhatsApp us" />
          </div>
        </div>
      </div>
    </section>
  );
}