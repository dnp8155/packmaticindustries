import PageHero from '@/components/site/PageHero';
import { companyName } from '@/lib/brand';
import { useSiteSettings } from '@/lib/settings';

/**
 * Shared legal page. Content is fully editable from the dashboard
 * (Settings → Legal pages); the baseline below is neutral wording.
 */
export default function LegalPage({ kind }) {
  const settings = useSiteSettings();
  const name = companyName(settings);
  const isPrivacy = kind === 'privacy';

  const content = isPrivacy ? settings.privacy_content : settings.terms_content;

  return (
    <>
      <PageHero
        eyebrow={isPrivacy ? 'Privacy' : 'Legal'}
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        subtitle={
          isPrivacy
            ? `How ${name} handles enquiry, contact and quotation information shared through this website.`
            : `The basis on which ${name} provides packaging sourcing, quotation and supply information through this website.`
        }
        trail={[{ label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions' }]}
      />

      <section className="shell py-14 lg:py-20">
        <div className="max-w-3xl space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
          {content ? (
            content.split('\n').filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)
          ) : isPrivacy ? (
            <>
              <p>
                When you submit a quote request, contact form or enquiry through this website, we receive the details you
                provide — such as your name, company, email address, phone number, delivery location and packaging
                requirements — along with any file you choose to attach.
              </p>
              <p>
                That information is used to review your requirement, prepare a quotation, respond to your enquiry and
                maintain the record of our communication with you. Attachments you upload are stored privately and can
                only be opened by our team through a secure link.
              </p>
              <p>
                Enquiry records, internal notes and quotation details are accessible only to authorised staff members of
                the business. They are not published, sold or shared with third parties for marketing purposes.
              </p>
              <p>
                Enquiry and quotation records are retained for as long as needed to serve the business relationship and to
                meet accounting and statutory requirements, after which they are removed.
              </p>
              <p>
                If you would like us to correct or delete the information you submitted, contact us using the details on
                the contact page and we will action the request.
              </p>
            </>
          ) : (
            <>
              <p>
                Information published on this website — including packaging categories, product descriptions,
                specifications, indicative dimensions and material details — is provided for requirement guidance. Final
                specifications, quantities, pricing, timelines and supply terms are confirmed in writing against your
                specific requirement before an order is placed.
              </p>
              <p>
                Quotations are prepared on the basis of the requirement shared with us at the time of enquiry. Changes to
                dimensions, material, printing, quantity or delivery location may change the quoted pricing and lead time.
              </p>
              <p>
                Content, images and descriptions on this website belong to the business and may not be reproduced without
                permission. Any third-party trademarks referenced belong to their respective owners.
              </p>
              <p>
                Where a requirement is subject to regulatory, food-contact or export requirements, responsibility for
                confirming compliance rests with the customer unless expressly agreed in writing.
              </p>
              <p>
                Orders are confirmed against a written purchase order or written confirmation. Pricing excludes applicable
                taxes unless stated, and GST is charged at prevailing rates. Payment terms, freight arrangement and
                delivery responsibility are agreed per order and stated on the quotation.
              </p>
              <p>
                Minimum order quantities are indicative and vary by format, material and printing. Lead times are quoted
                per order and begin from confirmation of specification and artwork. Goods are supplied against the agreed
                specification; any shortage, damage or discrepancy should be reported within seven days of delivery with
                the invoice reference.
              </p>
            </>
          )}

          <p className="text-sm">
            Questions about this page? Reach us through the <a href="/contact" className="font-semibold text-primary">contact page</a>.
          </p>
        </div>
      </section>
    </>
  );
}