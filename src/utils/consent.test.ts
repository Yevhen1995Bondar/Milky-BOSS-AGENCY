import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  CONSENT_STORAGE_KEY,
  denyAnalyticsConsent,
  getCandidateCookieDomains,
  getStoredConsent,
  grantAnalyticsConsent,
} from './consent';

function createMockStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
}

describe('consent utilities', () => {
  const mockStorage = createMockStorage();
  const insertedScripts: Array<{ async: boolean; src: string }> = [];

  beforeEach(() => {
    mockStorage.clear();
    insertedScripts.length = 0;

    (globalThis as unknown as { window: Record<string, unknown> }).window = {
      localStorage: mockStorage,
      dataLayer: [],
      location: { hostname: 'agency.milkyboss.de', reload: () => {} },
      __mbGtmLoaded: false,
    };

    (globalThis as unknown as { document: Record<string, unknown> }).document = {
      cookie: '_ga=GA1.2.123456; _ga_38PVK9VT6H=GS1.1.test; mb_other=keep',
      head: {
        appendChild: (el: { async: boolean; src: string }) => insertedScripts.push(el),
      },
      querySelector: () => null,
      getElementsByTagName: () => [],
      createElement: () => ({ async: false, src: '' }),
    };
  });

  it('returns null when consent is not stored', () => {
    assert.equal(getStoredConsent(), null);
  });

  it('grants consent, updates gtag, and injects GTM script once', () => {
    grantAnalyticsConsent();

    assert.equal(mockStorage.getItem(CONSENT_STORAGE_KEY), 'granted');
    assert.equal(insertedScripts.length, 1);
    assert.match(insertedScripts[0].src, /GTM-MX2ZFWZN/);

    const dataLayer = (globalThis as unknown as { window: { dataLayer: unknown[] } }).window.dataLayer;
    assert.ok(dataLayer.length >= 2);
  });

  it('denies consent without reload when previously unset', () => {
    let reloaded = false;
    const didRevoke = denyAnalyticsConsent({
      onReload: () => {
        reloaded = true;
      },
    });

    assert.equal(mockStorage.getItem(CONSENT_STORAGE_KEY), 'denied');
    assert.equal(didRevoke, false);
    assert.equal(reloaded, false);
    assert.equal(insertedScripts.length, 0);
  });

  it('revokes previously granted consent and triggers reload', () => {
    mockStorage.setItem(CONSENT_STORAGE_KEY, 'granted');
    let reloaded = false;

    const didRevoke = denyAnalyticsConsent({
      onReload: () => {
        reloaded = true;
      },
    });

    assert.equal(mockStorage.getItem(CONSENT_STORAGE_KEY), 'denied');
    assert.equal(didRevoke, true);
    assert.equal(reloaded, true);
  });

  it('computes root and subdomain cookie cleanup candidates', () => {
    const domains = getCandidateCookieDomains('agency.milkyboss.de');
    assert.deepEqual(domains, [
      '',
      'agency.milkyboss.de',
      '.agency.milkyboss.de',
      'milkyboss.de',
      '.milkyboss.de',
    ]);
  });
});
