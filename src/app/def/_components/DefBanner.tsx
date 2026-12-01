"use client";

import React from "react";
import Image from "next/image";

export default function DefBanner() {
  return (
    <section className="relative w-full h-[calc(100vh-4.5rem)] overflow-hidden bg-black mt-18">
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full relative">
          <Image
            src="/images/def/defmobile.png"
            alt="Dubai Esports Festival"
            fill
            className="block lg:hidden object-contain"
            priority
          />
          <Image
            src="/images/def/defdesk.png"
            alt="Dubai Esports Festival"
            fill
            className="hidden lg:block aspect-video"
            priority
          />
        </div>
      </div>
    </section>
  );
}
