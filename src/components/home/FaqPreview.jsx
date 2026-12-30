import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import { getFaqs } from '@/lib/catalog';
import { cn } from '@/lib/utils';

/** 11 / Answers — technical index of common questions. */
export default function FaqPreview() {
  const [faqs, setFaqs] = useState([]);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    let alive = true;
    getFaqs().then((rows) => alive && setFaqs((rows || []).slice(0, 6)));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="surface-concrete border-b border-border py-16 lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="section-mark">11 / Questions</p>
          <h2 className="display-lg mt-6">
            Answers
            <br />
            before you enquire.
          </h2>
          <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
            Common questions about specifications, printing, quantities and quotations.
          </p>
          <Link to="/faq" className="btn-ghost mt-8">
            All questions ↗
          </Link>
        </Reveal>

        <div className="lg:col-span-8">
          <div className="border-t border-border">
            {faqs.map((faq, index) => (
              <div key={faq.id || faq.question} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpen(open === index ? -1 : index)}
                  aria-expanded={open === index}
                  className="flex w-full items-start justify-between gap-6 py-5 text-left"
                >
                  <span className="flex items-start gap-5">
                    <span className="font-mono text-[10.5px] tracking-[0.18em] text-muted-foreground">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="display-sm">{faq.question}</span>
                  </span>
                  <Plus className={cn('mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300', open === index && 'rotate-45 text-primary')} />
                </button>
                <div className={cn('grid transition-all duration-300 ease-out', open === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                  <p className="overflow-hidden pl-[2.6rem] pr-6 pb-5 text-[14px] leading-relaxed text-muted-foreground">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}