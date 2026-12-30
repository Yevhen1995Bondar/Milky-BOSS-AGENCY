import rawRoutesMeta from './routesMeta.json';

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface RouteMeta {
  path: string;
  priority: string;
  changefreq: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  summary: string;
  breadcrumbs: BreadcrumbEntry[];
  fallbackHtml: string;
  jsonLd: Record<string, unknown>[];
}

export const SITE_ORIGIN: string = rawRoutesMeta.siteOrigin;
export const ORGANIZATION_ID: string = rawRoutesMeta.organizationId;
export const ORGANIZATION_SCHEMA: Record<string, unknown> = rawRoutesMeta.organization;
export const ROUTES_META: RouteMeta[] = rawRoutesMeta.routes as RouteMeta[];

export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.split('?')[0].split('#')[0];
  if (!cleaned || cleaned === '/') return '/';
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export function getRouteMeta(pathname: string): RouteMeta | undefined {
  const normalized = normalizeRoutePath(pathname);
  return ROUTES_META.find((route) => route.path === normalized);
}

export function buildBreadcrumbJsonLd(breadcrumbs: BreadcrumbEntry[]): Record<string, unknown> | null {
  if (!breadcrumbs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_ORIGIN}${crumb.path}`,
    })),
  };
}
