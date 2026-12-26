"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  isGoogleTagLoaded,
  loadGoogleTag,
  OPEN_COOKIE_SETTINGS_EVENT,
  readConsent,
  removeAnalyticsCookies,
  storeConsent,
  subscribeToConsent,
  type ConsentChoice,
} from "@/lib/analytics-consent";
import "./cookie-consent.css";

// On the server the choice is unknown, so the banner stays hidden until the browser has read it.
function readServerConsent(): "unknown" {
  return "unknown";
}

export function CookieConsent() {
  const consent = useSyncExternalStore(subscribeToConsent, readConsent, readServerConsent);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const firstButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (consent === "granted") {
      loadGoogleTag();
    }
  }, [consent]);

  useEffect(() => {
    function openSettings() {
      setSettingsOpen(true);
      requestAnimationFrame(() => firstButtonRef.current?.focus());
    }
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, openSettings);
  }, []);

  function choose(choice: ConsentChoice) {
    storeConsent(choice);
    setSettingsOpen(false);
    if (choice === "denied" && isGoogleTagLoaded()) {
      // The tag cannot be unloaded: clear its cookies and start fresh without it.
      removeAnalyticsCookies();
      location.reload();
    }
  }

  const bannerVisible = consent === null || settingsOpen;

  return (
    <div className="consent" role="region" aria-label="Cookies" hidden={!bannerVisible}>
      <p>
        Mag ik met Google Analytics bijhouden hoe deze site bezocht wordt? Daarvoor plaatst Google
        cookies.
      </p>
      <div className="consent-actions">
        <button
          ref={firstButtonRef}
          type="button"
          className="btn solid"
          onClick={() => choose("granted")}
        >
          Accepteren
        </button>
        <button type="button" className="btn" onClick={() => choose("denied")}>
          Weigeren
        </button>
      </div>
    </div>
  );
}
