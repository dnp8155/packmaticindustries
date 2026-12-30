import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { DEFAULT_SETTINGS } from '@/lib/brand';

/**
 * Site settings drive every contact detail, headline and brand colour on the public site.
 * Admin edits are persisted on the SiteSettings record; DEFAULT_SETTINGS keeps the
 * public pages rendering before the record exists or loads.
 */
let settingsValue = null;
let settingsRequest = null;
const settingsListeners = new Set();

function loadSettings() {
  if (!settingsRequest) {
    settingsRequest = base44.entities.SiteSettings.list({ sort: '-updated_date', limit: 1 })
      .then((result) => {
        const record = (result?.items || [])[0];
        settingsValue = record ? { ...DEFAULT_SETTINGS, ...record } : DEFAULT_SETTINGS;
        settingsListeners.forEach((listener) => listener(settingsValue));
        return settingsValue;
      })
      .catch(() => {
        settingsRequest = null;
        return DEFAULT_SETTINGS;
      });
  }
  return settingsRequest;
}

/** Re-reads settings after an admin save, so every mounted view updates at once. */
export function refreshSiteSettings() {
  settingsRequest = null;
  return loadSettings();
}

/**
 * One shared read per page load: every header, footer and section that needs the
 * settings record subscribes to the same request instead of issuing its own.
 */
export function useSiteSettings() {
  const [settings, setSettings] = useState(() => settingsValue || DEFAULT_SETTINGS);

  useEffect(() => {
    let alive = true;
    const listener = (value) => {
      if (alive) setSettings(value);
    };
    settingsListeners.add(listener);
    loadSettings().then((value) => {
      if (alive) setSettings(value);
    });
    return () => {
      alive = false;
      settingsListeners.delete(listener);
    };
  }, []);

  return settings;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const handler = (event) => setReduced(event.matches);
    query.addEventListener('change', handler);
    return () => query.removeEventListener('change', handler);
  }, []);
  return reduced;
}

export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return y;
}

/**
 * Per-page SEO metadata for the single-page app shell: title, description,
 * canonical, the matching Open Graph tags and optional structured data
 * (an `Organization`, `Product` or `FAQPage` schema).
 */
export function useSeo({ title, description, canonicalPath, jsonLd }) {
  const schema = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const previousTitle = document.title;
    if (title) document.title = title;

    const setMeta = (attribute, key, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');

    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonicalPath) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      const url = `${window.location.origin}${canonicalPath}`;
      canonical.setAttribute('href', url);
      setMeta('property', 'og:url', url);
    }

    let script;
    if (schema) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-schema', 'true');
      script.textContent = schema;
      document.head.appendChild(script);
    }

    return () => {
      document.title = previousTitle;
      if (script) script.remove();
    };
  }, [title, description, canonicalPath, schema]);
}