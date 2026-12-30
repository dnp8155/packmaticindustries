/**
 * Industrial section copy — the structural marketing content for the redesigned
 * public experience. Labels and capability statements only: no metrics,
 * certifications or client claims are invented here.
 */

export const PROOF_ITEMS = [
  { index: '01', label: 'Corrugated Systems' },
  { index: '02', label: 'Custom Cartons' },
  { index: '03', label: 'Protective Packaging' },
  { index: '04', label: 'Bulk Sourcing' },
  { index: '05', label: 'Specialty Boxes' },
];

export const HERO_ANNOTATIONS = [
  { label: 'Structural Integrity', x: 12, y: 26 },
  { label: 'Custom Dimensions', x: 74, y: 18 },
  { label: 'Material Selection', x: 8, y: 66 },
  { label: 'Bulk Supply', x: 78, y: 72 },
];

export const ANATOMY_LAYERS = [
  { code: 'L1', label: 'Outer liner', note: 'Printed or plain facing board' },
  { code: 'L2', label: 'Fluted medium', note: 'Corrugated flute profile' },
  { code: 'L3', label: 'Inner liner', note: 'Product-facing surface' },
  { code: 'L4', label: 'Folded panels', note: 'Side walls and seams' },
  { code: 'L5', label: 'Structural flaps', note: 'Closure and stacking' },
];

export const ANATOMY_CHIPS = ['Material', 'Ply / Wall Type', 'Dimensions', 'Printing', 'Application'];

export const BOX_CONSTRUCTIONS = ['Corrugated', 'Folding Carton', 'Mailer', 'Rigid Box', 'Die-Cut', 'Custom'];

export const MATERIAL_REQUIREMENTS = [
  { label: 'Standard', quoteValue: 'Standard' },
  { label: 'Heavy Duty', quoteValue: 'Heavy-duty' },
  { label: 'Custom', quoteValue: 'Custom specification' },
  { label: 'Need Recommendation', quoteValue: 'Not sure yet' },
];

export const PRINTING_REQUIREMENTS = [
  { label: 'Unprinted', quoteValue: 'No Printing' },
  { label: 'Single Colour', quoteValue: 'One or More Colours' },
  { label: 'Multi-Colour', quoteValue: 'Full Colour' },
  { label: 'Need Recommendation', quoteValue: 'Need Advice' },
];

export const APPLICATIONS = [
  'Shipping',
  'Storage',
  'Retail',
  'Food Packaging',
  'Product Protection',
  'Other',
];

/**
 * Supply register — the standard specification vocabulary quoted across the
 * site (configurator options and the hero register), set out as one ledger.
 */
export const SPEC_REGISTER = [
  { label: 'Formats', values: BOX_CONSTRUCTIONS },
  { label: 'Board & liner', values: ['Kraft', 'Duplex', 'Virgin'] },
  { label: 'Wall / ply', values: ['3 ply', '5 ply', '7 ply'] },
  { label: 'Printing', values: ['Unprinted', 'Single colour', 'Multi-colour'] },
  { label: 'Applications', values: APPLICATIONS },
];

/** Glyph variant used for each construction in the configurator preview. */
export const CONSTRUCTION_GLYPH = {
  Corrugated: 'corrugated',
  'Folding Carton': 'carton',
  Mailer: 'mailer',
  'Rigid Box': 'rigid',
  'Die-Cut': 'custom',
  Custom: 'industrial',
};

export const ENQUIRY_PRODUCT_TYPES = [
  'Corrugated Boxes',
  'Printed Cartons',
  'Mailer Boxes',
  'Food Packaging',
  'Premium Rigid Boxes',
  'Industrial Cartons',
  'Die-Cut Structures',
  'Not sure — need advice',
];

export const ENQUIRY_INDUSTRIES = [
  'Food & Beverage',
  'Agriculture & Seeds',
  'E-commerce & D2C',
  'FMCG & Retail',
  'Industrial Components',
  'Electronics',
  'Cosmetics',
  'Pharmaceuticals',
  'Other',
];

/* ---- Board construction reference ---------------------------------------
   The wall builds and flute profiles below are the published industry
   vocabulary, not figures taken from any one supplier's stock. They are
   presented as reference: the build that goes into a quotation is confirmed
   against the requirement and issued on the specification sheet. */

/** Wall builds — how many liners and fluted mediums make up the board. */
export const BOARD_PROFILES = [
  { code: 'SW', label: 'Single wall', build: '2 liners · 1 fluted medium', flutes: 'B · C · E' },
  { code: 'DW', label: 'Double wall', build: '3 liners · 2 fluted mediums', flutes: 'BC · EB' },
  { code: 'TW', label: 'Triple wall', build: '4 liners · 3 fluted mediums', flutes: 'AAA · AAB' },
];

/** Flute profiles, with the typical pitch and height published for each. */
export const FLUTE_PROFILES = [
  { code: 'A', pitch: '8.0 – 9.5', height: '4.5 – 4.8', use: 'Cushioning, fragile goods' },
  { code: 'B', pitch: '5.5 – 6.5', height: '2.9 – 3.2', use: 'Print surface, die-cutting' },
  { code: 'C', pitch: '6.5 – 7.5', height: '3.5 – 4.0', use: 'General shipping cartons' },
  { code: 'E', pitch: '3.0 – 3.5', height: '1.1 – 1.6', use: 'Retail and mailer packs' },
  { code: 'F', pitch: '1.8 – 2.2', height: '0.6 – 0.9', use: 'Fine retail cartons' },
];

/** The three layers a buyer is shown on the board section drawing. */
export const BOARD_LAYERS = [
  { code: 'L1', label: 'Outer liner', note: 'Printed or plain facing board' },
  { code: 'L2', label: 'Fluted medium', note: 'Corrugated profile between the liners' },
  { code: 'L3', label: 'Inner liner', note: 'Product-facing surface' },
];

/** What the buyer decides, and what is written down before anything is made. */
export const SPEC_CONFIRMATIONS = [
  'Wall build and flute profile',
  'Board grade and liner',
  'Dimensions, tolerances and blank size',
  'Print method and colour count',
  'Quantity, packing and delivery basis',
];