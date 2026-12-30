import LegalPage from '@/components/site/LegalPage';
import { useSeo } from '@/lib/settings';

export default function Terms() {
  useSeo({ title: 'Terms & Conditions', description: 'The basis on which packaging sourcing, quotation and supply information is provided through this website.', canonicalPath: '/terms' });
  return <LegalPage kind="terms" />;
}