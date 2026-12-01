"use client";

import React from "react";
import HeroVirgin from "@/app/(components)/landing/HeroVirgin";
import CoreFeatures from "@/app/(components)/landing/CoreFeatures";
import TrustedBy from "@/app/(components)/landing/TrustedBy";
import FeaturedEvents from "@/app/(components)/landing/FeaturedEvents";
import FeaturedGames from "@/app/(components)/landing/FeaturedGames";

export default function Landing() {
  return (
    <div className="min-h-screen bg-black/60 pt-14 md:pt-18">
      <HeroVirgin />
      <CoreFeatures />
      <TrustedBy />
      <FeaturedEvents />
      <FeaturedGames />
    </div>
  );
}