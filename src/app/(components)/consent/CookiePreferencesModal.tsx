"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import { useConsent } from "./ConsentProvider";

export default function CookiePreferencesModal() {
  const {
    consent,
    preferences,
    isModalOpen,
    closePreferences,
    acceptAll,
    rejectAll,
    savePreferences,
  } = useConsent();

  const [analytics, setAnalytics] = useState(preferences.analytics);
  const [marketing, setMarketing] = useState(preferences.marketing);

  useEffect(() => {
    if (isModalOpen) {
      setAnalytics(preferences.analytics);
      setMarketing(preferences.marketing);
    }
  }, [isModalOpen, preferences.analytics, preferences.marketing]);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePreferences();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen, closePreferences]);

  if (!isModalOpen) {
    return null;
  }

  const formattedUpdatedAt = consent?.updatedAt
    ? new Date(consent.updatedAt).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closePreferences();
        }
      }}
    >
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0F1424] border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.8)] text-white">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#FE1801]/15 border border-[#FE1801]/30 p-2 text-[#FE1801]">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="cookie-preferences-title"
                className="text-base sm:text-lg font-bold uppercase tracking-wide"
              >
                Cookie & Privacy Preferences
              </h2>
              <p className="text-xs text-[#CFCFCF] mt-0.5">
                Choose which optional cookies SIMR may use.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closePreferences}
            aria-label="Close cookie preferences"
            className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
            Non-essential cookies stay blocked until you opt in. You can update or withdraw your consent at any time. Read our{" "}
            <Link
              href="/privacy-policy"
              onClick={closePreferences}
              className="text-white underline decoration-[#FE1801] underline-offset-2 hover:text-[#FE1801] transition-colors"
            >
              Privacy Policy
            </Link>{" "}
            for full details.
          </p>

          {/* Strictly Necessary */}
          <div className="rounded-xl bg-[#0A0E1A] border border-white/10 p-4 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-white">Strictly Necessary</h3>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white/80">
                  Always Active
                </span>
              </div>
              <p className="text-xs text-[#CFCFCF] leading-relaxed">
                Required for core site functionality, authentication, security, and saving your cookie consent settings (<code className="text-white/80">simr_cookie_consent</code>).
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked="true"
              disabled
              aria-label="Strictly necessary cookies (always enabled)"
              className="mt-0.5 relative inline-flex h-6 w-11 shrink-0 rounded-full bg-[#FE1801]/60 cursor-not-allowed"
            >
              <span className="translate-x-5 inline-block h-5 w-5 mt-0.5 rounded-full bg-white shadow transition-transform" />
            </button>
          </div>

          {/* Analytics */}
          <div className="rounded-xl bg-[#0A0E1A] border border-white/10 p-4 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">Analytics Cookies</h3>
              <p className="text-xs text-[#CFCFCF] leading-relaxed">
                Helps us understand how visitors use SIMR via Google Tag Manager and Google Analytics (<code className="text-white/80">_ga</code>, <code className="text-white/80">_gid</code>) so we can improve pages and tournaments.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={analytics}
              aria-label="Toggle analytics cookies"
              onClick={() => setAnalytics((prev) => !prev)}
              className={`mt-0.5 relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                analytics ? "bg-[#FE1801]" : "bg-white/20"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 mt-0.5 rounded-full bg-white shadow transition-transform ${
                  analytics ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>

          {/* Marketing */}
          <div className="rounded-xl bg-[#0A0E1A] border border-white/10 p-4 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">Marketing Cookies</h3>
              <p className="text-xs text-[#CFCFCF] leading-relaxed">
                Used by Meta Pixel (<code className="text-white/80">_fbp</code>, <code className="text-white/80">_fbc</code>) to measure ad performance and deliver relevant event promotions.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={marketing}
              aria-label="Toggle marketing cookies"
              onClick={() => setMarketing((prev) => !prev)}
              className={`mt-0.5 relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                marketing ? "bg-[#FE1801]" : "bg-white/20"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 mt-0.5 rounded-full bg-white shadow transition-transform ${
                  marketing ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>

          {formattedUpdatedAt && (
            <p className="text-[11px] text-white/50">
              Last saved: {formattedUpdatedAt} (Policy v{consent?.version})
            </p>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 p-5 sm:p-6 border-t border-white/10 bg-[#0A0E1A]/60 rounded-b-2xl">
          <button
            type="button"
            onClick={rejectAll}
            className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            Reject All
          </button>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => savePreferences({ analytics, marketing })}
              className="px-4 py-2.5 rounded-lg border border-white/25 hover:border-white/50 hover:bg-white/5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Save Preferences
            </button>
            <button
              type="button"
              onClick={acceptAll}
              className="px-5 py-2.5 rounded-lg bg-[#FE1801] hover:bg-[#FE3B26] text-xs sm:text-sm font-bold text-white uppercase tracking-wider shadow-[0_4px_14px_rgba(254,24,1,0.4)] transition-colors cursor-pointer"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
