import ContactHero from '@/components/contact/ContactHero';
import EnquiryForm from '@/components/contact/EnquiryForm';
import ContactPanel from '@/components/contact/ContactPanel';
import ContactProcess from '@/components/contact/ContactProcess';
import ContactFaq from '@/components/contact/ContactFaq';
import ContactCta from '@/components/contact/ContactCta';
import { companyName } from '@/lib/brand';
import { useSeo, useSiteSettings } from '@/lib/settings';

export default function Contact() {
  const settings = useSiteSettings();

  useSeo({
    title: `Contact ${companyName(settings)} — Packaging Enquiries`,
    description:
      'Send a packaging requirement, bulk order or custom specification. Share what you need to pack and our team reviews the requirement for suitable sourcing options.',
    canonicalPath: '/contact',
  });

  return (
    <>
      <ContactHero />

      <section id="enquiry-form" className="scroll-mt-28 bg-background py-14 lg:scroll-mt-32 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
          <aside className="lg:col-span-5">
            <ContactPanel settings={settings} />
          </aside>
        </div>
      </section>

      <ContactProcess />
      <ContactFaq />
      <ContactCta settings={settings} />
    </>
  );
}