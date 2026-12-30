import Hero from '@/components/home/Hero';
import MaterialLab from '@/components/home/MaterialLab';
import ProductWall from '@/components/home/ProductWall';
import TechnicalRegister from '@/components/home/TechnicalRegister';
import StructuralAnatomy from '@/components/home/StructuralAnatomy';
import Configurator from '@/components/home/Configurator';
import IndustriesPanels from '@/components/home/IndustriesPanels';
import CustomSolutions from '@/components/home/CustomSolutions';
import Process from '@/components/home/Process';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import CompanyTrust from '@/components/home/CompanyTrust';
import FaqPreview from '@/components/home/FaqPreview';
import EnquirySection from '@/components/home/EnquirySection';
import { addressLine, companyName } from '@/lib/brand';
import { useSeo, useSiteSettings } from '@/lib/settings';

export default function Home() {
  const settings = useSiteSettings();

  useSeo({
    title: settings.seo_title,
    description: settings.seo_description,
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: companyName(settings),
          url: window.location.origin,
          email: settings.email || undefined,
          telephone: settings.phone || undefined,
          address: addressLine(settings)
            ? {
                '@type': 'PostalAddress',
                streetAddress: [settings.address_line1, settings.address_line2].filter(Boolean).join(', ') || undefined,
                addressLocality: settings.city || undefined,
                addressRegion: settings.state || undefined,
                addressCountry: settings.country || undefined,
              }
            : undefined,
        },
        {
          '@type': 'WebSite',
          name: companyName(settings),
          url: window.location.origin,
        },
      ],
    },
  });

  return (
    <>
      <Hero />
      <MaterialLab />
      <ProductWall />
      <TechnicalRegister />
      <StructuralAnatomy />
      <Configurator />
      <IndustriesPanels />
      <CustomSolutions />
      <Process />
      <WhyChooseUs />
      <CompanyTrust />
      <FaqPreview />
      <EnquirySection />
    </>
  );
}