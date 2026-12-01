"use client";

import React from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

type Partner = {
  id: string;
  name: string;
  logo: string;
  alt?: string;
};

const PARTNERS: Partner[] = [
  { id: "1", name: "Playseat", logo: "/images/byClient/brand/simr/Playseat.png" },
  { id: "2", name: "Fanatec", logo: "/images/byClient/brand/simr/fanatec.png" },
  { id: "3", name: "DBox", logo: "/images/byClient/brand/simr/dbox.png" },
  { id: "4", name: "Moto Trainer", logo: "/images/byClient/brand/simr/moto.png" },
];

function buildInfiniteList(list: Partner[]): Partner[] {
  const MIN_ITEMS = 20;
  const out: Partner[] = [];
  while (out.length < MIN_ITEMS) {
    out.push(...list);
  }
  return out;
}

export default function TrustedBy() {
  const partners = buildInfiniteList(PARTNERS);

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      dragFree: true,
    },
    [
      AutoScroll({
        speed: 1,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
      }),
    ]
  );

  return (
    <>
      <div className="shrink-0 text-center bg-black/60 py-2">
        <div className="text-white uppercase tracking-tight font-light text-base italic">
          Trusted By
        </div>
      </div>
      <section className="relative py-8 mb-12 bg-black border-y border-white/10 overflow-hidden z-20">
        <div className="mx-auto max-w-9/10 px-4 flex flex-col items-center gap-8">
          <div className="w-full overflow-hidden relative mask-gradient-x">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-black to-transparent z-10 pointer-events-none" />
            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex touch-pan-y items-center">
                {partners.map((partner, index) => (
                  <div
                    key={`${partner.id}-${index}`}
                    className="flex-[0_0_auto] px-8 md:px-12 flex items-center justify-center"
                  >
                    <PartnerCard partner={partner} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <div className="relative w-24 md:w-32 h-10 md:h-12 opacity-50 hover:opacity-100 transition-opacity duration-300">
      <Image
        src={partner.logo}
        alt={partner.name}
        fill
        sizes="(max-width: 768px) 96px, 128px"
        className="object-contain brightness-0 invert"
      />
    </div>
  );
}