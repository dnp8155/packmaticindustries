import LegalPage from '@/components/site/LegalPage';
import { useSeo } from '@/lib/settings';

export default function Privacy() {
  useSeo({ title: 'Privacy Policy', description: 'How enquiry, contact and quotation information submitted through this website is handled.', canonicalPath: '/privacy-policy' });
  return <LegalPage kind="privacy" />;
}