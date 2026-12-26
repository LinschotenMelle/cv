import { GOOGLE_TAG_ID } from "./site";

export type ConsentChoice = "granted" | "denied";

export const OPEN_COOKIE_SETTINGS_EVENT = "open-cookie-settings";

const CONSENT_STORAGE_KEY = "analytics-consent";
const CONSENT_CHANGE_EVENT = "analytics-consent-change";

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

// Fallback for browsers that block localStorage: the choice then lasts for this visit only.
let consentInMemory: ConsentChoice | null = null;
let googleTagLoaded = false;

export function readConsent(): ConsentChoice | null {
  try {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === "granted" || stored === "denied") {
      return stored;
    }
  } catch {
    // Storage unavailable: use the in-memory choice.
  }
  return consentInMemory;
}

export function storeConsent(choice: ConsentChoice) {
  consentInMemory = choice;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage unavailable: the in-memory choice is enough for this visit.
  }
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

export function subscribeToConsent(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
  };
}

export function isGoogleTagLoaded(): boolean {
  return googleTagLoaded;
}

// Only ever called after explicit consent: analytics cookies need opt-in in the Netherlands.
export function loadGoogleTag() {
  if (googleTagLoaded) {
    return;
  }
  googleTagLoaded = true;
  window.dataLayer = window.dataLayer || [];
  const gtag: (...parameters: unknown[]) => void = function () {
    // The Google tag expects the arguments object itself, not an array copy.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;
  document.head.appendChild(script);
}

export function removeAnalyticsCookies() {
  const expired = "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name.startsWith("_ga"))
    .forEach((name) => {
      document.cookie = `${name}${expired}`;
      document.cookie = `${name}${expired}; domain=${location.hostname}`;
    });
}
