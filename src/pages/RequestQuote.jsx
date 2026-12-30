import { useMemo } from 'react';
import PageHero from '@/components/site/PageHero';
import QuoteForm from '@/components/site/QuoteForm';
import WhatsAppButton from '@/components/site/WhatsAppButton';
import { useSiteSettings } from '@/lib/settings';
import { companyName } from '@/lib/brand';

export default function RequestQuote() {
  const settings = useSiteSettings();

  const initial = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      category: params.get('category') || '',
      product: params.get('product') || '',
      products: params.get('products') || '',
      box_type: params.get('box_type') || '',
      intended_use: params.get('intended_use') || '',
      length: params.get('length') || '',
      width: params.get('width') || '',
      height: params.get('height') || '',
      unit: params.get('unit') || '',
      material: params.get('material') || '',
      strength: params.get('strength') || '',
      quantity: params.get('quantity') || '',
      printing: params.get('printing') || '',
      delivery_location: params.get('delivery_location') || '',
      timeframe: params.get('timeframe') || '',
      requirements: params.get('requirements') || '',
      intent: params.get('intent') || '',
      name: params.get('name') || '',
      company: params.get('company') || '',
      email: params.get('email') || '',
      phone: params.get('phone') || '',
      attachment_uri: params.get('attachment_uri') || '',
      attachment_name: params.get('attachment_name') || '',
      source: params.get('source') || 'quote-page',
    };
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Request a quote"
        title="Tell Us What You're Packing."
        subtitle="Share your requirement and our team reviews the specification before responding with the available options and pricing. Bulk enquiries welcome — no account needed."
        trail={[{ label: 'Request a Quote' }]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <WhatsAppButton
            settings={settings}
            label="Enquire on WhatsApp"
            message={`Hello ${companyName(settings)}, I would like a packaging quotation. Please share the available specifications.`}
          />
          <a href="#quote-form" className="btn-ghost-light">
            Fill the quote form
          </a>
        </div>
      </PageHero>

      <section id="quote-form" className="shell py-16 lg:py-20">
        {initial.intent === 'sample' && (
          <div className="sheet mb-10 p-6">
            <p className="eyebrow text-primary">Sample request</p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Tell us where the sample should be sent and our team will confirm availability for this format before you
              commit to a bulk order. Add any print or size notes in the requirement field.
            </p>
          </div>
        )}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <QuoteForm initial={initial} />
          </div>
          <aside className="lg:col-span-4">
            <div className="sheet">
              <div className="sheet-head">
                <span>What happens next</span>
                <span>03 steps</span>
              </div>
              <ol className="space-y-4 p-6 text-sm text-muted-foreground">
                <li>
                  <strong className="text-foreground">01 · Requirement review</strong>
                  <br />
                  We check the box type, sizes, material and volume band you submitted.
                </li>
                <li>
                  <strong className="text-foreground">02 · Options identified</strong>
                  <br />
                  Available packaging options and any specification clarifications are compiled.
                </li>
                <li>
                  <strong className="text-foreground">03 · Quotation sent</strong>
                  <br />
                  You receive pricing and relevant supply details for confirmation.
                </li>
              </ol>
              <p className="px-6 pb-6 text-xs leading-relaxed text-muted-foreground">
                Unsure about a specification? Mark it as &ldquo;need advice&rdquo; and our team will help identify a workable option.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}