// src/app/(auth)/layout.tsx

import "../globals.css";
import Link from "next/link";
// import Image from "next/image"; // Image is no longer used directly in this file for the logo at least, but maybe elsewhere? Checking... "Image from next/image" was on line 5.
import React from "react";
import type { Metadata } from "next";
import { Toaster } from "sonner";
import Footer from "@/app/(components)/(layout)/Footer";
import Logo from "@/app/(components)/Logo";

export const metadata: Metadata = {
  title: "XeSports — login",
  description: "Login and Signup",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="min-h-[90vh] text-white">
        <div className="min-h-screen flex">
          {/* LEFT PANEL */}
          <div className="w-full lg:w-1/2 left-panel relative bg-black/80 bg-(image:--features-bg) bg-cover bg-center bg-no-repeat bg-blend-darken flex flex-col overflow-y-auto">
            <header className="flex justify-between items-start flex-shrink-0">
              <div className="flex items-center gap-3">
                <Logo />
              </div>

              <nav className="text-sm mt-1">
                <Link href="/signup" className="mr-4 text-crimson-500 underline">Create Account</Link>
                <Link href="/login" className="text-white/90">Login</Link>
              </nav>
            </header>

            <main className="flex flex-1 items-center justify-center w-full py-6">
              <div className="w-full flex items-center justify-center">
                {children}
              </div>
            </main>
          </div>

          {/* RIGHT PANEL (IMAGE) */}
          <div className="w-1/2 hidden lg:flex">
            <div
              className="w-full h-full bg-cover bg-center hero-overlay"
              style={{ backgroundImage: "url('/images/byClient/virgin/splash/splash-simr.png')" }}
            />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}