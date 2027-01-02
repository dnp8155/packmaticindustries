/**
 * Brand defaults. Every value here is editable from the admin dashboard
 * (Settings → Company, Contact & Content) — nothing is hardcoded into pages.
 * Contact details are intentionally blank until the business fills them in.
 */
export const DEFAULT_SETTINGS = {
  company_name: 'Packmatic Industries',
  logo_url: '/logo.png',
  tagline: 'Industrial Packaging Partner',
  phone: '+91 99134 69404',
  email: 'packmaticindustries@gmail.com',
  whatsapp_number: '919913469404',
  address_line1: 'A-303, Third Floor, Sidhharth Annexe 4',
  address_line2: 'Near Sama Canal, Opp. Siddheshwar Havelock, Sama-Savli Road',
  city: 'Vadodara',
  state: 'Gujarat-390008',
  country: 'India',
  map_embed_url: '',
  social_linkedin: '',
  social_instagram: '',
  social_facebook: '',
  social_x: '',
  primary_color: '#B88B4A',
  ink_color: '#4E3629',
  hero_eyebrow: 'YOUR COMPLETE PACKAGING SOURCING PARTNER',
  hero_headline: 'Packaging That Moves Your Business Forward.',
  hero_subtext:
    'From everyday shipping boxes to premium custom packaging, discover packaging solutions tailored to your product, specifications and business requirements.',
  seo_title: 'Packaging & Box Supplier for Businesses',
  seo_description:
    'Bulk corrugated boxes, printed cartons, mailer boxes and custom packaging for manufacturers, brands, retailers and exporters. Share your requirement for a quotation.',
  privacy_content: '',
  terms_content: '',
};

export function companyName(settings) {
  return (settings && settings.company_name) || DEFAULT_SETTINGS.company_name;
}

export function whatsappLink(number, message) {
  const digits = String(number || '').replace(/[^\d]/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink(number) {
  const cleaned = String(number || '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

export function addressLine(settings) {
  if (!settings) return '';
  return [settings.address_line1, settings.address_line2, settings.city, settings.state, settings.country]
    .filter(Boolean)
    .join(', ');
}

export function hexToHslChannels(hex) {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
  if (!match) return null;
  const int = parseInt(match[1], 16);
  const r = ((int >> 16) & 255) / 255;
  const g = ((int >> 8) & 255) / 255;
  const b = (int & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function makeReferenceNumber() {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `PKG-${stamp}-${random}`;
}