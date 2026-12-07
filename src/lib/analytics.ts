// Lightweight analytics: Google Analytics 4 (events, funnels) + Microsoft Clarity (heatmaps, recordings).
// Both are optional and only load in production builds when their IDs are set at build time:
//   VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
//   VITE_CLARITY_PROJECT_ID=xxxxxxxxxx

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
const CLARITY_ID = import.meta.env.VITE_CLARITY_PROJECT_ID;

let started = false;

function loadScript(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function initGa(id: string) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the `arguments` object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
}

function initClarity(id: string) {
  const c = ((...args: unknown[]) => {
    (c.q = c.q || []).push(args);
  }) as NonNullable<Window['clarity']>;
  window.clarity = c;
  loadScript(`https://www.clarity.ms/tag/${encodeURIComponent(id)}`);
}

/** Send a custom event. Safe to call anywhere: a no-op when analytics is off. */
export function track(name: string, params: Params = {}) {
  window.gtag?.('event', name, params);
  window.clarity?.('event', name);
}

/** Fire `section_view` the first time each <section id> is at least 40% visible. */
function trackSections() {
  if (!('IntersectionObserver' in window)) return;
  const seen = new Set<string>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const id = (e.target as HTMLElement).id;
        if (e.isIntersecting && !seen.has(id)) {
          seen.add(id);
          track('section_view', { section: id });
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.4 },
  );
  document.querySelectorAll('section[id]').forEach((s) => io.observe(s));
}

/** Fire `scroll_depth` at 25/50/75/100%. GA4's built-in scroll event only reports 90%. */
function trackScrollDepth() {
  const marks = [25, 50, 75, 100];
  const hit = new Set<number>();
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const pct = Math.round((window.scrollY / max) * 100);
    for (const m of marks) {
      if (pct >= m && !hit.has(m)) {
        hit.add(m);
        track('scroll_depth', { percent: m });
      }
    }
    if (hit.size === marks.length) window.removeEventListener('scroll', onScroll);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

/** One delegated listener classifies every link click: email, outbound, or in-page navigation. */
function trackClicks() {
  document.addEventListener(
    'click',
    (ev) => {
      const a = (ev.target as Element | null)?.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const text = (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 80);
      const location = a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : a.closest('section[id]')?.id;

      if (href.startsWith('mailto:')) {
        track('contact_click', { method: 'email', location });
      } else if (href.startsWith('#')) {
        track('nav_click', { target: href.slice(1) || 'top', link_text: text, location });
      } else if (a.host && a.host !== window.location.host) {
        const method = a.host.includes('linkedin') ? 'linkedin' : a.host.includes('medium') ? 'medium' : undefined;
        if (method) track('contact_click', { method, location });
        track('outbound_click', { link_domain: a.host, link_url: a.href, link_text: text, location });
      }
    },
    { capture: true },
  );
}

export function initAnalytics() {
  if (started || !import.meta.env.PROD) return;
  if (!GA_ID && !CLARITY_ID) return;
  started = true;
  if (GA_ID) initGa(GA_ID);
  if (CLARITY_ID) initClarity(CLARITY_ID);
  trackSections();
  trackScrollDepth();
  trackClicks();
}
