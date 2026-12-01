import React from "react";
import { motion } from "framer-motion";
import {
  ExIconFacebook,
  ExIconInstagram,
  ExIconTwitter,
  ExIconYoutube,
  ExIconTiktok,
  ExIconDiscord,
  ExIconTwitch,
} from "@/app/(components)/ui";
import { useRouter } from "next/navigation";

const SOCIAL_LINKS = [
  { icon: <ExIconFacebook className="w-9 h-9" />, href: "https://www.facebook.com/SIMR.gg/" },
  { icon: <ExIconTwitch className="w-9 h-9" />, href: "https://www.twitch.tv/simrofficial" },
  { icon: <ExIconDiscord className="w-9 h-9" />, href: "https://discord.com/users/1465660997032480820" },
  { icon: <ExIconInstagram className="w-9 h-9" />, href: "https://www.instagram.com/simr.gg/" },
  { icon: <ExIconTwitter className="w-9 h-9" />, href: "https://x.com/simr_gg" },
  { icon: <ExIconYoutube className="w-9 h-9" />, href: "https://www.youtube.com/@simr_gg" },
  { icon: <ExIconTiktok className="w-9 h-9" />, href: "https://www.tiktok.com/@simr.gg" },
];

export default function HeroVirgin() {
  const router = useRouter();

  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[calc(100vh-5.5rem)] bg-woodsmoke-950 overflow-hidden">
      {/* --- VIDEO BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
          poster="/videos/fallback-image.png" // Fallback image
        >
          <source src="/videos/banner.mov" type="video/mp4" />
        </video>
      </div>

      {/* --- SOCIAL ICONS (Top Right) --- */}
      <div className="absolute top-4 right-4 md:top-8 md:right-28 z-20 flex gap-4">
        {SOCIAL_LINKS.map(({ icon, href }, i) => (
          <motion.a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 hover:text-[#FE1801] transition-colors"
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.2 }}
          >
            {icon}
          </motion.a>
        ))}
      </div>

      {/* --- HERO CONTENT (Left Aligned) --- */}
      <div className="relative z-10 max-w-9/10 mx-auto px-6 h-full flex flex-col justify-center">
        <div className="pt-20">
          {/* Main Headline */}
          {/* <h2 className="text-4xl md:text-6xl font-black text-white uppercase mb-2 italic">
            FUEL YOUR<br /> PASSION<br />
            <span className="text-white">OWN THE RACE<br /> </span>
          </h2> */}
          <h2 className="text-4xl md:text-6xl uppercase font-black text-white mb-2 italic">
            SIM Racing<br /> Challenge<br />
          </h2>


          {/* Sub Headline */}
          {/* <p className="text-xl md:text-2xl text-[#FE1801] font-medium tracking-tight italic">
            RACING WITH PRECISION
          </p> */}
          <p className="text-xl md:text-2xl text-[#FE1801] font-medium tracking-tight italic">
            Registrations are open now
          </p>
          {/* CTA Button */}
          <button
            onClick={() => router.push("/event/6aac3ba84288692be53536f5")}
            className={`
                  my-2
                  py-2 px-4
                  bg-[#FE1801] hover:bg-[#FE3B26]
                  text-white text-sm uppercase tracking-widest font-black
                  transition-all active:scale-95 rounded-lg
                  shadow-[0_4px_14px_rgba(254,24,1,0.5)] hover:shadow-[0_6px_20px_rgba(254,24,1,0.7)]
                  disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer
                `}
          >
            Register Now
          </button>
        </div>
      </div>
    </section>
  );
}
