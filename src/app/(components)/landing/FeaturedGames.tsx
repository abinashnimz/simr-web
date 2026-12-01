// src/app/(components)/landing/FeaturedGames.tsx
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { gameService, Game } from "@/services/game";
import { Loader2 } from "lucide-react";

export default function FeaturedGames() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await gameService.getAllGames();
        if (res.ok && res.data) {
          setGames(res.data);
        } else {

        }
      } catch (error) {
        console.error("Failed to load featured games", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  const autoplay = React.useMemo(
    () =>
      Autoplay({
        delay: 2000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    []
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: false,
      skipSnaps: false,
      containScroll: "trimSnaps",
      slidesToScroll: 1,
    },
    [autoplay]
  );

  if (loading) {
    return (
      <section className="relative py-16 w-full bg-black/80 bg-(image:--features-bg) bg-cover bg-center bg-no-repeat bg-blend-darken min-h-[400px] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-crimson-500 animate-spin" />
      </section>
    );
  }

  // Fallback if no games found
  if (games.length === 0) return null;

  return (
    <section className="relative py-16 w-full bg-black/80 bg-(image:--features-bg) bg-cover bg-center bg-no-repeat bg-blend-darken">
      {/* Title Bar */}
      <div className="relative w-full bg-[#FE1801] py-4 mb-16 text-center z-10 shadow-lg">
        <div className="text-2xl md:text-3xl heading-font uppercase text-white tracking-widest drop-shadow-md font-light">
          Featured Games
        </div>
      </div>

      <div className="w-full flex justify-center">
        <div
          className="featured-embla w-full max-w-7xl mx-auto px-4 md:px-6"
          style={
            {
              "--slide-size": "100%",
              "--slide-spacing": "0rem",
            } as React.CSSProperties
          }
        >
          {/* EMBLA VIEWPORT */}
          <div ref={emblaRef} className="embla__viewport overflow-hidden w-full">
            <div className="embla__container touch-pan-y flex">
              {games.map((game, idx) => (
                <div
                  className="embla__slide flex-[0_0_var(--slide-size)] min-w-0"
                  key={`${game._id || idx}`}
                >
                  <GameCard game={game} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* CARD */
function GameCard({
  game,
}: {
  game: Game;
}) {
  return (
    <div
      className="
        relative 
        w-full aspect-video
        group
        transition-transform duration-300 hover:scale-105 hover:z-10
      "
    >
      <div className="absolute inset-0 bg-woodsmoke-900">
        <Image
          src={game.thumbnail}
          alt={game.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 25vw"
          unoptimized
          priority
        />
      </div>

      {/* Optional: clear overlay or border if needed, but design looks clean */}
      <div className="absolute inset-0 border border-transparent group-hover:border-white/20 transition-colors duration-300 pointer-events-none" />

      {/* Optional: Name overlay on hover if desired */}
      <div className="absolute bottom-0 left-0 right-0 p-2 bg-linear-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-white text-center font-bold uppercase tracking-wider text-sm">{game.name}</p>
      </div>
    </div>
  );
}