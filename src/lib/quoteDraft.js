import { DEFAULT_COUNTRY } from '@/lib/quoteOptions';

/**
 * Session draft for the quotation wizard. Scoped to the browser tab and to the
 * signed-in user, so a refresh never loses a long specification and one user's
 * draft is never restored into another's session. Cleared once the enquiry is
 * safely stored.
 */
const PREFIX = 'packmatics.quoteDraft';

export function draftKey(userId) {
  return `${PREFIX}.${userId || 'guest'}`;
}

export function readDraft(userId) {
  try {
    const raw = window.sessionStorage.getItem(draftKey(userId));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && parsed.form ? parsed : null;
  } catch (error) {
    return null;
  }
}

export function writeDraft(userId, form, step) {
  try {
    window.sessionStorage.setItem(draftKey(userId), JSON.stringify({ form, step }));
  } catch (error) {
    // A full or unavailable session store must never block the form.
  }
}

export function clearDraft(userId) {
  try {
    window.sessionStorage.removeItem(draftKey(userId));
  } catch (error) {
    // Ignored — the draft is best-effort.
  }
}

export const EMPTY_FORM = {
  // 01 — contact
  customer_name: '',
  company_name: '',
  email: '',
  phone: '',
  whatsapp_number: '',
  whatsapp_same: false,
  city: '',
  state: '',
  country: DEFAULT_COUNTRY,
  // 02 — packaging specification
  enquiry_type: 'Product pricing',
  category_slug: '',
  category_name: '',
  product_slug: '',
  product_name: '',
  box_style: '',
  dimension_type: 'Not sure',
  length: '',
  width: '',
  height: '',
  unit: 'mm',
  material: '',
  ply: '',
  gsm: '',
  strength: '',
  printing: '',
  finishing: '',
  quantity: '',
  quantity_unit: 'Boxes',
  supply_frequency: 'One-time',
  repeat_frequency: '',
  repeat_volume: '',
  packed_product: '',
  application: '',
  handling: '',
  inserts: '',
  branding: '',
  notes: '',
  need_advice: false,
  attachment_uri: '',
  attachment_name: '',
  // 03 — delivery & supply
  delivery_country: DEFAULT_COUNTRY,
  delivery_state: '',
  delivery_city: '',
  delivery_postal: '',
  delivery_address: '',
  required_date: '',
  preferred_contact: 'Email',
  delivery_notes: '',
  // 04 — review
  consent: false,
};