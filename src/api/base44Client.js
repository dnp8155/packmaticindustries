/**
 * Local in-memory / localStorage client replacing @base44/sdk for static Vercel deployment.
 * Seed data can be customized below or managed via the admin panel (persisted in localStorage).
 */

const STORAGE_PREFIX = 'packmatic_store_v1_';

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
DEFAULT_ENTITIES.forEach((name) => {
  entitiesCache[name] = createEntityStore(name, []);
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
