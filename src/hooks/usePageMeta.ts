import { useEffect } from 'react';
import {
  buildBreadcrumbJsonLd,
  getRouteMeta,
  normalizeRoutePath,
  ORGANIZATION_SCHEMA,
  SITE_ORIGIN,
} from '../seo/routesMeta';

interface PageMetaOverrides {
  title?: string;
  description?: string;
  canonicalPath?: string;
  noIndex?: boolean;
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageMeta(pathname: string, overrides?: PageMetaOverrides): void {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const normalized = normalizeRoutePath(overrides?.canonicalPath || pathname);
    const meta = getRouteMeta(normalized);

    const title = overrides?.title || meta?.title || 'Milky BOSS Agency | Websites & Onlineshops in Köln & NRW';
    const description =
      overrides?.description ||
      meta?.description ||
      'Websites ab 500 €, Shopify Onlineshops ab 950 € und lokale Google Ads für Dienstleister, Handwerker & Studios in Köln und NRW.';
    const canonicalUrl = `${SITE_ORIGIN}${normalized}`;

    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag(
      'name',
      'robots',
      overrides?.noIndex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    upsertLinkTag('canonical', canonicalUrl);

    // Keep strictly de & x-default pointing to current canonical URL (remove any stale hreflang="en")
    upsertLinkTag('alternate', canonicalUrl, 'de');
    upsertLinkTag('alternate', canonicalUrl, 'x-default');
    const enAlt = document.head.querySelector('link[rel="alternate"][hreflang="en"]');
    if (enAlt) enAlt.remove();

    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);

    // Sync route-level JSON-LD cleanly (replace any previously injected route scripts)
    document.head
      .querySelectorAll('script[data-route-jsonld="true"]')
      .forEach((node) => node.remove());

    if (!overrides?.noIndex && meta) {
      const blocks: Record<string, unknown>[] = [ORGANIZATION_SCHEMA, ...meta.jsonLd];
      const breadcrumbSchema = buildBreadcrumbJsonLd(meta.breadcrumbs);
      if (breadcrumbSchema) {
        blocks.push(breadcrumbSchema);
      }

      blocks.forEach((block) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-route-jsonld', 'true');
        script.textContent = JSON.stringify(block);
        document.head.appendChild(script);
      });
    }
  }, [pathname, overrides?.title, overrides?.description, overrides?.canonicalPath, overrides?.noIndex]);
}
