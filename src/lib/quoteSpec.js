/**
 * Pure builders that turn the wizard's form state into the strings the existing
 * enquiry schema stores. Kept apart from the components so the review screen and
 * the submitted record can never drift apart.
 */

const has = (value) => value !== undefined && value !== null && String(value).trim() !== '';

export function dimensionsText(form) {
  const parts = [form.length, form.width, form.height].filter(has);
  if (parts.length === 0) return '';
  return `${parts.join(' × ')} ${form.unit}`;
}

export function quantityText(form) {
  if (!has(form.quantity)) return '';
  return `${form.quantity} ${String(form.quantity_unit || '').toLowerCase()}`;
}

export function frequencyText(form) {
  if (form.supply_frequency === 'Recurring') {
    return has(form.repeat_frequency) ? `Recurring — ${String(form.repeat_frequency).toLowerCase()}` : 'Recurring';
  }
  return form.supply_frequency || '';
}

export function destinationText(form) {
  return [form.delivery_city, form.delivery_state, form.delivery_postal, form.delivery_country]
    .filter(has)
    .join(', ');
}

export function timeframeText(form) {
  if (has(form.required_date)) return `Required by ${form.required_date}`;
  if (form.supply_frequency === 'Recurring') return frequencyText(form);
  return '';
}

/** Ordered specification lines; empty values are dropped rather than guessed. */
export function specLines(form) {
  return [
    ['Enquiry type', form.enquiry_type],
    ['Box style', form.box_style],
    ['Dimensions', dimensionsText(form) ? `${dimensionsText(form)} (${String(form.dimension_type).toLowerCase()})` : ''],
    ['Material preference', form.material],
    ['Ply / wall construction', form.ply],
    ['GSM / board specification', form.gsm],
    ['Material strength', form.strength],
    ['Printing', form.printing],
    ['Finishing', form.finishing],
    ['Quantity', quantityText(form)],
    ['Supply frequency', frequencyText(form)],
    ['Expected volume per cycle', form.repeat_volume],
    ['Product being packed', form.packed_product],
    ['Intended application', form.application],
    ['Special handling / protection', form.handling],
    ['Inserts or partitions', form.inserts],
    ['Branding instructions', form.branding],
    ['Preferred communication', form.preferred_contact],
    ['Delivery instructions', form.delivery_notes],
    ['Additional notes', form.notes],
    ['Technical advice', form.need_advice ? 'Buyer asked for recommendations on open specifications' : ''],
    ['Reference file', form.attachment_name],
  ].filter(([, value]) => has(value));
}

/** The structured block stored on the enquiry, readable in the admin record. */
export function specBlock(form, carried = []) {
  const lines = specLines(form);
  if (carried.length > 0) {
    lines.push([
      'Additional formats requested',
      carried.map((item) => `${item.name}${item.category_name ? ` (${item.category_name})` : ''}`).join(' · '),
    ]);
  }
  return lines
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
}

export const NOT_SPECIFIED = 'Not specified';

export function orNotSpecified(value) {
  return has(value) ? value : NOT_SPECIFIED;
}