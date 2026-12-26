"use client";

import { OPEN_COOKIE_SETTINGS_EVENT } from "@/lib/analytics-consent";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="cookie-settings"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
    >
      Cookie-instellingen
    </button>
  );
}
