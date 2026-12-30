/**
 * Content for the contact and B2B enquiry experience. Kept apart from the
 * components so the enquiry vocabulary, the supply process and the enquiry
 * questions stay in one editorial register.
 */

export const ENQUIRY_TYPES = [
  'General enquiry',
  'Product pricing',
  'Bulk order',
  'Custom packaging',
  'Repeat supply',
  'Other',
];

/** Types where the category and quantity carry the enquiry, so they are brought forward. */
export const PRICING_TYPES = ['Product pricing', 'Bulk order'];

export const CUSTOM_TYPE = 'Custom packaging';

export const PROCESS_STEPS = [
  {
    title: 'Share your requirement',
    body: 'Tell us about the product, packaging format and quantity.',
  },
  {
    title: 'Requirement review',
    body: 'The team reviews the information and identifies any missing specifications.',
  },
  {
    title: 'Quotation discussion',
    body: 'Available options and pricing are discussed according to the requirement.',
  },
  {
    title: 'Confirm next steps',
    body: 'Proceed according to the confirmed quotation and agreed supply terms.',
  },
];

export const CONTACT_FAQS = [
  {
    question: 'Can I enquire if I do not know the exact box specifications?',
    answer:
      'Yes. Share the product you need to pack and any approximate size in mind. The requirement is reviewed and the team comes back on the formats and board options that suit it.',
  },
  {
    question: 'Can I request pricing for bulk quantities?',
    answer:
      'Yes. Give an approximate quantity and the packaging category and the requirement is reviewed for pricing. Final pricing follows the confirmed specification, quantity and delivery location.',
  },
  {
    question: 'Can I enquire about custom dimensions and printing?',
    answer:
      'Yes. Select custom packaging and describe the dimensions, material preference and any printing or finishing in mind. Feasibility and the final specification are confirmed with the quotation.',
  },
  {
    question: 'Can I request repeat supply?',
    answer:
      'Yes. Recurring requirements are welcome — share the format, the quantity per cycle and how often it is needed, and the requirement is reviewed for a supply plan.',
  },
  {
    question: 'What information should I include in my enquiry?',
    answer:
      'The packaging category, an approximate quantity and a short description of what you need to pack are enough to begin. Dimensions, board grade and printing details help, but can be confirmed later.',
  },
];