/**
 * Quotation vocabulary.
 *
 * Enquiry types, box styles, printing and finishing are the business's configured
 * options. Board material and construction are NOT listed here — they are read
 * from the live catalogue at runtime, so the form never offers a specification
 * that no published product actually carries.
 */

export const STEP_TITLES = ['Your details', 'Packaging required', 'Delivery & supply', 'Review & submit'];

export const ENQUIRY_TYPES = [
  'Product pricing',
  'Bulk packaging requirement',
  'Custom packaging',
  'Repeat supply',
  'General packaging enquiry',
];

const GENERAL_STYLES = [
  'Regular slotted carton',
  'Die-cut box',
  'Mailer box',
  'Folding carton',
  'Rigid box',
  'Box with insert',
];

/** Styles genuinely produced in each catalogue category, plus an open option. */
const STYLES_BY_CATEGORY = {
  'corrugated-boxes': ['Regular slotted carton', 'Die-cut box', 'Box with insert'],
  'printed-cartons': ['Folding carton', 'Die-cut box', 'Box with insert'],
  'kraft-boxes': ['Folding carton', 'Die-cut box', 'Box with insert'],
  'ecommerce-shipping-boxes': ['Mailer box', 'Regular slotted carton', 'Box with insert', 'Die-cut box'],
  'mailer-boxes': ['Mailer box', 'Die-cut box'],
  'food-bakery-boxes': ['Die-cut box', 'Folding carton', 'Box with insert'],
  'pizza-takeaway-boxes': ['Die-cut box', 'Folding carton'],
  'pharmaceutical-packaging': ['Folding carton', 'Box with insert', 'Die-cut box'],
  'premium-rigid-boxes': ['Rigid box', 'Box with insert'],
  'gift-boxes': ['Rigid box', 'Box with insert'],
  'industrial-packaging-boxes': ['Regular slotted carton', 'Die-cut box'],
  'die-cut-custom-boxes': ['Die-cut box', 'Box with insert', 'Regular slotted carton'],
};

export function boxStylesFor(categorySlug) {
  const styles = STYLES_BY_CATEGORY[categorySlug] || GENERAL_STYLES;
  return [...styles, 'Other / Not sure'];
}

export const DIMENSION_TYPES = ['Internal', 'External', 'Not sure'];
export const QUANTITY_UNITS = ['Boxes', 'Pieces', 'Cases', 'Pallets'];
export const SUPPLY_FREQUENCIES = ['One-time', 'Recurring'];
export const REPEAT_FREQUENCIES = ['Monthly', 'Quarterly', 'Half-yearly', 'Annually', 'Not sure'];
export const PRINTING_CHOICES = [
  'No printing',
  'Single-colour printing',
  'Multi-colour printing',
  'Full-colour branding',
  'Not sure',
];
export const FINISHING_CHOICES = [
  'No special finishing',
  'Matte',
  'Gloss',
  'Lamination',
  'Custom finishing',
  'Not sure',
];
export const STRENGTH_CHOICES = ['Standard', 'Heavy-duty', 'Custom specification', 'Not sure'];
export const APPLICATIONS = [
  'Shipping / transit',
  'Storage',
  'Retail display',
  'Food delivery',
  'Product presentation',
  'Industrial / heavy duty',
  'Other',
];
export const COMMUNICATION_METHODS = ['Email', 'Phone call', 'WhatsApp'];
export const DEFAULT_COUNTRY = 'India';

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];

/** Millimetres per unit — used when a buyer confirms a measurement conversion. */
export const UNIT_FACTORS = { mm: 1, cm: 10, inches: 25.4 };

/** Converts a single dimension between units, rounded to a readable precision. */
export function convertUnit(value, from, to) {
  const number = Number(value);
  if (!value || Number.isNaN(number)) return value;
  const inMillimetres = number * (UNIT_FACTORS[from] || 1);
  const converted = inMillimetres / (UNIT_FACTORS[to] || 1);
  return String(Math.round(converted * 100) / 100);
}

/**
 * A select never silently drops a value that arrived from a catalogue link or a
 * configurator: an option the list does not already carry is shown as its own
 * entry rather than being discarded.
 */
export function withCurrent(list, value) {
  if (!value) return list;
  return list.includes(value) ? list : [value, ...list];
}

/** Legacy configurator values, mapped onto the current quotation vocabulary. */
export const STRENGTH_PREFILL = { 'Not sure yet': 'Not sure' };

export const PRINTING_PREFILL = {
  'No Printing': 'No printing',
  'One or More Colours': 'Multi-colour printing',
  'Full Colour': 'Full-colour branding',
  'Need Advice': 'Not sure',
};

export const PROCESS_OUTLINE = [
  'Requirement review',
  'Available options identified',
  'Quotation and next steps',
];

/** Contextual help shown beside the active step. */
export const ASSISTANCE = [
  {
    title: 'What we need',
    body: 'Your business contact information so our team can respond to your enquiry.',
    points: ['Name, business email and a contactable phone number.', 'Company and location details help us route the enquiry.'],
  },
  {
    title: 'Help with specifications',
    body: 'Not sure about dimensions, material or box style? Share the information you have and request assistance.',
    points: [
      'Only the packaging category and quantity are needed to begin.',
      'Anything left open is reviewed with you before a quotation is issued.',
    ],
  },
  {
    title: 'Supply planning',
    body: 'Your delivery destination and estimated quantity help us understand the requirement.',
    points: [
      'A city and state are enough for an initial quotation.',
      'A full street address is not needed at this stage.',
    ],
  },
  {
    title: 'Review your request',
    body: 'Check all specifications and contact details before submitting.',
    points: ['Use Edit on any section to change it without losing the rest.', 'Nothing is sent until you submit.'],
  },
];