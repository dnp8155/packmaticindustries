import { APPLICATIONS } from '@/lib/industrial';
import { MEASUREMENT_UNITS } from '@/lib/homeContent';

/**
 * The custom packaging studio vocabulary.
 *
 * Every list here is a *decision the buyer is asked to make*, not a capability
 * claim. Options are either already published across the site (the board and
 * print vocabulary in `industrial.js`, the measurement units, the application
 * list) or a description of the requirement the buyer supplies. Where a choice
 * has an exact equivalent in the existing quotation form it is mapped to it;
 * where it does not, the exact wording is carried in the brief text so nothing
 * the buyer selected is lost. Nothing here prices, rates or certifies anything.
 */

export const STUDIO_STEPS = [
  { key: 'style', label: 'Choose your box' },
  { key: 'dimensions', label: 'Define dimensions' },
  { key: 'materials', label: 'Select materials' },
  { key: 'appearance', label: 'Configure appearance' },
  { key: 'quantity', label: 'Confirm quantity' },
  { key: 'review', label: 'Review and request quote' },
];

/**
 * Box styles. `category` links a style to a published catalogue category where
 * one genuinely exists; where it is null the style is only a description the
 * buyer supplies, and no category is claimed on their behalf.
 */
export const BOX_STYLES = [
  {
    key: 'rsc',
    label: 'Regular Slotted Carton (RSC)',
    glyph: 'corrugated',
    category: 'corrugated-boxes',
    note: 'The general-purpose shipping carton: four flaps meeting at the centre.',
  },
  {
    key: 'diecut',
    label: 'Die-Cut Box',
    glyph: 'custom',
    category: 'die-cut-custom-boxes',
    note: 'Cut and creased to a drawn shape rather than a standard slotted blank.',
  },
  {
    key: 'mailer',
    label: 'Mailer Box',
    glyph: 'mailer',
    category: 'mailer-boxes',
    note: 'A postal pack that folds around the product for direct despatch.',
  },
  {
    key: 'carton',
    label: 'Folding Carton',
    glyph: 'carton',
    category: 'printed-cartons',
    note: 'A lighter board carton for retail presentation and shelf presence.',
  },
  {
    key: 'rigid',
    label: 'Rigid Gift Box',
    glyph: 'rigid',
    category: 'premium-rigid-boxes',
    note: 'A stiff, wrapped box with a lid and base for presentation.',
  },
  {
    key: 'inserts',
    label: 'Box with Inserts',
    glyph: 'industrial',
    category: null,
    note: 'A box supplied with internal fitment, partitions or a cradle.',
  },
  {
    key: 'other',
    label: 'Other / Not Sure',
    glyph: 'industrial',
    category: null,
    note: 'Describe it in your own words — our team will work it out with you.',
  },
];

export const DIMENSION_BASIS = ['External dimensions', 'Internal dimensions'];

/** Board families. Plain descriptions of material, no performance claims. */
export const MATERIALS = [
  { key: 'kraft', label: 'Kraft board', glyph: 'kraft', note: 'Unbleached, natural brown liner board.' },
  { key: 'corrugated', label: 'Corrugated board', glyph: 'corrugated', note: 'Fluted medium between two liner sheets.' },
  { key: 'cartonboard', label: 'Folding carton board', glyph: 'carton', note: 'Light, smooth-surfaced carton board.' },
  { key: 'rigid', label: 'Rigid greyboard', glyph: 'rigid', note: 'Solid, stiff board, usually wrapped.' },
  { key: 'unsure', label: 'Not sure — recommend an option', glyph: 'industrial', note: 'We will advise once the product and handling are known.' },
];

/** Wall builds, taken from the published board reference used site-wide. */
export const WALL_BUILDS = [
  { key: 'single', label: 'Single wall', quoteValue: 'Standard', build: '2 liners · 1 fluted medium' },
  { key: 'double', label: 'Double wall', quoteValue: 'Heavy-duty', build: '3 liners · 2 fluted mediums' },
  { key: 'triple', label: 'Triple wall', quoteValue: 'Heavy-duty', build: '4 liners · 3 fluted mediums' },
  { key: 'unsure', label: 'Not sure — recommend an option', quoteValue: 'Not sure yet', build: 'Confirmed with you' },
];

/** Printing. `quoteValue` is the nearest existing option in the enquiry form. */
export const PRINTING_STUDIO = [
  { key: 'none', label: 'No printing', quoteValue: 'No Printing' },
  { key: 'single', label: 'Single-colour printing', quoteValue: 'One or More Colours' },
  { key: 'multi', label: 'Multi-colour printing', quoteValue: 'One or More Colours' },
  { key: 'full', label: 'Full-colour branding', quoteValue: 'Full Colour' },
  { key: 'unsure', label: 'Not sure', quoteValue: 'Need Advice' },
];

export const FINISHING_OPTIONS = [
  'No special finish',
  'Matte',
  'Gloss',
  'Lamination',
  'Custom finishing',
  'Other / Not sure',
];

export const QUANTITY_BASIS = ['One-time requirement', 'Recurring requirement'];

export const STUDIO_APPLICATIONS = APPLICATIONS;

export const UNITS = MEASUREMENT_UNITS;

const TO_MM = { mm: 1, cm: 10, inches: 25.4 };

const round = (value, places) => {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
};

/**
 * Converts an entered dimension between units. Switching the unit converts the
 * numbers the buyer already typed, so the size on screen never changes meaning.
 */
export function convertUnit(value, from, to) {
  const number = Number(value);
  if (!value || !Number.isFinite(number) || from === to) return value;
  const mm = number * (TO_MM[from] || 1);
  const converted = mm / (TO_MM[to] || 1);
  if (converted >= 100) return String(Math.round(converted));
  if (converted >= 10) return String(round(converted, 1));
  return String(round(converted, 2));
}

/** The nearest common equivalent, shown beside the entered figure. */
export function equivalentLabel(value, unit) {
  const number = Number(value);
  if (!value || !Number.isFinite(number) || number <= 0) return '';
  const other = unit === 'mm' ? 'inches' : unit === 'inches' ? 'mm' : 'mm';
  const converted = convertUnit(String(number), unit, other);
  return `≈ ${converted} ${other}`;
}

export const findStyle = (key) => BOX_STYLES.find((style) => style.key === key) || null;
export const findMaterial = (key) => MATERIALS.find((item) => item.key === key) || null;
export const findWall = (key) => WALL_BUILDS.find((item) => item.key === key) || null;
export const findPrinting = (key) => PRINTING_STUDIO.find((item) => item.key === key) || null;

/**
 * The structured brief. It carries the exact wording of every studio choice —
 * including the ones the enquiry form has no dedicated field for (finishing,
 * board specification, the precise print and wall selections) — so the team
 * receives the requirement the buyer actually configured.
 */
export function buildBrief(state) {
  const style = findStyle(state.style);
  const material = findMaterial(state.material);
  const wall = findWall(state.wall);
  const printing = findPrinting(state.printing);
  const size = [state.length, state.width, state.height].filter(Boolean).join(' × ');

  return [
    'Custom packaging studio brief',
    '',
    [
      style ? `Box style: ${style.label}` : '',
      size ? `Dimensions: ${size} ${state.unit} (${state.dimensionBasis.toLowerCase()})` : 'Dimensions: to be confirmed with our team',
      material ? `Material preference: ${material.label}` : '',
      wall ? `Wall construction: ${wall.label}` : '',
      state.gsm ? `Board specification: ${state.gsm}` : '',
      printing ? `Printing: ${printing.label}` : '',
      state.finishing ? `Finishing: ${state.finishing}` : '',
      state.quantityBasis ? `Quantity basis: ${state.quantityBasis}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
    '',
    [
      state.product ? `Product being packed: ${state.product}` : '',
      state.application ? `Intended application: ${state.application}` : '',
      state.handling ? `Fragility / handling: ${state.handling}` : '',
      state.inserts ? `Insert requirements: ${state.inserts}` : '',
      state.supplyNotes ? `Delivery or supply notes: ${state.supplyNotes}` : '',
    ]
      .filter(Boolean)
      .join('\n'),
  ]
    .join('\n')
    .trim();
}

/**
 * Builds the parameters the existing quotation form reads. Choices without a
 * dedicated field there are preserved inside the brief text rather than dropped.
 */
export function buildStudioParams(state, categories = []) {
  const style = findStyle(state.style);
  const material = findMaterial(state.material);
  const wall = findWall(state.wall);
  const printing = findPrinting(state.printing);

  const params = new URLSearchParams();
  const linked = style?.category ? categories.find((category) => category.slug === style.category) : null;
  if (linked) params.set('category', linked.name);

  if (style) params.set('box_type', style.label);
  if (state.length) params.set('length', state.length);
  if (state.width) params.set('width', state.width);
  if (state.height) params.set('height', state.height);
  params.set('unit', state.unit);
  if (material && material.key !== 'unsure') params.set('material', material.label);
  if (wall) params.set('strength', wall.quoteValue);
  if (printing) params.set('printing', printing.quoteValue);
  if (state.quantity) params.set('quantity', state.quantity);
  if (state.application) params.set('intended_use', state.application);
  if (state.deliveryLocation) params.set('delivery_location', state.deliveryLocation);
  if (state.attachmentUri) params.set('attachment_uri', state.attachmentUri);
  if (state.attachmentName) params.set('attachment_name', state.attachmentName);

  params.set('requirements', buildBrief(state));
  params.set('name', state.name);
  if (state.company) params.set('company', state.company);
  params.set('email', state.email);
  params.set('phone', state.phone);
  params.set('source', 'custom-packaging-studio');
  return params;
}

/**
 * Dimensions are optional, but a partially filled set is not usable — and a
 * value that cannot be a real measurement is caught before it reaches the team.
 */
export function validateDimensions(state) {
  const entered = ['length', 'width', 'height'].filter((key) => String(state[key] ?? '').trim());
  if (entered.length === 0) return null;
  if (entered.length < 3) return 'Give all three dimensions, or leave them all blank and we will confirm the size with you.';
  const invalid = entered.find((key) => {
    const value = Number(state[key]);
    return !Number.isFinite(value) || value <= 0;
  });
  if (invalid) return 'Dimensions must be a positive number.';
  return null;
}