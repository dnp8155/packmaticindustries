import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Download, Menu, Search, X } from 'lucide-react';
import { getCategories } from '@/lib/catalog';
import { NAV_LINKS } from '@/lib/homeContent';
import { useSiteSettings } from '@/lib/settings';
import { addressLine, companyName, telLink, whatsappLink } from '@/lib/brand';
import BrandLogo from '@/components/site/BrandLogo';
import { cn } from '@/lib/utils';

/** Industrial navigation bar — technical, dark, always legible. */
export default function Header() {
  const settings = useSiteSettings();
  const location = useLocation();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState('');

  useEffect(() => {
    let alive = true;
    getCategories().then((rows) => alive && setCategories(rows || []));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const submitSearch = (event) => {
    event.preventDefault();
    const query = term.trim();
    setSearchOpen(false);
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : '/products');
    setTerm('');
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"
    >
      <div className="shell flex h-16 items-center justify-between gap-6 lg:h-[74px]">
        <Link to="/" className="flex items-center gap-3 text-foreground" aria-label={`${companyName(settings)} home`}>
          <BrandLogo settings={settings} className="h-11 w-11" iconClass="h-7 w-7" />
          <span className="h-10 w-[1.5px] bg-[#9CA3AF]" aria-hidden="true" />
          <span className="flex flex-col leading-none">
            <span className="font-['Oswald',sans-serif] text-[1.65rem] font-bold uppercase leading-[0.95] tracking-[0.03em] text-[#4E3629] dark:text-white">
              PACKMATIC
            </span>
            <span className="mt-[2px] font-['Oswald',sans-serif] text-[0.78rem] font-medium uppercase leading-none tracking-[0.31em] text-[#5C5C58] dark:text-white/75">
              INDUSTRIES
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) =>
            link.hasMenu ? (
              <div
                key={link.path}
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <Link
                  to={link.path}
                  className="flex items-center gap-1.5 px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                  <ChevronDown className={cn('h-3 w-3 transition-transform', productsOpen && 'rotate-180')} />
                </Link>
                {productsOpen && (
                  <div className="absolute left-0 top-full w-[680px] pt-3">
                    <div className="animate-fade-up border border-border bg-card p-3 shadow-panel">
                      <div className="grid grid-cols-2 gap-1">
                        {categories.map((category) => (
                          <Link
                            key={category.slug}
                            to={`/products/${category.slug}`}
                            className="px-3 py-2.5 transition-colors hover:bg-accent"
                          >
                            <span className="block font-display text-[0.95rem] font-medium text-foreground">
                              {category.name}
                            </span>
                            <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                              {category.applications?.slice(0, 3).join(' · ')}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link
                        to="/products"
                        className="mt-2 block bg-primary px-3 py-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-primary-foreground"
                      >
                        View the complete range ↗
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/Packmatic-Industries-Catalog.pdf"
            download="Packmatic-Industries-Catalog.pdf"
            className="hidden h-10 items-center gap-1.5 border border-border px-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground transition-colors hover:border-primary hover:text-primary md:inline-flex"
            aria-label="Download product catalog"
          >
            <Download className="h-3.5 w-3.5" />
            Catalog
          </a>
          <button
            type="button"
            onClick={() => setSearchOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label="Search products"
            aria-expanded={searchOpen}
          >
            <Search className="h-4 w-4" />
          </button>
          <Link to="/request-quote" className="btn-signal hidden !px-5 !py-2.5 sm:inline-flex">
            Request a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="grid h-10 w-10 place-items-center border border-border text-foreground lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-border bg-card">
          <form onSubmit={submitSearch} className="shell flex items-center gap-3 py-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              autoFocus
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Search boxes, cartons, mailers…"
              className="h-11 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              aria-label="Search products"
            />
            <button type="submit" className="btn-signal !px-5 !py-2.5">
              Search
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-void text-void-foreground lg:hidden">
          <div className="flex h-16 items-center justify-between px-5">
            <span className="font-display text-lg font-medium text-white">
              {companyName(settings)}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="grid h-10 w-10 place-items-center border border-white/20 text-white"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="px-5 pb-32 pt-2">
            <nav className="flex flex-col border-t border-white/10" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="border-b border-white/10 py-4 font-display text-[1.5rem] font-medium text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <p className="eyebrow mt-8 text-primary">Categories</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/products/${category.slug}`}
                  className="border border-white/18 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75"
                >
                  {category.name}
                </Link>
              ))}
            </div>

            <div className="mt-9 space-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
              {settings.phone && <p>{settings.phone}</p>}
              {settings.email && <p>{settings.email}</p>}
              {addressLine(settings) && <p>{addressLine(settings)}</p>}
            </div>
          </div>

          <div className="fixed inset-x-0 bottom-0 flex gap-2 border-t border-white/12 bg-void p-4">
            {whatsappLink(settings.whatsapp_number) && (
              <a
                href={whatsappLink(settings.whatsapp_number)}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost-light flex-1"
              >
                WhatsApp
              </a>
            )}
            <Link to="/request-quote" className="btn-signal flex-1">
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}