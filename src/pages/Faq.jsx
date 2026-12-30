import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import WhatsAppButton from '@/components/site/WhatsAppButton';
import { getFaqs } from '@/lib/catalog';
import { companyName } from '@/lib/brand';
import { useSeo, useSiteSettings } from '@/lib/settings';
import { cn } from '@/lib/utils';

export default function Faq() {
  const settings = useSiteSettings();
  const [faqs, setFaqs] = useState([]);
  const [open, setOpen] = useState(0);

  useSeo({
    title: 'Packaging FAQs — Custom Sizes, Printing, Bulk Orders',
    description: 'Answers on box types, custom dimensions, printed packaging, bulk quantities, quotations, samples, minimum order quantities and locations served.',
    canonicalPath: '/faq',
    jsonLd: faqs.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : undefined,
  });

  useEffect(() => {
    let alive = true;
    getFaqs().then((rows) => alive && setFaqs(rows || []));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Everything You Might Ask Before Enquiring."
        subtitle="If your question is not answered here, send it with your requirement and we will respond directly."
        trail={[{ label: 'FAQ' }]}
      />

      <section className="shell py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="divide-y divide-border border border-border bg-card">
              {faqs.map((faq, index) => (
                <div key={faq.id || faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpen(open === index ? -1 : index)}
                    aria-expanded={open === index}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="font-display text-[1.05rem] font-medium">{faq.question}</span>
                    <Plus className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300', open === index && 'rotate-45')} />
                  </button>
                  <div className={cn('grid transition-all duration-300', open === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                    <p className="overflow-hidden px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="panel p-6">
              <p className="eyebrow text-primary">Still unsure?</p>
              <h2 className="mt-4 display-sm">Send the requirement as it is.</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Partial specifications are fine — we review what you have and confirm what is missing.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link to="/request-quote" className="btn-signal">
                  Request a Quote
                </Link>
                <WhatsAppButton
                  settings={settings}
                  variant="light"
                  label="Ask on WhatsApp"
                  message={`Hello ${companyName(settings)}, I have a question about packaging:`}
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}