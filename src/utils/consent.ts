export const CONSENT_STORAGE_KEY = 'mb_cookie_consent';
export const GTM_CONTAINER_ID = 'GTM-MX2ZFWZN';

export type ConsentStatus = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __mbGtmLoaded?: boolean;
  }
}

export function getStoredConsent(): ConsentStatus | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === 'granted' || value === 'denied') {
      return value;
    }
    return null;
  } catch {
    return null;
  }
}

export function setStoredConsent(status: ConsentStatus): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function updateGtagConsent(status: ConsentStatus): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer?.push(arguments);
    };
  }
  window.gtag('consent', 'update', {
    analytics_storage: status,
    ad_storage: status,
    ad_user_data: status,
    ad_personalization: status,
  });
}

export function loadGtmContainer(containerId: string = GTM_CONTAINER_ID): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  const existingScript = document.querySelector(
    `script[src*="googletagmanager.com/gtm.js?id=${containerId}"]`
  );
  if (window.__mbGtmLoaded || existingScript) {
    window.__mbGtmLoaded = true;
    return false;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'gtm.start': Date.now(),
    event: 'gtm.js',
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;

  const firstScript = document.getElementsByTagName('script')[0];
  if (firstScript && firstScript.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else if (document.head) {
    document.head.appendChild(script);
  }

  window.__mbGtmLoaded = true;
  return true;
}

export function getCandidateCookieDomains(hostname: string): string[] {
  const domains: string[] = [''];
  if (!hostname || hostname === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(hostname)) {
    return domains;
  }

  domains.push(hostname, `.${hostname}`);
  const parts = hostname.split('.').filter(Boolean);
  if (parts.length > 2) {
    const rootDomain = parts.slice(-2).join('.');
    domains.push(rootDomain, `.${rootDomain}`);
  }
  return Array.from(new Set(domains));
}

export function clearGaCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const cookieNames = new Set<string>(['_ga', '_gid', '_gat']);
  const rawCookies = document.cookie ? document.cookie.split(';') : [];
  for (const entry of rawCookies) {
    const name = entry.split('=')[0]?.trim();
    if (name && (name.startsWith('_ga') || name.startsWith('_gid') || name.startsWith('_gat'))) {
      cookieNames.add(name);
    }
  }

  const domains = getCandidateCookieDomains(window.location.hostname);
  for (const name of cookieNames) {
    for (const domain of domains) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
    }
  }
}

export function grantAnalyticsConsent(): void {
  setStoredConsent('granted');
  updateGtagConsent('granted');
  loadGtmContainer(GTM_CONTAINER_ID);
}

export function denyAnalyticsConsent(options?: { onReload?: () => void }): boolean {
  const wasGranted = getStoredConsent() === 'granted';
  setStoredConsent('denied');
  updateGtagConsent('denied');
  clearGaCookies();

  if (wasGranted) {
    if (options?.onReload) {
      options.onReload();
    } else if (typeof window !== 'undefined') {
      window.location.reload();
    }
    return true;
  }

  return false;
}
