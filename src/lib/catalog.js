import { base44 } from '@/api/base44Client';
import {
  CONSTRUCTION_FAMILIES,
  MATERIAL_FAMILIES,
  PRINTING_FAMILIES,
  patternFor,
  presentFamilies,
} from '@/lib/catalogFilters';

/**
 * Documentary photography for the catalogue: real workshop floors, available
 * light, kraft fibres, dust and worn surfaces rather than studio renders.
 */
export const HERO_INSTALLATION_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/5a7d03aea_generated_image.png';
/** Oversized carton installation — the opening plate of the home page. */
export const HERO_CARTON_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/591daf7aa_generated_image.png';
export const MATERIAL_SECTION_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/d1027f87a_generated_image.png';
export const ANATOMY_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/a7280a6e1_generated_image.png';
export const CUSTOM_OPEN_BOX_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/a40e02d78_generated_image.png';
export const DARK_SHOWCASE_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/6719b8c8d_generated_image.png';
export const SOURCING_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/0568d732b_generated_image.png';
export const TECHNICAL_STACK_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/a1426f76b_generated_image.png';
export const TECHNICAL_FLOOR_IMAGE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/d25f14d9f_generated_image.png';

/* Kept for existing pages that reference the studio/custom shots. */
export const HERO_IMAGE = HERO_INSTALLATION_IMAGE;
export const CUSTOM_STUDIO_IMAGE = CUSTOM_OPEN_BOX_IMAGE;

/**
 * Product-range visuals by category slug — one distinct plate per category, so
 * no two rows of the range index repeat the same photograph.
 */
const RANGE_PLAIN_BOARD =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/31bcac154_generated_image.png';
const RANGE_PRINTED =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/e0436c830_generated_image.png';
const RANGE_KRAFT_FOLD =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png';
const RANGE_ECOMMERCE =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/65882edf5_generated_image.png';
const RANGE_MAILER =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/a90c024c7_generated_image.png';
const RANGE_FOOD_WINDOW =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/214491121_generated_image.png';
const RANGE_PIZZA =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/074c2f993_generated_image.png';
const RANGE_PHARMA =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/b46d213b9_generated_image.png';
const RANGE_RIGID =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/297ea0dd6_generated_image.png';
const RANGE_GIFT =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/917c213bb_generated_image.png';
const RANGE_INDUSTRIAL =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/2a12504c4_generated_image.png';
const RANGE_DIE_CUT =
  'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/2193fd831_generated_image.png';

export const PRODUCT_RANGE_IMAGES = {
  'corrugated-boxes': RANGE_PLAIN_BOARD,
  'printed-cartons': RANGE_PRINTED,
  'kraft-boxes': RANGE_KRAFT_FOLD,
  'ecommerce-shipping-boxes': RANGE_ECOMMERCE,
  'mailer-boxes': RANGE_MAILER,
  'food-bakery-boxes': RANGE_FOOD_WINDOW,
  'pizza-takeaway-boxes': RANGE_PIZZA,
  'pharmaceutical-packaging': RANGE_PHARMA,
  'premium-rigid-boxes': RANGE_RIGID,
  'gift-boxes': RANGE_GIFT,
  'industrial-packaging-boxes': RANGE_INDUSTRIAL,
  'die-cut-custom-boxes': RANGE_DIE_CUT,
};

export function rangeImage(slug, fallback) {
  return PRODUCT_RANGE_IMAGES[slug] || fallback || HERO_INSTALLATION_IMAGE;
}

const GLYPH_BY_CATEGORY = {
  'corrugated-boxes': 'corrugated',
  'printed-cartons': 'carton',
  'kraft-boxes': 'kraft',
  'ecommerce-shipping-boxes': 'corrugated',
  'mailer-boxes': 'mailer',
  'food-bakery-boxes': 'food',
  'pizza-takeaway-boxes': 'food',
  'pharmaceutical-packaging': 'carton',
  'premium-rigid-boxes': 'rigid',
  'gift-boxes': 'rigid',
  'industrial-packaging-boxes': 'industrial',
  'die-cut-custom-boxes': 'custom',
};

export function glyphForCategory(slug) {
  return GLYPH_BY_CATEGORY[slug] || 'corrugated';
}

const page = (result) => (Array.isArray(result) ? result : result?.items || []);

/**
 * The header, footer and several home sections all read the same small tables
 * when a page loads. Results are held for a minute and concurrent readers share
 * a single request, so one page never fans out into duplicate calls; a single
 * delayed retry absorbs a burst of navigation that trips the rate limit.
 */
const CACHE_TTL = 60_000;
const reads = new Map();

function read(key, loader) {
  const cached = reads.get(key);
  if (cached && Date.now() - cached.at < CACHE_TTL) return cached.promise;

  const promise = (async () => {
    try {
      return await loader();
    } catch (error) {
      if (/rate limit/i.test(String(error?.message || ''))) {
        await new Promise((resolve) => setTimeout(resolve, 1200));
        return await loader();
      }
      throw error;
    }
  })().catch((error) => {
    reads.delete(key);
    throw error;
  });

  reads.set(key, { at: Date.now(), promise });
  return promise;
}

export async function getCategories() {
  return read('categories', async () =>
    page(await base44.entities.Category.filter({ is_published: true }, { sort: 'display_order', limit: 50 }))
  );
}

export async function getAllCategories() {
  return read('all-categories', async () =>
    page(await base44.entities.Category.filter({}, { sort: 'display_order', limit: 100 }))
  );
}

export async function getCategoryBySlug(slug) {
  const rows = page(await base44.entities.Category.filter({ slug, is_published: true }, { limit: 1 }));
  return rows[0] || null;
}

export async function getIndustries() {
  return read('industries', async () =>
    page(await base44.entities.Industry.filter({ is_published: true }, { sort: 'display_order', limit: 50 }))
  );
}

export async function getAllIndustries() {
  return read('all-industries', async () =>
    page(await base44.entities.Industry.filter({}, { sort: 'display_order', limit: 100 }))
  );
}

export async function getFaqs() {
  return read('faqs', async () =>
    page(await base44.entities.Faq.filter({ is_published: true }, { sort: 'display_order', limit: 50 }))
  );
}

export async function getAllFaqs() {
  return read('all-faqs', async () =>
    page(await base44.entities.Faq.filter({}, { sort: 'display_order', limit: 100 }))
  );
}

export async function getFeaturedProducts() {
  return read('featured-products', async () =>
    page(await base44.entities.Product.filter({ is_published: true, is_featured: true }, { sort: 'created_date', limit: 8 }))
  );
}

const toList = (multi, single) => {
  const values = Array.isArray(multi) && multi.length ? multi : single ? [single] : [];
  return [...new Set(values.map((value) => String(value).trim()).filter(Boolean))];
};

/** Any of the selected labels, matched against one recorded text field. */
const anyOfFamilies = (field, labels, families) => {
  const patterns = labels.map((label) => patternFor(families, label)).filter(Boolean);
  if (patterns.length === 0) return null;
  return { $or: patterns.map((pattern) => ({ [field]: { $regex: pattern, $options: 'i' } })) };
};

/**
 * The catalogue query, built from the same parameters the URL carries. Every
 * clause maps to a recorded product attribute, and only published records are
 * ever reachable.
 */
export function buildProductQuery({
  q,
  category,
  application,
  applications,
  material,
  materials,
  construction,
  constructions,
  printing,
  printings,
} = {}) {
  const query = { is_published: true };
  const and = [];

  if (category) query.category_slug = category;

  const appList = toList(applications, application);
  if (appList.length) query.applications = { $in: appList };

  if (q) {
    // Buyers search by size and board grade as often as by name, so the term is
    // matched on the server against every descriptive field.
    const match = { $regex: q, $options: 'i' };
    and.push({
      $or: [
        { name: match },
        { sku: match },
        { category_name: match },
        { material: match },
        { ply: match },
        { gsm: match },
        { flute_type: match },
        { short_description: match },
        { dimensions: match },
        { applications: match },
        { printing_options: match },
      ],
    });
  }

  const materialClause = anyOfFamilies('material', toList(materials, material), MATERIAL_FAMILIES);
  if (materialClause) and.push(materialClause);

  const constructionClause = anyOfFamilies('ply', toList(constructions, construction), CONSTRUCTION_FAMILIES);
  if (constructionClause) and.push(constructionClause);

  const printingClause = anyOfFamilies('printing_options', toList(printings, printing), PRINTING_FAMILIES);
  if (printingClause) and.push(printingClause);

  if (and.length) query.$and = and;
  return query;
}

const sortOrder = (sort) =>
  sort === 'name-asc' ? 'name' : sort === 'name-desc' ? '-name' : sort === 'newest' ? '-created_date' : 'updated_date';

/**
 * Catalogue query — searching, filtering and sorting all happen on the server.
 * Returns one page; `next_cursor` drives "load more".
 */
export async function queryProducts(params = {}) {
  const { sort = 'recommended', limit = 12, cursor } = params;
  return await base44.entities.Product.filter(buildProductQuery(params), { sort: sortOrder(sort), limit, cursor });
}

/** The true number of published records matching the current filters. */
export async function countProducts(params = {}) {
  return await base44.entities.Product.count(buildProductQuery(params));
}

export async function getApplicationOptions() {
  return read('application-options', async () => {
    try {
      const result = await base44.entities.Product.filter({ is_published: true }, { distinct: 'applications' });
      const values = Array.isArray(result) ? result : result?.items || [];
      return [...new Set(values.flat().filter(Boolean))].sort();
    } catch (error) {
      return [];
    }
  });
}

async function distinctValues(field) {
  try {
    const result = await base44.entities.Product.filter({ is_published: true }, { distinct: field });
    const values = Array.isArray(result) ? result : result?.items || [];
    return [...new Set(values.flat().filter(Boolean))].sort();
  } catch (error) {
    return [];
  }
}

/**
 * The sidebar's options, read from the published catalogue: applications exactly
 * as recorded, and board material, construction and print method reduced to the
 * families that at least one record genuinely carries.
 */
export async function getFacetOptions() {
  return read('facet-options', async () => {
    const [materials, plies, printings, applications] = await Promise.all([
      distinctValues('material'),
      distinctValues('ply'),
      distinctValues('printing_options'),
      distinctValues('applications'),
    ]);
    return {
      applications,
      materials: presentFamilies(MATERIAL_FAMILIES, materials),
      constructions: presentFamilies(CONSTRUCTION_FAMILIES, plies),
      printings: presentFamilies(PRINTING_FAMILIES, printings),
    };
  });
}

/** Products for a list of slugs, returned in the order they were requested. */
export async function getProductsBySlugs(slugs = []) {
  const wanted = [...new Set(slugs.filter(Boolean))];
  if (wanted.length === 0) return [];
  const rows = page(
    await base44.entities.Product.filter(
      { slug: { $in: wanted }, is_published: true },
      { limit: Math.min(wanted.length, 50) }
    )
  );
  return wanted.map((slug) => rows.find((row) => row.slug === slug)).filter(Boolean);
}

/** How many specifications are published — the footer line of the supply register. */
export async function getPublishedProductCount() {
  return read('published-product-count', async () => {
    try {
      return await base44.entities.Product.count({ is_published: true });
    } catch (error) {
      return null;
    }
  });
}

export async function getProductsForCategory(slug, { limit = 24 } = {}) {
  return page(await base44.entities.Product.filter({ category_slug: slug, is_published: true }, { sort: 'updated_date', limit }));
}

/** Published formats across several categories — one query, server-side. */
export async function getProductsForCategories(slugs = [], { limit = 6 } = {}) {
  const wanted = [...new Set(slugs.filter(Boolean))];
  if (wanted.length === 0) return [];
  return page(
    await base44.entities.Product.filter(
      { category_slug: { $in: wanted }, is_published: true },
      { sort: 'updated_date', limit }
    )
  );
}

export async function getProductBySlug(slug) {
  const rows = page(await base44.entities.Product.filter({ slug, is_published: true }, { limit: 1 }));
  return rows[0] || null;
}

export async function getAllProducts(query = {}, { limit = 50, cursor } = {}) {
  return await base44.entities.Product.filter(query, { sort: '-updated_date', limit, cursor });
}