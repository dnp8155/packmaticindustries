import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import { ContactDock } from '@/components/site/WhatsAppButton';
import { useSiteSettings } from '@/lib/settings';
import { hexToHslChannels } from '@/lib/brand';

export default function SiteLayout() {
  const settings = useSiteSettings();
  const location = useLocation();

  useEffect(() => {
    const accent = hexToHslChannels(settings.primary_color);
    const ink = hexToHslChannels(settings.ink_color);
    const root = document.documentElement;
    if (accent) root.style.setProperty('--primary', accent);
    if (ink) root.style.setProperty('--foreground', ink);
    return () => {
      root.style.removeProperty('--primary');
      root.style.removeProperty('--foreground');
    };
  }, [settings.primary_color, settings.ink_color]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const title = settings.seo_title ? `${settings.company_name} — ${settings.seo_title}` : settings.company_name;
    if (!document.title || document.title === '') document.title = title;
  }, [settings]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pb-20 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <ContactDock settings={settings} />
    </div>
  );
}