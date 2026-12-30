import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CONTACT_FAQS } from '@/lib/contactContent';
import { cn } from '@/lib/utils';

/** Compact enquiry questions — one open at a time, matching the site FAQ index. */
export default function ContactFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-16 lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="section-mark">04 / Questions</p>
          <h2 className="display-lg mt-6">Before you send it.</h2>
          <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
            Short answers on what you can ask for and what the team needs in order to begin.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-border">
            {CONTACT_FAQS.map((faq, index) => {
              const isOpen = open === index;
              return (
                <div key={faq.question} className="border-b border-border">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span className="flex items-start gap-5">
                      <span className="font-mono text-[10.5px] tracking-[0.18em] text-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="display-sm">{faq.question}</span>
                    </span>
                    <Plus
                      className={cn(
                        'mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300',
                        isOpen && 'rotate-45 text-primary'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={cn(
                      'grid transition-all duration-300 ease-out',
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <p className="overflow-hidden pl-[2.6rem] pr-6 pb-5 text-[14px] leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}