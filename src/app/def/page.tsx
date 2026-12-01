import React from "react";
import Header from "@/app/(components)/(layout)/Header";
import Footer from "@/app/(components)/(layout)/Footer";
import DefBanner from "./_components/DefBanner";
import DefAbout from "./_components/DefAbout";
import DefCategories from "./_components/DefCategories";
import DefRegister from "./_components/DefRegister";

export const metadata = {
  title: "Dubai Esports Festival Registration",
  description: "Register for the upcoming Dubai Esports Festival events.",
};

export default function DefPage() {
  return (
    <main className="min-h-screen bg-[hsl(var(--color-woodsmoke-950))] text-white">
      {/* 
         1. Header (as usual) 
         Note: Header has fixed positioning, so we need to ensure content isn't hidden behind it.
         Typically handled by padding-top in the first section or logic in Header.
         However, the Banner is "100vh", so it likely sits *under* the transparent header 
         (Header has bg-[#140e1d]/95 backdrop-blur-sm but might overlap).
         If Header is fixed, Banner should capture top area. 
      */}
      <Header />

      {/* 2. Banner section */}
      <DefBanner />

      {/* 3. About section */}
      <DefAbout />

      {/* 4. Categories section */}
      <DefCategories />

      {/* 4. Register section */}
      <DefRegister />

      {/* 6. Footer (as usual) */}
      <Footer />
    </main>
  );
}
