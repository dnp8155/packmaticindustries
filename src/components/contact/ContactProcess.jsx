import Reveal from '@/components/site/Reveal';
import { PROCESS_STEPS } from '@/lib/contactContent';

/** Four steps from first enquiry to confirmed supply — a rail on desktop, a list on mobile. */
export default function ContactProcess() {
  return (
    <section className="border-y border-border bg-card py-16 lg:py-24">
      <div className="shell">
        <p className="section-mark">03 / Process</p>
        <h2 className="display-lg mt-6 max-w-[24ch]">A CLEAR PROCESS. FROM THE FIRST ENQUIRY.</h2>

        <ol className="mt-14 grid gap-10 lg:grid-cols-4 lg:gap-8">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 70}
              className="relative border-l border-border pl-7 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] bg-primary lg:-top-[5px] lg:left-0"
              />
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-primary">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="display-sm mt-3">{step.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}