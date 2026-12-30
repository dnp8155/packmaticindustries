import { ANATOMY_IMAGE, rangeImage } from '@/lib/catalog';

/**
 * About page content. Every claim here describes the sourcing role and the
 * process only — no performance figures, certifications, volumes or client
 * names, because none of those have been verified for this business.
 */

/* Photography generated for this page. No plate repeats within the page. */
export const ABOUT_HERO_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/7f2ad1625_generated_image.png';
export const ABOUT_ROLE_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/03024fc88_generated_image.png';
export const ABOUT_DARK_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/bde48b914_generated_image.png';

export const HERO_FACTS = [
  { label: 'Role', value: 'Packaging specification, quotation and bulk supply.' },
  { label: 'Scope', value: 'Corrugated, printed cartons, mailers, rigid boxes.' },
  { label: 'Basis', value: 'Specification confirmed before supply.' },
  { label: 'Supply', value: 'Bulk and repeat requirements.' },
];

export const ROLE_POINTS = [
  {
    number: '01',
    title: 'Understanding the product and application',
    body: 'What is being packed, how it is handled, and what the pack has to survive between your line and your customer.',
  },
  {
    number: '02',
    title: 'Reviewing dimensions and packaging preferences',
    body: 'Internal or external sizes, box style, board preference and any existing format you want matched.',
  },
  {
    number: '03',
    title: 'Identifying suitable available supply options',
    body: 'We review what is genuinely available against the agreed requirement rather than working from one fixed range.',
  },
  {
    number: '04',
    title: 'Coordinating quotation and specification confirmation',
    body: 'Pricing and the written specification are put together and confirmed with you before anything proceeds.',
  },
  {
    number: '05',
    title: 'Supporting bulk and repeat supply requirements',
    body: 'Repeat volumes, replenishment and the practical details of keeping a format available as you reorder.',
  },
];

/* Asymmetric editorial grid: alternating 7/5 and 5/7 spans, so the six
   capabilities never read as a row of identical cards. */
export const CAPABILITIES = [
  {
    number: '01',
    title: 'Corrugated Packaging',
    body: 'Shipping cartons, multi-ply cartons and industrial packaging formats for storage, transit and export.',
    cta: 'View corrugated range',
    to: '/products/corrugated-boxes',
    image: rangeImage('corrugated-boxes'),
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    number: '02',
    title: 'Printed Cartons',
    body: 'Printed folding cartons and product packaging where the pack carries the brand as well as the product.',
    cta: 'View printed cartons',
    to: '/products/printed-cartons',
    image: rangeImage('printed-cartons'),
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3]',
  },
  {
    number: '03',
    title: 'Custom Packaging',
    body: 'Dimensions, box styles, inserts and customisation requirements worked through from your product outward.',
    cta: 'Open the studio',
    to: '/custom-packaging',
    image: rangeImage('die-cut-custom-boxes'),
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3]',
  },
  {
    number: '04',
    title: 'Premium Packaging',
    body: 'Rigid boxes, gift boxes and presentation packaging for launches, gifting and higher-value products.',
    cta: 'View premium boxes',
    to: '/products/premium-rigid-boxes',
    image: rangeImage('premium-rigid-boxes'),
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    number: '05',
    title: 'Packaging Specification',
    body: 'Material preferences, dimensions, printing and finishing requirements recorded so nothing is left to assumption.',
    cta: 'See how we specify',
    to: '/custom-packaging',
    image: ANATOMY_IMAGE,
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    number: '06',
    title: 'Bulk & Repeat Supply',
    body: 'Quotation coordination and repeat order planning for businesses ordering on an ongoing basis.',
    cta: 'Start an enquiry',
    to: '/request-quote?source=about-capabilities',
    image: rangeImage('industrial-packaging-boxes'),
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3]',
  },
];

export const SOURCING_STEPS = [
  {
    number: '01',
    title: 'Understand',
    body: 'We collect information about the product, intended application, dimensions and quantity.',
  },
  {
    number: '02',
    title: 'Specify',
    body: 'We clarify the packaging format, material preferences, printing and other relevant requirements.',
  },
  {
    number: '03',
    title: 'Source',
    body: 'We review suitable available supply options against the agreed requirements.',
  },
  {
    number: '04',
    title: 'Confirm',
    body: 'We coordinate quotation and confirm the specification before proceeding.',
  },
  {
    number: '05',
    title: 'Coordinate Supply',
    body: 'We coordinate the next steps according to the approved quotation and agreed terms.',
  },
];

export const BENEFITS = [
  { number: '01', title: 'Requirement-first discussions', body: 'The conversation starts with what you need to pack, not with a stock list.' },
  { number: '02', title: 'Options matched to specifications', body: 'Formats reviewed against your sizes, board and print requirement.' },
  { number: '03', title: 'Support with specification clarification', body: 'Help settling the details that are still open before a quotation is issued.' },
  { number: '04', title: 'Quotation coordination', body: 'Pricing and terms put together against one agreed specification.' },
  { number: '05', title: 'Bulk and repeat supply discussions', body: 'Volumes and reorder patterns planned rather than handled ad hoc.' },
  { number: '06', title: 'Communication through the process', body: 'One point of contact from the first enquiry to the agreed supply.' },
];

/* Format families linked to real catalogue categories — the section renders
   only the categories that actually hold published products. */
export const FORMAT_CATEGORIES = [
  { slug: 'corrugated-boxes', label: 'Corrugated shipping cartons' },
  { slug: 'printed-cartons', label: 'Printed cartons' },
  { slug: 'kraft-boxes', label: 'Kraft boxes' },
  { slug: 'mailer-boxes', label: 'E-commerce mailers' },
  { slug: 'food-bakery-boxes', label: 'Food and bakery boxes' },
  { slug: 'premium-rigid-boxes', label: 'Rigid gift boxes' },
];

export const SPEC_REQUIREMENTS = [
  { number: '01', title: 'Product dimensions', body: 'Internal or external sizes, in the unit you work in.' },
  { number: '02', title: 'Box construction', body: 'The style of the blank and how it closes.' },
  { number: '03', title: 'Material preferences', body: 'Board type, wall build and any food-contact consideration.' },
  { number: '04', title: 'Printing and branding', body: 'Plain, one colour, multi-colour or full colour.' },
  { number: '05', title: 'Quantity requirements', body: 'A first run, a repeat volume, or an approximate figure.' },
  { number: '06', title: 'Intended application', body: 'Shipping, storage, retail, food or product protection.' },
  { number: '07', title: 'Handling and delivery considerations', body: 'Where it is going and how it needs to arrive.' },
];