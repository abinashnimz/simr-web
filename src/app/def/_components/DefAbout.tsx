import React from "react";

export default function DefAbout() {
  return (
    <section className="relative py-20 px-6 md:px-12 lg:px-24 bg-[hsl(var(--color-woodsmoke-950))] border-t border-white/5">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        <h2 className="text-3xl md:text-5xl font-bold font-michroma text-[hsl(var(--color-crimson-500))] uppercase">
          About SIMR - Novice cup
        </h2>
        <div className="space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed font-exo">
          <p>
            <span className="text-white font-bold">SIMR Novice Cup: RACE TO DEF</span> is a premier month-long sim racing tournament series featuring competitive racing in Assetto Corsa(F1), designed to establish in UAE as world-leading destinations for premium sim racing experiences.
          </p>
          <p>
            The tournament brings together diverse participants from school venues across all seven emirates. It features a two-month competitive season, with players battling for a total prize pool of AED 35,000, culminating in a spectacular Grand Finals at the DEF GameExpo held at the Dubai World Trade Centre from 21-24 May 2026.
          </p>
        </div>
      </div>
    </section>
  );
}
