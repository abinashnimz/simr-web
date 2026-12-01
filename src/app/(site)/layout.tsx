import Header from "@/app/(components)/(layout)/Header";
import Footer from "@/app/(components)/(layout)/Footer";
import React from "react";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}