import AboutHero from '@/components/about/AboutHero';
import SourcingRole from '@/components/about/SourcingRole';
import CapabilityGrid from '@/components/about/CapabilityGrid';
import SourcingProcess from '@/components/about/SourcingProcess';
import WhyPackmatics from '@/components/about/WhyPackmatics';
import ProductFormats from '@/components/about/ProductFormats';
import SpecificationDetails from '@/components/about/SpecificationDetails';
import AboutCta from '@/components/about/AboutCta';
import { companyName } from '@/lib/brand';
import { useSeo, useSiteSettings } from '@/lib/settings';

/**
 * About — the sourcing partner page. Each section is its own component; the
 * page only sequences them. Formats come from the live catalogue, and every
 * action leads into the existing enquiry or catalogue flow.
 */
export default function About() {
  const settings = useSiteSettings();
  const name = companyName(settings);

  useSeo({
    title: `About ${name} — Industrial Packaging Partner`,
    description: `${name} supplies industrial and custom packaging: requirement review, specification coordination, quotation and bulk or repeat supply across corrugated, printed, mailer and rigid formats.`,
    canonicalPath: '/about',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name,
      description:
        'Industrial packaging supply coordinating formats, specifications and quotations for businesses.',
      url: 'https://pack-source-flow.base44.app/about',
    },
  });

  return (
    <>
      <AboutHero />
      <SourcingRole />
      <CapabilityGrid />
      <SourcingProcess />
      <WhyPackmatics />
      <ProductFormats />
      <SpecificationDetails />
      <AboutCta />
    </>
  );
}