"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  ConsentPreferences,
  DEFAULT_PREFERENCES,
  StoredConsent,
  clearRevokedCookies,
  initGoogleConsentDefault,
  loadGtmScript,
  readStoredConsent,
  syncGoogleConsent,
  writeStoredConsent,
} from "@/lib/consent";
import CookieConsentBanner from "./CookieConsentBanner";
import CookiePreferencesModal from "./CookiePreferencesModal";

interface ConsentContextValue {
  consent: StoredConsent | null;
  preferences: ConsentPreferences;
  hasLoaded: boolean;
  isModalOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectAll: () => void;
  savePreferences: (prefs: Pick<ConsentPreferences, "analytics" | "marketing">) => void;
}

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<StoredConsent | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const applyConsentEffects = useCallback((prefs: ConsentPreferences) => {
    syncGoogleConsent(prefs);

    if (prefs.analytics || prefs.marketing) {
      loadGtmScript();
    }

    if (!prefs.analytics || !prefs.marketing) {
      clearRevokedCookies(prefs);
    }
  }, []);

  useEffect(() => {
    initGoogleConsentDefault();

    const stored = readStoredConsent();
    if (stored) {
      setConsent(stored);
      applyConsentEffects(stored.preferences);
    }
    setHasLoaded(true);
  }, [applyConsentEffects]);

  const persistAndApply = useCallback(
    (prefs: ConsentPreferences) => {
      const saved = writeStoredConsent(prefs);
      setConsent(saved);
      applyConsentEffects(saved.preferences);
      setIsModalOpen(false);
    },
    [applyConsentEffects]
  );

  const acceptAll = useCallback(() => {
    persistAndApply({ necessary: true, analytics: true, marketing: true });
  }, [persistAndApply]);

  const rejectAll = useCallback(() => {
    persistAndApply({ necessary: true, analytics: false, marketing: false });
  }, [persistAndApply]);

  const savePreferences = useCallback(
    (prefs: Pick<ConsentPreferences, "analytics" | "marketing">) => {
      persistAndApply({
        necessary: true,
        analytics: Boolean(prefs.analytics),
        marketing: Boolean(prefs.marketing),
      });
    },
    [persistAndApply]
  );

  const openPreferences = useCallback(() => setIsModalOpen(true), []);
  const closePreferences = useCallback(() => setIsModalOpen(false), []);

  const preferences = consent?.preferences ?? DEFAULT_PREFERENCES;

  return (
    <ConsentContext.Provider
      value={{
        consent,
        preferences,
        hasLoaded,
        isModalOpen,
        openPreferences,
        closePreferences,
        acceptAll,
        rejectAll,
        savePreferences,
      }}
    >
      {children}
      <CookieConsentBanner />
      <CookiePreferencesModal />
    </ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within a ConsentProvider");
  }
  return ctx;
}
