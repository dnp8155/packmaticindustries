import {
  CUSTOM_OPEN_BOX_IMAGE,
  DARK_SHOWCASE_IMAGE,
  SOURCING_IMAGE,
  TECHNICAL_FLOOR_IMAGE,
  TECHNICAL_STACK_IMAGE,
} from '@/lib/catalog';

/**
 * The editorial layer for the industries experience.
 *
 * Everything here describes the *process* of specifying a pack — what has to be
 * decided, measured and confirmed — and never a capability, certification,
 * performance or compliance claim. Sector-specific requirements live on the
 * Industry records and are presented to the visitor as points to confirm with
 * our team, not as assertions about what any format does.
 */

export const INDUSTRY_EDITORIAL = {
  'food-beverage': {
    headline: 'Packaging that presents and protects.',
    cta: 'Explore food packaging',
    ctaHref: '/products/food-bakery-boxes',
    considerations: ['Product dimensions', 'Handling and transport', 'Printing and presentation', 'Material selection'],
    confirm:
      'Food-contact suitability is assessed against your specific product, filling temperature and destination, and confirmed in writing before supply.',
    focus: ['format', 'dimensions', 'material', 'printing'],
  },
  'ecommerce-d2c': {
    headline: 'Built for the journey.',
    cta: 'Explore shipping solutions',
    ctaHref: '/products/ecommerce-shipping-boxes',
    considerations: [
      'Product fit',
      'Transit protection requirements',
      'Insert options',
      'Branded presentation',
      'Order quantities',
    ],
    confirm:
      'Transit protection is confirmed against your product, packed weight and delivery route — not assumed from the box format alone.',
    focus: ['dimensions', 'construction', 'inserts', 'quantity'],
  },
  'agriculture-seeds': {
    headline: 'Ready for the supply chain.',
    cta: 'Explore agricultural packaging',
    ctaHref: '/products/corrugated-boxes',
    considerations: [
      'Product identification',
      'Handling and storage requirements',
      'Dimensions and stacking considerations',
      'Printed information',
    ],
    confirm:
      'Moisture performance, barrier properties and preservation characteristics are not claimed for any format. They are confirmed only where the specified product supports them.',
    focus: ['dimensions', 'construction', 'printing', 'quantity'],
  },
  fmcg: {
    headline: 'Designed for product movement.',
    cta: 'Explore FMCG packaging',
    ctaHref: '/products/printed-cartons',
    considerations: [
      'Product presentation',
      'Carton dimensions',
      'Printing requirements',
      'Bulk sourcing',
      'Recurring order coordination',
    ],
    confirm:
      'Print consistency across repeat runs is confirmed against the approved sample and colour reference before a production order is placed.',
    focus: ['format', 'dimensions', 'printing', 'quantity'],
  },
  pharmaceuticals: {
    headline: 'Precision in every specification.',
    cta: 'Discuss pharmaceutical packaging',
    ctaHref: '/products/pharmaceutical-packaging',
    considerations: [
      'Dimensional accuracy requirements',
      'Printed information',
      'Batch or product identification',
      'Carton construction',
      'Buyer-specified documentation',
    ],
    confirm:
      'No regulatory approval, pharmacopoeial compliance or certified manufacturing status is implied. Dimensional tolerances and artwork are confirmed against the specification you issue.',
    focus: ['dimensions', 'printing', 'finishing'],
  },
  'cosmetics-personal-care': {
    headline: 'Where structure meets presentation.',
    cta: 'Explore premium packaging',
    ctaHref: '/products/premium-rigid-boxes',
    considerations: ['Visual presentation', 'Finishing options', 'Product fit', 'Custom dimensions', 'Branding requirements'],
    confirm:
      'Finish samples and material references are approved before a run. Surface performance claims are made only where the selected material is verified for the application.',
    focus: ['format', 'finishing', 'inserts', 'dimensions'],
  },
  electronics: {
    headline: 'Packaging with a purpose.',
    cta: 'Discuss electronics packaging',
    ctaHref: '/products/die-cut-custom-boxes',
    considerations: [
      'Product dimensions',
      'Insert and partition requirements',
      'Transit protection considerations',
      'Material and structural selection',
    ],
    confirm:
      'Anti-static performance, tested shock resistance and drop-test ratings are not claimed. Protection is confirmed against the product, packed weight and route you specify.',
    focus: ['dimensions', 'inserts', 'construction'],
  },
  manufacturing: {
    headline: 'Made to fit industrial requirements.',
    cta: 'Explore industrial cartons',
    ctaHref: '/products/industrial-packaging-boxes',
    considerations: [
      'Component dimensions',
      'Load and handling requirements',
      'Packaging quantity',
      'Warehouse and transit requirements',
      'Custom construction',
    ],
    confirm:
      'Board grade and wall build are selected against your component weight and handling method, then confirmed on the specification sheet before supply.',
    focus: ['dimensions', 'construction', 'quantity'],
  },
  'retail-gifts': {
    headline: 'Make the first impression count.',
    cta: 'Explore retail packaging',
    ctaHref: '/products/gift-boxes',
    considerations: ['Presentation', 'Box format', 'Printing and finishing', 'Inserts', 'Custom dimensions'],
    confirm:
      'Retail presentation is approved from a physical sample before the production run, so the format and finish are signed off against your artwork.',
    focus: ['format', 'printing', 'finishing', 'inserts'],
  },
  'industrial-supply': {
    headline: 'Packaging for demanding applications.',
    cta: 'Discuss industrial requirements',
    ctaHref: '/products/industrial-packaging-boxes',
    considerations: [
      'Product dimensions',
      'Handling conditions',
      'Packaging construction',
      'Shipping and storage requirements',
      'Volume requirements',
    ],
    confirm:
      'Strength ratings, load certifications and export compliance are not claimed for any format. Construction is specified against your load, handling method and route, and confirmed in writing.',
    focus: ['dimensions', 'construction', 'quantity'],
  },
};

/** Used for an industry added through the admin that carries no editorial entry. */
const FALLBACK_EDITORIAL = {
  headline: '',
  cta: 'Request a quote',
  ctaHref: '/request-quote',
  considerations: ['Product dimensions', 'Handling and transport', 'Printing requirements', 'Material selection'],
  confirm:
    'Requirements are confirmed against your specific product, volume and destination before any specification is issued.',
  focus: ['dimensions', 'material', 'printing', 'quantity'],
};

export function editorialFor(slug) {
  return INDUSTRY_EDITORIAL[slug] || FALLBACK_EDITORIAL;
}

/** The category records an industry recommends, resolved by name. */
export function resolveRecommended(industry, categories = []) {
  const byName = new Map(categories.map((category) => [category.name, category]));
  return (industry?.recommended || []).map((name) => byName.get(name)).filter(Boolean);
}

/** The same list as slugs, for querying the catalogue. */
export function recommendedSlugs(industry, categories = []) {
  return resolveRecommended(industry, categories).map((category) => category.slug);
}

/**
 * The specification categories a brief has to settle. Presented as the
 * questions a buyer answers, never as recommended values.
 */
export const SPEC_CATEGORIES = [
  { key: 'format', label: 'Box format', question: 'RSC, mailer, lid and base, sleeve, die-cut or tray?' },
  { key: 'dimensions', label: 'Length, width, height', question: 'Internal or external, and in which unit?' },
  { key: 'material', label: 'Material', question: 'Kraft, duplex, FBB, corrugated or rigid greyboard?' },
  { key: 'construction', label: 'Ply or wall construction', question: 'Single, double or triple wall — or need advice?' },
  { key: 'printing', label: 'Printing', question: 'Unprinted, single colour, multi-colour or full colour?' },
  { key: 'inserts', label: 'Inserts and partitions', question: 'Does the product need internal fitment or dividers?' },
  { key: 'finishing', label: 'Finishing', question: 'Matte, gloss, lamination, foil or embossing?' },
  { key: 'quantity', label: 'Order quantity', question: 'First run, repeat volume and delivery schedule?' },
];

/** Editorial panels for the application section — no client stories, no outcomes. */
export const APPLICATION_PANELS = [
  {
    label: 'Product presentation',
    title: 'How the pack is opened',
    body: 'Presentation decides the format, the surface and the finish long before it decides the price. Bring the product and we work back from how it should be presented.',
    image: CUSTOM_OPEN_BOX_IMAGE,
    to: '/products/premium-rigid-boxes',
    linkLabel: 'Premium rigid boxes',
  },
  {
    label: 'Shipping and distribution',
    title: 'What the pack has to survive',
    body: 'Packed weight, stacking and the number of handling points set the board grade and the wall build. These are the inputs we confirm before specifying.',
    image: TECHNICAL_FLOOR_IMAGE,
    to: '/products/ecommerce-shipping-boxes',
    linkLabel: 'Shipping boxes',
  },
  {
    label: 'Storage and handling',
    title: 'How it is stacked and stored',
    body: 'Warehouse stacking and storage duration shape the construction and the closure. Tell us how the pallet is built and we specify against it.',
    image: TECHNICAL_STACK_IMAGE,
    to: '/products/industrial-packaging-boxes',
    linkLabel: 'Industrial cartons',
  },
  {
    label: 'Industrial components',
    title: 'What has to be held in place',
    body: 'Partitions, cradles and die-cut inserts hold components through transit. Fitment is drawn against the component drawing you supply.',
    image: SOURCING_IMAGE,
    to: '/products/die-cut-custom-boxes',
    linkLabel: 'Die-cut and custom',
  },
  {
    label: 'Retail display',
    title: 'How it sits on the shelf',
    body: 'Shelf presence, facing size and print hierarchy are settled before artwork is released, so the format and the print work together.',
    image: DARK_SHOWCASE_IMAGE,
    to: '/products/gift-boxes',
    linkLabel: 'Gift boxes',
  },
];