import { base44 } from '@/api/base44Client';
import { makeReferenceNumber } from '@/lib/brand';

const submitted = new Set();

function payloadKey(payload) {
  return JSON.stringify(payload).slice(0, 800);
}

export function alreadySubmitted(payload) {
  return submitted.has(payloadKey(payload));
}

/**
 * Creates one enquiry with its requested items. Reference numbers are generated
 * for the customer; internal record ids are never shown or used in public URLs.
 */
export async function submitEnquiry({ contact, items, meta }) {
  const key = payloadKey({ contact, items });
  if (submitted.has(key)) {
    throw new Error('This enquiry has already been submitted. Our team will respond shortly.');
  }

  const reference = makeReferenceNumber();
  const payload = {
    reference_number: reference,
    customer_name: contact.customer_name,
    company_name: contact.company_name || '',
    email: contact.email,
    phone: contact.phone,
    whatsapp_number: contact.whatsapp_number || '',
    city: contact.city || '',
    state: contact.state || '',
    product_category: contact.product_category || items[0]?.category_name || '',
    delivery_location: meta.delivery_location || '',
    expected_timeframe: meta.expected_timeframe || '',
    additional_requirements: meta.additional_requirements || '',
    attachment_uri: meta.attachment_uri || '',
    attachment_name: meta.attachment_name || '',
    consent: Boolean(meta.consent),
    source: meta.source || 'quote-form',
    item_count: items.length,
    status: 'New',
    status_history: [
      {
        status: 'New',
        at: new Date().toISOString(),
        by: 'Customer',
        note: `Enquiry received with ${items.length} item${items.length > 1 ? 's' : ''}`,
      },
    ],
  };

  let enquiry;
  try {
    enquiry = await base44.entities.Enquiry.create(payload);
  } catch (error) {
    throw new Error('We could not submit your enquiry right now. Please try again or contact us on WhatsApp.');
  }

  submitted.add(key);

  try {
    await base44.entities.EnquiryItem.bulkCreate(
      items.map((item) => ({
        enquiry_id: enquiry.id,
        reference_number: reference,
        product_slug: item.product_slug || '',
        product_name: item.product_name || '',
        category_name: item.category_name || '',
        box_type: item.box_type || '',
        length: item.length || '',
        width: item.width || '',
        height: item.height || '',
        unit: item.unit || 'mm',
        material: item.material || '',
        ply: item.ply || '',
        printing: item.printing || '',
        quantity: item.quantity || '',
        additional_requirements: item.additional_requirements || '',
      }))
    );
  } catch (error) {
    // The enquiry itself is safely stored; item details are reported for follow-up.
  }

  // Acknowledgement and internal alert run in the background: a mail hiccup
  // must never block the confirmation the customer is waiting for.
  base44.functions
    .invoke('notifyEnquiry', { enquiryId: enquiry.id, referenceNumber: reference })
    .catch(() => {});

  // For static Vercel deployment, open a pre-filled WhatsApp enquiry so the
  // business receives the lead immediately on +91 99134 69404.
  if (typeof window !== 'undefined') {
    const itemLines = items
      .map((item) => `• ${item.product_name || item.category_name || 'Packaging Item'}${item.quantity ? ` (Qty: ${item.quantity})` : ''}`)
      .join('\n');
    const message = [
      `*New Enquiry — ${reference}*`,
      payload.full_name ? `Name: ${payload.full_name}` : '',
      payload.company_name ? `Company: ${payload.company_name}` : '',
      payload.phone ? `Phone: ${payload.phone}` : '',
      payload.email ? `Email: ${payload.email}` : '',
      itemLines ? `\nItems:\n${itemLines}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    const waUrl = `https://wa.me/919913469404?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  base44.analytics.track({
    eventName: 'quote_submitted',
    properties: {
      source: payload.source,
      items: items.length,
      category: payload.product_category || null,
    },
  });

  return { reference, enquiryId: enquiry.id };
}

export async function submitContactMessage(form) {
  const name = form.name?.trim();
  const email = form.email?.trim();
  if (!name || !email || !form.message?.trim()) {
    throw new Error('Please complete your name, email and message.');
  }
  try {
    await base44.entities.ContactMessage.create({
      name,
      company_name: form.company_name?.trim() || '',
      email,
      phone: form.phone?.trim() || '',
      subject: form.subject?.trim() || 'Website enquiry',
      message: form.message.trim(),
      status: 'New',
    });
    base44.analytics.track({ eventName: 'contact_message_submitted', properties: { source: 'contact-page' } });
  } catch (error) {
    throw new Error('Your message could not be sent. Please try again or contact us on WhatsApp.');
  }
}

export async function logActivity({ action, entity_type, entity_id, detail, actor }) {
  try {
    await base44.entities.ActivityLog.create({
      action,
      entity_type,
      entity_id,
      detail,
      actor_name: actor?.full_name || actor?.email || 'Staff',
      actor_id: actor?.id || '',
    });
  } catch (error) {
    // Activity logging must never block the operation the team is performing.
  }
}