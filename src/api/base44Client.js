/**
 * Local in-memory / localStorage client replacing @base44/sdk for static Vercel deployment.
 * Seed data can be customized below or managed via the admin panel (persisted in localStorage).
 */

const STORAGE_PREFIX = 'packmatic_store_v2_';

function readStore(name, fallback = []) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + name);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(name, data) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_PREFIX + name, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

function makeId(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function matchesQuery(item, query) {
  if (!query || typeof query !== 'object') return true;
  return Object.entries(query).every(([key, value]) => {
    if (value === undefined) return true;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      if ('$in' in value && Array.isArray(value.$in)) {
        return value.$in.includes(item[key]);
      }
      if ('$ne' in value) {
        return item[key] !== value.$ne;
      }
      if ('$regex' in value) {
        try {
          return new RegExp(value.$regex, value.$options || 'i').test(String(item[key] ?? ''));
        } catch {
          return false;
        }
      }
    }
    if (Array.isArray(item[key])) {
      return item[key].includes(value);
    }
    return item[key] === value;
  });
}

function sortItems(items, sort) {
  if (!sort) return [...items];
  const desc = String(sort).startsWith('-');
  const field = desc ? String(sort).slice(1) : String(sort);
  return [...items].sort((a, b) => {
    const av = a?.[field] ?? '';
    const bv = b?.[field] ?? '';
    if (av < bv) return desc ? 1 : -1;
    if (av > bv) return desc ? -1 : 1;
    return 0;
  });
}

function createEntityStore(name, seed = []) {
  const load = () => {
    const existing = readStore(name, null);
    if (existing !== null) return existing;
    writeStore(name, seed);
    return [...seed];
  };

  const paginate = (items, opts = {}) => {
    const limit = opts.limit ? Number(opts.limit) : items.length;
    const sliced = items.slice(0, limit);
    return {
      items: sliced,
      data: sliced,
      total: items.length,
      hasMore: items.length > sliced.length,
      nextCursor: null,
    };
  };

  return {
    async list(opts = {}) {
      const sort = typeof opts === 'string' ? opts : opts?.sort;
      const limit = typeof opts === 'object' ? opts?.limit : undefined;
      const items = sortItems(load(), sort);
      return paginate(items, { limit });
    },
    async filter(query = {}, opts = {}) {
      const sort = typeof opts === 'string' ? opts : opts?.sort;
      const limit = typeof opts === 'object' ? opts?.limit : undefined;
      const matched = load().filter((item) => matchesQuery(item, query));
      const items = sortItems(matched, sort);
      return paginate(items, { limit });
    },
    async get(id) {
      return load().find((item) => item.id === id) || null;
    },
    async count(query = {}) {
      return load().filter((item) => matchesQuery(item, query)).length;
    },
    async create(payload = {}) {
      const items = load();
      const now = new Date().toISOString();
      const record = {
        id: makeId(name.toLowerCase()),
        created_date: now,
        updated_date: now,
        ...payload,
      };
      items.unshift(record);
      writeStore(name, items);
      return record;
    },
    async bulkCreate(payloads = []) {
      const items = load();
      const now = new Date().toISOString();
      const created = payloads.map((payload) => ({
        id: makeId(name.toLowerCase()),
        created_date: now,
        updated_date: now,
        ...payload,
      }));
      writeStore(name, [...created, ...items]);
      return created;
    },
    async update(id, patch = {}) {
      const items = load();
      const idx = items.findIndex((item) => item.id === id);
      if (idx === -1) return null;
      const updated = {
        ...items[idx],
        ...patch,
        id,
        updated_date: new Date().toISOString(),
      };
      items[idx] = updated;
      writeStore(name, items);
      return updated;
    },
    async delete(id) {
      const items = load().filter((item) => item.id !== id);
      writeStore(name, items);
      return { success: true, id };
    },
  };
}

const DEFAULT_ENTITIES = [
  'ActivityLog',
  'Category',
  'ContactMessage',
  'Enquiry',
  'EnquiryItem',
  'EnquiryNote',
  'Faq',
  'Industry',
  'Product',
  'Quotation',
  'SiteSettings',
  'User',
];

const entitiesCache = {};
const entities = new Proxy(
  {},
  {
    get(_target, prop) {
      if (typeof prop !== 'string') return undefined;
      if (!entitiesCache[prop]) {
        entitiesCache[prop] = createEntityStore(prop, []);
      }
      return entitiesCache[prop];
    },
  }
);
const SEED_CATEGORIES = [
  {
    id: 'cat_plain_corrugated',
    name: 'Plain Corrugated Boxes',
    slug: 'corrugated-boxes',
    short_description: 'Heavy-duty 3, 5 and 7 ply plain brown kraft corrugated cartons for bulk shipping and warehousing.',
    description: 'Reliable, unprinted corrugated boxes manufactured from high-BF virgin and recycled kraft paper in custom dimensions and ply strengths.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/31bcac154_generated_image.png',
    is_published: true,
    sort_order: 1,
  },
  {
    id: 'cat_single_colour',
    name: 'Single Colour Printed Boxes',
    slug: 'single-colour-printed-boxes',
    short_description: 'Flexo single-colour branded corrugated cartons with crisp logo, handling symbols and batch marks.',
    description: 'Cost-effective single colour flexographic printing directly on kraft corrugated board for clean brand identification and shipping clarity.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    is_published: true,
    sort_order: 2,
  },
  {
    id: 'cat_offset_printed',
    name: 'Offset Printed Corrugated Boxes',
    slug: 'offset-printed-boxes',
    short_description: 'High-resolution full-colour laminated corrugated boxes built for retail shelves and premium branding.',
    description: 'Offset printed top sheets laminated onto strong E, B or C flute corrugated board with matte, gloss or UV finishing options.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/e0436c830_generated_image.png',
    is_published: true,
    sort_order: 3,
  },
  {
    id: 'cat_stretch_film',
    name: 'Stretch Film',
    slug: 'stretch-film',
    short_description: 'High-clarity LLDPE manual and machine grade stretch wrap rolls for secure pallet unitizing.',
    description: 'Puncture-resistant cast stretch film offering strong cling, load retention and dust/moisture protection during transit and storage.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/2a12504c4_generated_image.png',
    is_published: true,
    sort_order: 4,
  },
  {
    id: 'cat_bopp_tape',
    name: 'BOPP Tape',
    slug: 'bopp-tape',
    short_description: 'High-tack acrylic adhesive BOPP packaging tapes in transparent, brown and custom printed rolls.',
    description: 'Durable biaxially oriented polypropylene carton sealing tapes engineered for clean unwind and reliable adhesion in all climates.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/65882edf5_generated_image.png',
    is_published: true,
    sort_order: 5,
  },
];

const SEED_PRODUCTS = [
  {
    id: 'prod_plain_corrugated',
    name: 'Plain Corrugated Box (3 / 5 / 7 Ply)',
    slug: 'plain-corrugated-box',
    category_slug: 'corrugated-boxes',
    category_name: 'Plain Corrugated Boxes',
    short_description: 'Custom-size plain kraft corrugated shipping boxes available in 3, 5 and 7 ply strengths.',
    description: 'Versatile RSC (Regular Slotted Container) plain corrugated boxes ideal for industrial parts, FMCG, e-commerce and export consignments. Available with custom GSM and BF ratings.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/31bcac154_generated_image.png',
    material: 'Kraft Corrugated Board',
    printing: 'Plain / Unprinted',
    construction: '3 Ply / 5 Ply / 7 Ply RSC',
    moq: '500 pcs',
    lead_time: '4–6 days',
    is_published: true,
    is_featured: true,
  },
  {
    id: 'prod_single_colour',
    name: 'Single Colour Printed Corrugated Box',
    slug: 'single-colour-printed-corrugated-box',
    category_slug: 'single-colour-printed-boxes',
    category_name: 'Single Colour Printed Boxes',
    short_description: 'Flexo single-colour printed cartons for logos, barcodes, handling icons and product info.',
    description: 'Durable corrugated shipping boxes printed with single-colour flexographic ink. Ideal for manufacturers and distributors looking for economical branded cartons.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    material: 'Kraft Corrugated Board',
    printing: 'Single Colour Flexo',
    construction: '3 Ply / 5 Ply RSC or Die-Cut',
    moq: '500 pcs',
    lead_time: '5–7 days',
    is_published: true,
    is_featured: true,
  },
  {
    id: 'prod_offset_printed',
    name: 'Offset Printed Corrugated Box',
    slug: 'offset-printed-corrugated-box',
    category_slug: 'offset-printed-boxes',
    category_name: 'Offset Printed Corrugated Boxes',
    short_description: 'Full-colour offset printed laminated boxes for retail display, FMCG and premium goods.',
    description: 'Photo-quality multi-colour offset printed duplex top liner laminated onto strong fluted board. Available with matte, gloss, aqueous or UV coating for maximum shelf appeal.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/e0436c830_generated_image.png',
    material: 'Duplex + Kraft Corrugated Board',
    printing: 'Full Colour Offset',
    construction: 'Laminated E / B / C Flute',
    moq: '1,000 pcs',
    lead_time: '7–10 days',
    is_published: true,
    is_featured: true,
  },
  {
    id: 'prod_stretch_film',
    name: 'LLDPE Stretch Film Roll',
    slug: 'lldpe-stretch-film-roll',
    category_slug: 'stretch-film',
    category_name: 'Stretch Film',
    short_description: 'High-clarity manual and machine grade stretch wrap film for pallet wrapping and bundling.',
    description: 'Industrial-grade LLDPE stretch film with high tear resistance, superior stretchability and strong cling. Protects palletized goods from dust, moisture and shifting during transport.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/2a12504c4_generated_image.png',
    material: 'LLDPE Cast Film (23–30 Micron)',
    printing: 'Clear / Tinted',
    construction: 'Manual & Machine Grade Rolls',
    moq: '60 kg',
    lead_time: '2–3 days',
    is_published: true,
    is_featured: true,
  },
  {
    id: 'prod_bopp_tape',
    name: 'BOPP Self-Adhesive Packaging Tape',
    slug: 'bopp-packaging-tape',
    category_slug: 'bopp-tape',
    category_name: 'BOPP Tape',
    short_description: 'Strong-grip BOPP carton sealing tape in clear, brown and custom logo printed options.',
    description: 'High-tack acrylic emulsion adhesive BOPP tapes suited for manual dispensers and automated carton sealing lines. Available in 24mm, 36mm, 48mm, 60mm and 72mm widths.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/65882edf5_generated_image.png',
    material: 'BOPP Film + Acrylic Adhesive',
    printing: 'Clear / Brown / Custom Printed',
    construction: '40–55 Micron Rolls',
    moq: '1 Box (72 rolls)',
    lead_time: '2–3 days',
    is_published: true,
    is_featured: true,
  },
];

const SEED_DATA = {
  Category: SEED_CATEGORIES,
  Product: SEED_PRODUCTS,
};

DEFAULT_ENTITIES.forEach((name) => {
  entitiesCache[name] = createEntityStore(name, SEED_DATA[name] || []);
});

const auth = {
  async me() {
    try {
      const raw = window.localStorage.getItem(STORAGE_PREFIX + 'session');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  async isAuthenticated() {
    const user = await auth.me();
    return Boolean(user);
  },
  async loginViaEmailPassword(email) {
    const user = {
      id: 'local_admin',
      email: email || 'admin@packmatic.local',
      full_name: 'Admin',
      role: 'admin',
    };
    window.localStorage.setItem(STORAGE_PREFIX + 'session', JSON.stringify(user));
    return { user, access_token: 'local_mock_token' };
  },
  loginWithProvider() {
    window.location.href = '/admin';
  },
  async register({ email }) {
    return auth.loginViaEmailPassword(email);
  },
  async verifyOtp() {
    return { access_token: 'local_mock_token' };
  },
  async resendOtp() {
    return { success: true };
  },
  async resetPasswordRequest() {
    return { success: true };
  },
  async resetPassword() {
    return { success: true };
  },
  setToken() {},
  logout(redirectUrl) {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_PREFIX + 'session');
      if (redirectUrl) {
        window.location.href = redirectUrl;
      }
    }
  },
  redirectToLogin() {
    if (typeof window !== 'undefined') {
      window.location.href = '/admin/login';
    }
  },
};

export const base44 = {
  entities,
  auth,
  app: {
    async getPublicSettings() {
      return { id: 'local', public_settings: {} };
    },
  },
  integrations: {
    Core: {
      async UploadPublicFile({ file }) {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve({ file_url: String(reader.result || '') });
          reader.onerror = () => resolve({ file_url: '' });
          reader.readAsDataURL(file);
        });
      },
      async UploadFile({ file }) {
        return this.UploadPublicFile({ file });
      },
    },
  },
  functions: {
    async invoke() {
      return { data: { ok: true } };
    },
  },
  analytics: {
    track() {},
  },
  users: {
    async inviteUser(email, role = 'user') {
      return entities.User.create({ email, role, full_name: email.split('@')[0] });
    },
  },
};
