// src/app/(components)/landing/CoreFeatures.tsx
"use client";

import React from "react";
import Image from "next/image";
import { ExIconTeam, ExIconTrophy, ExIconLeaderboard, ExIconPlayerBase } from "../ui";

type Feature = {
  id: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  iconSrc?: string;
};
export default function CoreFeatures() {
  const features: Feature[] = [
    {
      id: "feature-1",
      title: "Join",
      description: "Register for multiple racing categories",
      icon: <ExIconTeam className="h-10 w-10 md:h-12 md:w-12 text-crimson-500" />,
      iconSrc: "/images/drawing_01.svg",
    },
    {
      id: "feature-2",
      title: "Race",
      description: "Select Your Mode to Compete",
      icon: <ExIconTrophy className="h-10 w-10 md:h-12 md:w-12 text-crimson-500" />,
      iconSrc: "/images/drawing_02.svg",
    },
    {
      id: "feature-3",
      title: "Earn",
      description: "Get Leader board Points to Win Prizes",
      icon: <ExIconLeaderboard className="h-10 w-10 md:h-12 md:w-12 text-crimson-500" />,
      iconSrc: "/images/drawing_03.svg",
    },
    {
      id: "feature-4",
      title: "Watch",
      description: "Exciting Races to watch",
      icon: <ExIconPlayerBase className="h-10 w-10 md:h-12 md:w-12 text-crimson-500" />,
      iconSrc: "/images/drawing_04.svg",
    },
  ];

  return (
    <section className="w-full py-16 md:py-20 bg-black/60 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[hsl(var(--color-crimson-500))] opacity-5 blur-[120px] rounded-full" />
      </div>
      <div className="max-w-9/10 mx-auto px-6 sm:px-8 relative z-10">
        {/* TITLE */}
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-10 md:mb-14">
          <span className="heading-font text-white drop-shadow-md italic">
            CORE FEATURES
          </span>
        </h2>

        {/* === HORIZONTAL FEATURES (TOP ALIGNED) === */}
        <div
          className="
            flex flex-col md:flex-row items-center
            md:items-start
            justify-between
            gap-12
          "
        >
          {features.map((feature, index) => (
            <React.Fragment key={feature.id}>

              {/* FEATURE CARD — always top-aligned */}
              <div className="flex flex-col items-center text-center max-w-[260px] flex-1">

                {/* ICON OR IMAGE */}
                <div className="mb-3">
                  {feature.iconSrc ? (
                    <Image
                      src={feature.iconSrc}
                      alt=""
                      aria-hidden="true"
                      width={48}
                      height={48}
                      className="h-10 w-10 md:h-24 md:w-24 object-contain"
                      style={{
                        filter: 'brightness(0) saturate(100%) invert(27%) sepia(98%) saturate(7426%) hue-rotate(347deg) brightness(97%) contrast(89%)'
                      }}
                    />
                  ) : (
                    feature.icon
                  )}
                </div>

                <h3 className="text-base md:text-lg font-semibold mb-2 leading-tight uppercase italic">
                  {feature.title}
                </h3>

                <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* DIVIDER — center vertically ONLY */}
              {/* {index !== features.length - 1 && (
                <div
                  className="
                    hidden
                    md:flex
                    justify-center
                    self-center
                    px-3
                  "
                >
                  <Image
                    src="/images/divider.png"
                    alt=""
                    aria-hidden="true"
                    width={56}
                    height={28}
                    className="opacity-70 object-contain"
                  />
                </div>
              )} */}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}