"use client";

import React from "react";
import Link from "next/link";
import { Cookie, SlidersHorizontal } from "lucide-react";
import { useConsent } from "./ConsentProvider";

export default function CookieConsentBanner() {
  const { consent, hasLoaded, isModalOpen, acceptAll, rejectAll, openPreferences } = useConsent();

  if (!hasLoaded || consent !== null || isModalOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-5xl mx-auto rounded-2xl bg-[#0F1424]/95 backdrop-blur-md border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.65)] p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-3.5 max-w-2xl">
            <div className="mt-0.5 shrink-0 rounded-xl bg-[#FE1801]/15 border border-[#FE1801]/30 p-2.5 text-[#FE1801]">
              <Cookie className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide">
                We value your privacy
              </h2>
              <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                We use strictly necessary cookies to keep SIMR working securely. With your consent, we also use optional analytics (Google Analytics) and marketing (Meta Pixel) cookies to improve site performance and measure campaigns. You can change or withdraw your consent anytime.{" "}
                <Link
                  href="/privacy-policy"
                  className="text-white underline decoration-[#FE1801] underline-offset-2 hover:text-[#FE1801] transition-colors"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openPreferences}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-xs sm:text-sm font-semibold text-white/90 hover:text-white hover:border-white/40 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              Customize
            </button>
            <button
              type="button"
              onClick={rejectAll}
              className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Reject All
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
