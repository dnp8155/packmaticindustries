import { useCallback, useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

export const STAFF_ROLES = ['admin', 'staff'];

export const ROLE_LABELS = {
  admin: 'Admin (full access)',
  staff: 'Staff (enquiries & catalogue)',
  user: 'Public user (no dashboard access)',
};

export const ENQUIRY_STATUSES = [
  'New',
  'Reviewing',
  'Need More Information',
  'Quotation Prepared',
  'Quotation Sent',
  'Negotiation',
  'Won',
  'Lost',
  'Closed',
];

export const STATUS_STYLES = {
  New: 'bg-accent text-accent-foreground',
  Reviewing: 'bg-secondary text-foreground',
  'Need More Information': 'bg-amber-100 text-amber-900',
  'Quotation Prepared': 'bg-secondary text-foreground',
  'Quotation Sent': 'bg-sky-100 text-sky-900',
  Negotiation: 'bg-amber-100 text-amber-900',
  Won: 'bg-success/15 text-success',
  Lost: 'bg-destructive/10 text-destructive',
  Closed: 'bg-secondary text-muted-foreground',
};

export const MESSAGE_STATUSES = { New: 'bg-accent text-accent-foreground', Responded: 'bg-success/15 text-success', Closed: 'bg-secondary text-muted-foreground' };

export function formatDate(value, withTime = false) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  });
}

export function todayInput() {
  return new Date().toISOString().slice(0, 10);
}

let sessionValue = null;
let sessionRequest = null;

function fetchSession() {
  if (!sessionRequest) {
    sessionRequest = base44.auth.me()
      .then((user) => {
        sessionValue = user;
        return user;
      })
      .catch(() => {
        sessionValue = null;
        return null;
      });
  }
  return sessionRequest;
}

/**
 * The dashboard session is read once per page load and shared by the gate, the shell
 * and every panel, so they do not each issue their own request.
 */
export function useAdminSession() {
  const [state, setState] = useState({ loading: sessionValue === null, user: sessionValue });

  const refresh = useCallback(async (force = false) => {
    if (force) {
      sessionRequest = null;
      sessionValue = null;
    }
    setState((current) => ({ ...current, loading: true }));
    const user = await fetchSession();
    setState({ loading: false, user });
    return user;
  }, []);

  useEffect(() => {
    let alive = true;
    fetchSession().then((user) => {
      if (alive) setState({ loading: false, user });
    });
    return () => {
      alive = false;
    };
  }, []);

  const authorized = Boolean(state.user && STAFF_ROLES.includes(state.user.role));
  return { ...state, authorized, isAdmin: state.user?.role === 'admin', refresh };
}

export async function signOut() {
  await base44.auth.logout('/');
  window.location.href = '/';
}

/** CSV export for authorised staff — enquiry data only. */
export function downloadCsv(filename, rows) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.join(','), ...rows.map((row) => headers.map((header) => escape(row[header])).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}