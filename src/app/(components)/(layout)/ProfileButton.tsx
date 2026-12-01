"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import ProfileFrame from "./ProfileFrames/ProfileFrame";

export default function ProfileButton({ src }: { src?: string | null }) {
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const rippleTimers = useRef<NodeJS.Timeout[]>([]);
  const router = useRouter();


  // --- Sync Username from localStorage ---
  useEffect(() => {
    const syncUsername = () => {
      const stored = localStorage.getItem("username");
      setUsername(stored);
    };

    syncUsername();

    // Listen for storage events (e.g., login/logout in other tabs)
    window.addEventListener("storage", syncUsername);
    return () => window.removeEventListener("storage", syncUsername);
  }, []);

  // close when clicking outside
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!dropdownRef.current) return;
      if (!dropdownRef.current.contains(e.target as Node) && !wrapperRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("click", onDocClick);
    return () => window.removeEventListener("click", onDocClick);
  }, []);

  // keyboard: ESC closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Cleanup all ripple timers on unmount
  useEffect(() => {
    return () => {
      rippleTimers.current.forEach(timer => clearTimeout(timer));
      rippleTimers.current = [];
    };
  }, []);

  // Toggle handler passed to ProfileFrame
  const handleToggle = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setOpen((p) => !p);
  };

  // Ripple utility for dropdown items
  const createRipple = (ev: React.MouseEvent<HTMLElement>) => {
    const target = ev.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const circle = document.createElement("span");
    const diameter = Math.max(rect.width, rect.height);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${ev.clientX - rect.left - radius}px`;
    circle.style.top = `${ev.clientY - rect.top - radius}px`;
    circle.className = "ripple-effect absolute rounded-full opacity-70 pointer-events-none transform scale-0";

    // ensure the parent is positioned
    target.style.position = target.style.position || "relative";
    target.appendChild(circle);

    // animate via CSS
    requestAnimationFrame(() => {
      circle.classList.add("ripple-animate");
    });

    // cleanup - track timeout to clear on unmount
    const timer = setTimeout(() => {
      circle.remove();
    }, 600);
    rippleTimers.current.push(timer);
  };

  const handleLogout = (ev?: React.MouseEvent) => {
    if (ev) ev.stopPropagation();
    // Only remove auth token and username, preserve other details for join tournament
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("userId"); // If stored
    // Do NOT clear email, fullName, country

    window.dispatchEvent(new Event("storage"));
    router.push("/");
    setOpen(false);
  };

  return (
    <div className="relative flex items-center gap-2.5" ref={wrapperRef}>
      {username && (
        <span className="inline-block text-[10px] font-bold tracking-wider text-white/90 font-outfit uppercase max-w-[80px] sm:max-w-[120px] truncate italic">
          {username}
        </span>
      )}
      <div className="cursor-pointer inline-block">
        <ProfileFrame src={src} onClick={handleToggle} className="w-10" />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="dropdown"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            ref={dropdownRef}
            className="
              absolute right-0 mt-3 w-48 rounded-xl bg-[#100707]
              border border-[#FE1801]/50 shadow-[0_0_20px_rgba(254,24,1,0.25)]
              overflow-hidden z-50
            "
          >
            {/* <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                createRipple(e);
                router.push("/dashboard");
                setOpen(false);
              }}
              className="block w-full text-left px-5 py-3 text-sm text-gray-200 hover:bg-[#1A0B0B] relative overflow-hidden cursor-pointer"
            >
              Dashboard
            </button> */}

            <div className="h-[1px] bg-[#6C0D0D]/40" />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                createRipple(e);
                handleLogout(e);
              }}
              className="block w-full text-left px-5 py-3 text-sm text-[#FE1801] hover:bg-[#1A0B0B] relative overflow-hidden cursor-pointer italic"
            >
              Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal ripple CSS injected as inline style block (so you don't need external css) */}
      <style jsx>{`
        .ripple-effect {
          background: rgba(255, 255, 255, 0.12);
          transform-origin: center;
        }
        .ripple-animate {
          animation: rippleGrow 480ms cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        @keyframes rippleGrow {
          from {
            transform: scale(0);
            opacity: 0.6;
          }
          to {
            transform: scale(1);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}