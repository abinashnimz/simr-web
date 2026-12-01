// src/app/(components)/layout/Header.tsx
"use client";

import { useRouter, usePathname } from "next/navigation";
import { ExButton, ExIconArrow, ExIconLeaderboard, ExIconYoutube } from "@/app/(components)/ui";
import { useState, useEffect } from "react";
import ProfileButton from "@/app/(components)/(layout)/ProfileButton";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/app/(components)/Logo";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const isLeaderboardActive = pathname === "/leaderboard";
  const isLiveActive = pathname === "/live";

  // --- Authentication State Sync --------------------------------------------
  useEffect(() => {
    const checkLogin = () => {
      const token = localStorage.getItem("token"); // aligns with your login page
      setIsLoggedIn(!!token);
    };

    // Initial check
    checkLogin();

    // Listen for login/logout changes across app & tabs
    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  // --- Actions ---------------------------------------------------------------
  const handleCTAAction = () => router.push(`/login?redirect=${encodeURIComponent(pathname)}`);

  // const handleProfileClick = () => router.push("/dashboard/profile");

  // --- UI -------------------------------------------------------------------
  return (
    <header
      className="fixed top-0 left-0 w-full py-2 z-60 bg-[#140e1d]/95 backdrop-blur-sm border-b border-[rgba(255,255,255,0.03)]"
      aria-label="Top navigation"
    >
      <div className="w-full px-4 md:px-8 mx-auto flex items-center justify-between">
        <Logo />
        <div className="flex items-center">
          {/* Navigation Links */}
          <div className="flex items-center gap-1.5 md:gap-4 mr-2 md:mr-4">
            {/* Live Button */}
            <div>
              <button
                onClick={() => router.push("/live")}
                aria-label="YouTube Live"
                className={`md:hidden flex items-center justify-center w-9 h-9 rounded-full border border-white/10 bg-transparent hover:bg-white/5 active:scale-95 transition-all relative group ${isLiveActive ? "text-[#FE1801] border-[#FE1801]/50" : "hover:border-[#FE1801]/50"
                  }`}
              >
                <span className="absolute top-2 right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FE1801] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FE1801]"></span>
                </span>
                <div className="w-5 h-5 flex items-center justify-center">
                  <ExIconYoutube className={`w-5 h-5 ${isLiveActive ? "text-[#FE1801]" : "text-white/70"}`} />
                </div>
              </button>

              <ExButton
                variant="outline"
                onClick={() => router.push("/live")}
                className={`hidden md:flex px-5! py-2! items-center gap-2 border-white/10! hover:bg-white/5! transition-colors group relative cursor-pointer ${isLiveActive ? "border-[#FE1801]/50! text-[#FE1801]!" : "hover:border-[#FE1801]/50!"
                  }`}
              >
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FE1801] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FE1801]"></span>
                </span>
                <ExIconYoutube className={`w-4 h-4 transition-colors ${isLiveActive ? "text-[#FE1801]" : "text-white/70 group-hover:text-[#FE1801]"
                  }`} />
                <span className={`text-sm font-bold tracking-wider transition-colors italic ${isLiveActive ? "text-[#FE1801]" : "group-hover:text-white"
                  }`}>YOUTUBE LIVE</span>
              </ExButton>
            </div>

            {/* Leaderboard Button */}
            <div className="flex items-center">
              {/* Mobile: Icon only */}
              <button
                onClick={() => router.push("/leaderboard")}
                aria-label="Leaderboard"
                className={`md:hidden flex items-center justify-center w-9 h-9 rounded-full border border-white/10 bg-transparent hover:bg-white/5 transition-all cursor-pointer ${isLeaderboardActive ? "text-[#FE1801] border-[#FE1801]/50" : "hover:border-[hsl(var(--color-crimson-500))]/50"
                  }`}
              >
                <ExIconLeaderboard className={`w-5 h-5 ${isLeaderboardActive ? "text-[#FE1801]" : "text-white/70"}`} />
              </button>

              {/* Desktop: Full button with text */}
              <ExButton
                variant="outline"
                onClick={() => router.push("/leaderboard")}
                className={`hidden md:flex px-5! py-2! items-center gap-2 border-white/10! hover:bg-white/5! transition-colors group cursor-pointer ${isLeaderboardActive ? "border-[#FE1801]/50! text-[#FE1801]!" : "hover:border-[hsl(var(--color-crimson-500))]/50!"
                  }`}
              >
                <ExIconLeaderboard className={`w-5 h-5 transition-colors ${isLeaderboardActive ? "text-[#FE1801]" : "text-white/70 group-hover:text-[hsl(var(--color-crimson-500))]"
                  }`} />
                <span className={`text-sm font-bold tracking-wider transition-colors italic ${isLeaderboardActive ? "text-[#FE1801]" : "group-hover:text-white"
                  }`}>LEADERBOARD</span>
              </ExButton>
            </div>
          </div>

          {!isLoggedIn ? (
            <>
              {/* Desktop CTA */}
              <div className="hidden md:flex items-center">
                <ExButton
                  onClick={handleCTAAction}
                  className="italic"
                >
                  LET'S RACE!
                </ExButton>
              </div>

              {/* Mobile CTA */}
              <div className="md:hidden flex items-center">
                <button
                  onClick={handleCTAAction}
                  aria-label="Check In"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-[hsl(var(--color-crimson-500))] shadow-[0_2px_6px_rgba(0,0,0,0.25)] hover:opacity-90 active:scale-95 transition-all"
                >
                  <ExIconArrow className="text-black w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            // Logged-in state — show ProfileButton
            <ProfileButton />
            // <ProfileButton src={user?.avatarUrl ?? undefined} />
          )}
        </div>
      </div>
    </header>
  );
}