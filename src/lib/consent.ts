export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
}

export interface StoredConsent {
  version: string;
  updatedAt: string;
  preferences: ConsentPreferences;
}

export const CONSENT_COOKIE_NAME = "simr_cookie_consent";
export const CONSENT_VERSION = "1.0";
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days
export const GTM_ID = "GTM-WJXXVRRW";

export const DEFAULT_PREFERENCES: ConsentPreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __simrGtmLoaded?: boolean;
    __simrConsentDefaultSet?: boolean;
  }
}

export function readStoredConsent(): StoredConsent | null {
  if (typeof document === "undefined") return null;

  const cookies = document.cookie ? document.cookie.split("; ") : [];
  const prefix = `${CONSENT_COOKIE_NAME}=`;
  const entry = cookies.find((c) => c.startsWith(prefix));
  if (!entry) return null;

  try {
    const raw = decodeURIComponent(entry.slice(prefix.length));
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;

    if (
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.updatedAt !== "string" ||
      !parsed.preferences ||
      typeof parsed.preferences.analytics !== "boolean" ||
      typeof parsed.preferences.marketing !== "boolean"
    ) {
      return null;
    }

    return {
      version: parsed.version,
      updatedAt: parsed.updatedAt,
      preferences: {
        necessary: true,
        analytics: parsed.preferences.analytics,
        marketing: parsed.preferences.marketing,
      },
    };
  } catch {
    return null;
  }
}

export function writeStoredConsent(preferences: ConsentPreferences): StoredConsent {
  const record: StoredConsent = {
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
    preferences: {
      necessary: true,
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
    },
  };

  if (typeof document !== "undefined") {
    const isSecure = typeof window !== "undefined" && window.location.protocol === "https:";
    const encoded = encodeURIComponent(JSON.stringify(record));
    document.cookie = `${CONSENT_COOKIE_NAME}=${encoded}; path=/; max-age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${isSecure ? "; Secure" : ""}`;
  }

  return record;
}

function expireCookie(name: string) {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  const hostname = window.location.hostname;
  const hostParts = hostname.split(".");
  const domains: (string | null)[] = [null, hostname];

  if (hostParts.length >= 2) {
    domains.push(`.${hostParts.slice(-2).join(".")}`);
  }
  if (hostParts.length >= 3) {
    domains.push(`.${hostParts.slice(-3).join(".")}`);
  }

  const expiry = "Thu, 01 Jan 1970 00:00:00 GMT";
  for (const domain of domains) {
    const domainPart = domain ? `; domain=${domain}` : "";
    document.cookie = `${name}=; path=/; expires=${expiry}${domainPart}; SameSite=Lax`;
  }
}

export function clearRevokedCookies(preferences: ConsentPreferences) {
  if (typeof document === "undefined") return;

  const existingNames = document.cookie
    ? document.cookie.split("; ").map((c) => c.split("=")[0]).filter(Boolean)
    : [];

  const analyticsPrefixes = ["_ga", "_gid", "_gat"];
  const marketingPrefixes = ["_fbp", "_fbc", "_gcl_", "fr"];

  for (const name of existingNames) {
    if (!preferences.analytics && analyticsPrefixes.some((p) => name === p || name.startsWith(p))) {
      expireCookie(name);
    }
    if (!preferences.marketing && marketingPrefixes.some((p) => name === p || name.startsWith(p))) {
      expireCookie(name);
    }
  }
}

function ensureGtag() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // Google Consent Mode v2 requires the native `arguments` object in dataLayer
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

export function initGoogleConsentDefault() {
  if (typeof window === "undefined" || window.__simrConsentDefaultSet) return;
  ensureGtag();
  window.gtag?.("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
    wait_for_update: 500,
  });
  window.__simrConsentDefaultSet = true;
}

export function syncGoogleConsent(preferences: ConsentPreferences) {
  if (typeof window === "undefined") return;
  initGoogleConsentDefault();

  const analyticsState = preferences.analytics ? "granted" : "denied";
  const marketingState = preferences.marketing ? "granted" : "denied";

  window.gtag?.("consent", "update", {
    analytics_storage: analyticsState,
    ad_storage: marketingState,
    ad_user_data: marketingState,
    ad_personalization: marketingState,
  });

  window.dataLayer?.push({
    event: "simr_consent_updated",
    consent_analytics: preferences.analytics,
    consent_marketing: preferences.marketing,
  });
}

export function loadGtmScript() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__simrGtmLoaded) return;

  const existing = document.getElementById("simr-gtm-script");
  if (existing) {
    window.__simrGtmLoaded = true;
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.id = "simr-gtm-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
  window.__simrGtmLoaded = true;
}
