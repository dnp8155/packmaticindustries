/**
 * Catalogue filter vocabulary.
 *
 * Board material, construction and print method are recorded on each product as
 * descriptive text rather than as fixed codes, so every option below is a
 * documented pattern matched against that recorded text on the server.
 * `getFacetOptions` only offers an option once a published record actually
 * carries it, so nothing in the sidebar is decorative.
 */

export const MATERIAL_FAMILIES = [
  { label: 'Kraft corrugated board', pattern: '^kraft' },
  { label: 'Heavy-duty corrugated board', pattern: 'high-strength' },
  { label: 'Food-grade board', pattern: 'food-grade' },
  { label: 'Duplex / FBB carton board', pattern: 'duplex|fbb' },
  { label: 'Rigid greyboard', pattern: 'greyboard|rigid' },
  { label: 'Unbleached kraft folding board', pattern: 'unbleached' },
];

export const CONSTRUCTION_FAMILIES = [
  { label: '3-ply corrugated', pattern: '3[\\s-]?ply' },
  { label: '5-ply corrugated', pattern: '5[\\s-]?ply' },
  { label: '7-ply corrugated', pattern: '7[\\s-]?ply' },
  { label: 'Single wall / folding board', pattern: 'single wall|folding board' },
  { label: 'Rigid board', pattern: 'rigid' },
];

export const PRINTING_FAMILIES = [
  { label: 'Flexo print', pattern: 'flexo' },
  { label: 'Offset / litho print', pattern: 'offset|litho' },
  { label: 'Full colour print', pattern: 'full colour|cmyk' },
  { label: 'Spot colour / Pantone', pattern: 'pantone|single colour|one colour|two colour|multicolour' },
  { label: 'Screen print', pattern: 'screen print' },
  { label: 'Foil & embossing', pattern: 'foil|emboss' },
  { label: 'Inside print', pattern: 'inside print' },
  { label: 'Handling & consignee marks', pattern: 'handling marks' },
  { label: 'Lamination', pattern: 'lamination' },
  { label: 'Plain / unprinted', pattern: 'plain' },
];

/** Keep only the options at least one published record genuinely carries. */
export function presentFamilies(families, recordedValues) {
  const values = (recordedValues || []).map((value) => String(value));
  return families
    .filter((family) => values.some((value) => new RegExp(family.pattern, 'i').test(value)))
    .map((family) => family.label);
}

export function patternFor(families, label) {
  return families.find((family) => family.label === label)?.pattern;
}