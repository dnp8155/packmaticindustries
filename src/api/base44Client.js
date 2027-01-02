/**
 * Local in-memory / localStorage client replacing @base44/sdk for static Vercel deployment.
 * Seed data can be customized below or managed via the admin panel (persisted in localStorage).
 */

const STORAGE_PREFIX = 'packmatic_store_v3_';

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
    id: 'cat_corrugated',
    name: 'Corrugated Boxes & Sheets',
    slug: 'corrugated-boxes',
    short_description: 'Brown & white corrugated boxes, printed cartons, 2 ply rolls/sheets and paper angle boards.',
    description: 'Complete corrugated packaging solutions manufactured in custom sizes, ply strengths (2, 3, 5 & 7 ply), and plain or printed finishes.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/31bcac154_generated_image.png',
    is_published: true,
    sort_order: 1,
  },
  {
    id: 'cat_tapes',
    name: 'Packaging Tapes',
    slug: 'packaging-tapes',
    short_description: 'Brown, transparent and custom printed BOPP box sealing tapes for manual and machine lines.',
    description: 'High-tack acrylic adhesive BOPP carton sealing tapes in clear, brown and custom logo printed variants.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/65882edf5_generated_image.png',
    is_published: true,
    sort_order: 2,
  },
  {
    id: 'cat_protective',
    name: 'Stretch Film & Bubble Wrap',
    slug: 'protective-packaging',
    short_description: 'Industrial LLDPE stretch film and air bubble rolls for pallet wrapping and cushioning.',
    description: 'Protective films and cushioning rolls designed to guard goods from moisture, dust, scratches and transit shock.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/2a12504c4_generated_image.png',
    is_published: true,
    sort_order: 3,
  },
  {
    id: 'cat_strapping',
    name: 'Strapping & Lashing',
    slug: 'strapping-lashing',
    short_description: 'Composite cord straps, buckles, strapping rolls, lashing belts, PET straps and G.I seals.',
    description: 'Heavy-duty load securing systems engineered for palletized cargo, export containers and industrial bundling.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    is_published: true,
    sort_order: 4,
  },
  {
    id: 'cat_pallets',
    name: 'Pallets & Pallet Covers',
    slug: 'pallets-covers',
    short_description: 'Heavy-duty wooden pallets and protective pallet covers for safe warehousing and export.',
    description: 'Export-ready wooden pallets and weather-resistant pallet covers built for efficient forklift handling and storage.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/e0436c830_generated_image.png',
    is_published: true,
    sort_order: 5,
  },
];

const SEED_PRODUCTS = [
  {
    id: 'prod_brown_white_box',
    name: 'Brown and White Corrugated Box',
    slug: 'brown-and-white-corrugated-box',
    category_slug: 'corrugated-boxes',
    category_name: 'Corrugated Boxes & Sheets',
    short_description: 'Custom-size brown kraft and white top corrugated shipping boxes in 3, 5 and 7 ply.',
    description: 'Versatile RSC and die-cut corrugated boxes available in natural brown kraft and white top liner options for industrial shipping, FMCG and e-commerce.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/31bcac154_generated_image.png',
    material: 'Kraft / White Top Corrugated Board',
    printing: 'Plain / Unprinted',
    construction: '3 Ply / 5 Ply / 7 Ply',
    moq: '500 pcs',
    lead_time: '4–6 days',
    is_published: true,
    is_featured: true,
  },
  {
    id: 'prod_printed_box',
    name: 'Printed Corrugated Box',
    slug: 'printed-corrugated-box',
    category_slug: 'corrugated-boxes',
    category_name: 'Corrugated Boxes & Sheets',
    short_description: 'Single-colour flexo and full-colour offset printed corrugated boxes with custom branding.',
    description: 'Branded corrugated cartons featuring crisp logo printing, handling symbols, barcodes or full-colour offset laminated finishes for retail display.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/e0436c830_generated_image.png',
    material: 'Kraft / Duplex Corrugated Board',
    printing: 'Single Colour Flexo / Full Colour Offset',
    construction: '3 Ply / 5 Ply Laminated',
    moq: '500 pcs',
    lead_time: '6–10 days',
    is_published: true,
    is_featured: true,
  },
  {
    id: 'prod_2ply_rolls',
    name: '2 Ply Corrugated Rolls and Sheets',
    slug: '2-ply-corrugated-rolls-and-sheets',
    category_slug: 'corrugated-boxes',
    category_name: 'Corrugated Boxes & Sheets',
    short_description: 'Flexible 2 ply kraft corrugated rolls and cut sheets for wrapping, cushioning and interleaving.',
    description: 'Shock-absorbing single-face 2 ply corrugated paper rolls and sheets ideal for furniture wrapping, glass protection, surface layering and bulk packing.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    material: 'Kraft Fluted Paper',
    printing: 'Plain Kraft',
    construction: '2 Ply Rolls & Sheets',
    moq: '200 kg',
    lead_time: '2–4 days',
    is_published: true,
    is_featured: true,
  },
  {
    id: 'prod_angle_board',
    name: 'Paper Angle Board',
    slug: 'paper-angle-board',
    category_slug: 'corrugated-boxes',
    category_name: 'Corrugated Boxes & Sheets',
    short_description: 'Rigid L-shaped paper edge protectors for pallet corners and heavy carton stacking.',
    description: 'Multi-ply laminated paperboard angle protectors that reinforce pallet edges, prevent strapping damage and boost vertical stacking strength.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/31bcac154_generated_image.png',
    material: 'Laminated Solid Kraft Board',
    printing: 'Plain / Custom Printed',
    construction: 'L-Shape Edge Protector',
    moq: '500 pcs',
    lead_time: '3–5 days',
    is_published: true,
    is_featured: false,
  },
  {
    id: 'prod_stretch_film',
    name: 'Stretch Film',
    slug: 'stretch-film',
    category_slug: 'protective-packaging',
    category_name: 'Stretch Film & Bubble Wrap',
    short_description: 'High-clarity manual and machine grade LLDPE stretch wrap rolls for pallet unitizing.',
    description: 'Puncture-resistant cast stretch film offering strong cling, load retention and dust/moisture protection during transit and storage.',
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
    id: 'prod_brown_clear_tape',
    name: 'Brown and Transparent Tape',
    slug: 'brown-and-transparent-tape',
    category_slug: 'packaging-tapes',
    category_name: 'Packaging Tapes',
    short_description: 'Strong-grip acrylic adhesive BOPP carton sealing tapes in brown and transparent rolls.',
    description: 'Durable biaxially oriented polypropylene carton sealing tapes engineered for clean unwind and reliable adhesion in all climates.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/65882edf5_generated_image.png',
    material: 'BOPP Film + Acrylic Adhesive',
    printing: 'Brown / Transparent',
    construction: '40–55 Micron Rolls',
    moq: '1 Box (72 rolls)',
    lead_time: '2–3 days',
    is_published: true,
    is_featured: true,
  },
  {
    id: 'prod_printed_tape',
    name: 'Printed Box Tape',
    slug: 'printed-box-tape',
    category_slug: 'packaging-tapes',
    category_name: 'Packaging Tapes',
    short_description: 'Custom logo and fragile/handling warning printed BOPP packaging tapes.',
    description: 'High-tack BOPP tapes custom printed with your brand logo, contact details or handling messages (Fragile, Handle With Care, etc.) for tamper-evident sealing.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/65882edf5_generated_image.png',
    material: 'BOPP Film + Acrylic Adhesive',
    printing: 'Custom 1–3 Colour Print',
    construction: '42–55 Micron Rolls',
    moq: '1 Box (72 rolls)',
    lead_time: '5–7 days',
    is_published: true,
    is_featured: false,
  },
  {
    id: 'prod_air_bubble_roll',
    name: 'Air Bubble Roll',
    slug: 'air-bubble-roll',
    category_slug: 'protective-packaging',
    category_name: 'Stretch Film & Bubble Wrap',
    short_description: 'Cushioning LDPE air bubble wrap rolls for fragile items, electronics and export packing.',
    description: 'Lightweight, shock-absorbing air bubble rolls that protect delicate surfaces, machinery parts and glassware from impact and vibration.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/2a12504c4_generated_image.png',
    material: 'LDPE Virgin Air Bubble Film',
    printing: 'Transparent',
    construction: 'Standard & Heavy Duty Rolls',
    moq: '10 Rolls',
    lead_time: '2–3 days',
    is_published: true,
    is_featured: true,
  },
  {
    id: 'prod_composite_cord_strap',
    name: 'Composite Cord Strap',
    slug: 'composite-cord-strap',
    category_slug: 'strapping-lashing',
    category_name: 'Strapping & Lashing',
    short_description: 'High-tensile polyester composite cord strapping for heavy industrial and export loads.',
    description: 'Rust-free, safe alternative to steel strapping. Composite cord strap absorbs shock and maintains tension on heavy pallets, timber and machinery.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    material: 'High-Tenacity Polyester + Polymer Coat',
    printing: 'White',
    construction: '13mm / 16mm / 19mm / 25mm Coils',
    moq: '2 Coils',
    lead_time: '2–4 days',
    is_published: true,
    is_featured: false,
  },
  {
    id: 'prod_cord_strap_buckles',
    name: 'Composite Cord Strap Buckles',
    slug: 'composite-cord-strap-buckles',
    category_slug: 'strapping-lashing',
    category_name: 'Strapping & Lashing',
    short_description: 'Galvanized steel wire buckles engineered for maximum joint efficiency with cord straps.',
    description: 'Heavy-duty phosphated and galvanized wire buckles providing self-locking grip for composite and woven polyester cord strapping.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    material: 'Galvanized Steel Wire',
    printing: 'Metallic Finish',
    construction: '13mm / 16mm / 19mm / 25mm',
    moq: '1 Box (1,000 pcs)',
    lead_time: '2–4 days',
    is_published: true,
    is_featured: false,
  },
  {
    id: 'prod_strapping_roll',
    name: 'Strapping Roll',
    slug: 'strapping-roll',
    category_slug: 'strapping-lashing',
    category_name: 'Strapping & Lashing',
    short_description: 'Polypropylene (PP) box strapping rolls for manual, semi-automatic and fully automatic machines.',
    description: 'Consistent-gauge PP strapping rolls offering smooth feed, strong seal strength and reliable carton bundling across high-volume packing lines.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    material: 'Polypropylene (PP)',
    printing: 'White / Blue / Custom Colour',
    construction: '9mm / 12mm / 15mm Rolls',
    moq: '5 Rolls',
    lead_time: '2–3 days',
    is_published: true,
    is_featured: false,
  },
  {
    id: 'prod_lashing_belt',
    name: 'Lashing Belt',
    slug: 'lashing-belt',
    category_slug: 'strapping-lashing',
    category_name: 'Strapping & Lashing',
    short_description: 'Heavy-duty ratchet lashing belts for securing cargo in trucks, trailers and containers.',
    description: 'High-strength polyester webbing lashing belts with steel ratchet tensioners and J-hooks to prevent load shifting during road and sea transport.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    material: 'Polyester Webbing + Steel Ratchet',
    printing: 'Orange / Custom',
    construction: '1.5T to 5T Capacity',
    moq: '10 Sets',
    lead_time: '3–5 days',
    is_published: true,
    is_featured: false,
  },
  {
    id: 'prod_pet_strap',
    name: 'PET Strap',
    slug: 'pet-strap',
    category_slug: 'strapping-lashing',
    category_name: 'Strapping & Lashing',
    short_description: 'High-tensile green polyester (PET) strapping for heavy pallets, tiles, steel and bricks.',
    description: 'UV-resistant, rust-free PET strapping delivering steel-like strength with superior elongation recovery for heavy industrial unitizing.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    material: 'Polyester (PET)',
    printing: 'Green Embossed / Smooth',
    construction: '12mm / 16mm / 19mm Coils',
    moq: '2 Rolls',
    lead_time: '2–4 days',
    is_published: true,
    is_featured: false,
  },
  {
    id: 'prod_gi_seal',
    name: 'G.I Seal',
    slug: 'gi-seal',
    category_slug: 'strapping-lashing',
    category_name: 'Strapping & Lashing',
    short_description: 'Galvanized iron (G.I) crimping seals for secure locking of PP and PET strapping.',
    description: 'Corrosion-resistant G.I metal clips designed for manual crimpers and battery/pneumatic strapping tools to hold heavy tension safely.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/39ba95442_generated_image.png',
    material: 'Galvanized Iron (G.I)',
    printing: 'Metallic',
    construction: '12mm / 16mm / 19mm Clips',
    moq: '10 kg',
    lead_time: '2–3 days',
    is_published: true,
    is_featured: false,
  },
  {
    id: 'prod_wooden_pallet',
    name: 'Wooden Pallet',
    slug: 'wooden-pallet',
    category_slug: 'pallets-covers',
    category_name: 'Pallets & Pallet Covers',
    short_description: 'Standard and custom-size heavy-duty wooden pallets for warehousing and export.',
    description: 'Strong 2-way and 4-way entry wooden pallets manufactured in pine, hardwood or jungle wood with heat-treatment options for export compliance.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/e0436c830_generated_image.png',
    material: 'Pine / Hardwood Timber',
    printing: 'Natural / Stenciled',
    construction: '2-Way & 4-Way Entry',
    moq: '10 Pallets',
    lead_time: '4–7 days',
    is_published: true,
    is_featured: false,
  },
  {
    id: 'prod_pallet_cover',
    name: 'Pallet Cover',
    slug: 'pallet-cover',
    category_slug: 'pallets-covers',
    category_name: 'Pallets & Pallet Covers',
    short_description: 'Heavy-duty LDPE/kraft pallet covers protecting palletized loads from dust and moisture.',
    description: 'Custom-fit waterproof LDPE and protective pallet shroud covers that shield stacked cartons during outdoor storage and long-distance shipping.',
    image_url: 'https://media.base44.com/images/public/6acfc38194e1dc3bf5a3af69/e0436c830_generated_image.png',
    material: 'LDPE / Multi-Layer Kraft',
    printing: 'Clear / Brown',
    construction: 'Custom Fit Shrouds',
    moq: '50 pcs',
    lead_time: '3–5 days',
    is_published: true,
    is_featured: false,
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
