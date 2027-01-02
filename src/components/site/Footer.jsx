import { Link } from 'react-router-dom';
import { Download, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getCategories, getIndustries } from '@/lib/catalog';
import { useSiteSettings } from '@/lib/settings';
import { addressLine, companyName, telLink } from '@/lib/brand';
import BrandLogo from '@/components/site/BrandLogo';
import WhatsAppButton from '@/components/site/WhatsAppButton';

export default function Footer() {
  const settings = useSiteSettings();
  const [categories, setCategories] = useState([]);
  const [industries, setIndustries] = useState([]);

  useEffect(() => {
    let alive = true;
    Promise.all([getCategories(), getIndustries()]).then(([cats, inds]) => {
      if (!alive) return;
      setCategories(cats || []);
      setIndustries(inds || []);
    });
    return () => {
      alive = false;
    };
  }, []);

  const socials = [
    { label: 'LinkedIn', href: settings.social_linkedin },
    { label: 'Instagram', href: settings.social_instagram },
    { label: 'Facebook', href: settings.social_facebook },
    { label: 'X', href: settings.social_x },
  ].filter((item) => item.href);

  return (
    <footer className="surface-obsidian text-void-foreground">
      <div className="shell grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <BrandLogo settings={settings} className="h-12 w-12" iconClass="h-7 w-7" />
            <span className="h-11 w-[1.5px] bg-white/35" aria-hidden="true" />
            <span className="flex flex-col leading-none">
              <span className="font-['Oswald',sans-serif] text-[1.8rem] font-bold uppercase leading-[0.95] tracking-[0.03em] text-white">
                PACKMATIC
              </span>
              <span className="mt-[3px] font-['Oswald',sans-serif] text-[0.82rem] font-medium uppercase leading-none tracking-[0.31em] text-white/80">
                INDUSTRIES
              </span>
            </span>
          </div>
          <p className="mt-6 max-w-sm text-[13.5px] leading-relaxed text-white/60">
            Industrial packaging supply for businesses that pack, ship and scale. We help you define suitable formats,
            confirm your specifications in writing and put a dependable supply plan in place.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <WhatsAppButton
              settings={settings}
              variant="outline"
              label="WhatsApp enquiry"
              message={`Hello ${companyName(settings)}, I would like to enquire about packaging.`}
            />
            <Link to="/request-quote" className="btn-signal">
              Request a Quote
            </Link>
            <a
              href="/Packmatic-Industries-Catalog.pdf"
              download="Packmatic-Industries-Catalog.pdf"
              className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white transition-colors hover:border-primary hover:text-primary"
            >
              <Download className="h-3.5 w-3.5" />
              Download Catalog
            </a>
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Packaging Categories</p>
          <ul className="mt-5 space-y-3">
            {categories.slice(0, 7).map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/products/${category.slug}`}
                  className="font-display text-[0.85rem] font-medium uppercase tracking-[0.06em] text-white/75 transition-colors hover:text-primary"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/products" className="link-arrow">
                All products ↗
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Industries</p>
          <ul className="mt-5 space-y-3">
            {industries.slice(0, 6).map((industry) => (
              <li key={industry.slug}>
                <Link
                  to={`/industries#${industry.slug}`}
                  className="text-[13px] text-white/70 transition-colors hover:text-primary"
                >
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Company</p>
          <ul className="mt-5 space-y-3">
            {[
              { label: 'About Us', to: '/about' },
              { label: 'Custom Packaging', to: '/custom-packaging' },
              { label: 'Contact Us', to: '/contact' },
              { label: 'Request a Quote', to: '/request-quote' },
              { label: 'FAQ', to: '/faq' },
              { label: 'Privacy Policy', to: '/privacy-policy' },
              { label: 'Terms & Conditions', to: '/terms' },
            ].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-[13px] text-white/70 transition-colors hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-7 space-y-3 text-[13px] text-white/70">
            {settings.phone && (
              <a href={telLink(settings.phone)} className="flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4 shrink-0" /> {settings.phone}
              </a>
            )}
            {settings.email && (
              <a href={`mailto:${settings.email}`} className="flex items-center gap-2 hover:text-primary">
                <Mail className="h-4 w-4 shrink-0" /> {settings.email}
              </a>
            )}
            {addressLine(settings) && (
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> <span>{addressLine(settings)}</span>
              </p>
            )}
          </div>

          {socials.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/18 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:border-primary hover:text-primary"
                >
                  {social.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-6 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {companyName(settings)}. All rights reserved.
          </p>
          <p>
            Powered By{' '}
            <a
              href="https://www.brightlooptechnology.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#00E5B8] via-[#00A8FF] to-[#FFB020] bg-clip-text font-display text-[11px] font-bold tracking-[0.08em] text-transparent transition-opacity hover:opacity-80"
            >
              BrightLoop Technology
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}