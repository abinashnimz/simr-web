"use client";

import React from "react";
import Image from "next/image";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, Calendar, ExternalLink } from "lucide-react";

interface EventTournamentCardProps {
  id: string;
  name: string;
  game: string;
  date: string;
  prizePool: string;
  mode: string;
  imageUrl: string;
  status?: string;
  redirectionLink?: string;
}

export const EventTournamentCard: React.FC<EventTournamentCardProps> = ({
  id,
  name,
  game,
  date,
  prizePool,
  mode,
  imageUrl,
  status = "Upcoming",
  redirectionLink,
}) => {


  const CardContent = () => (
    <>
      {/* Main Card Container */}
      <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-[#0a0a0a] border border-white/5 shadow-2xl transition-all duration-500 group-hover:border-[#FE1801]/40 group-hover:shadow-[#FE1801]/10">

        {/* Image Section */}
        <div className="absolute inset-0 z-0">
          <Image
            src={imageUrl || "/images/games/gt7.jpg"}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
          />
          {/* Multi-layered gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
          <div className="absolute inset-0 bg-radial-to-t from-[#FE1801]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Card Content */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-4 flex flex-col gap-4">
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-[#FE1801] text-white text-[10px] font-black uppercase tracking-widest italic rounded-sm">
              {game}
            </span>
            <span className="px-3 py-1 bg-white/5 border border-white/10 text-white/70 text-[10px] font-bold uppercase tracking-widest backdrop-blur-md rounded-sm">
              {mode}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-black text-white uppercase italic leading-tight group-hover:text-[#FE1801] transition-colors duration-300">
            {name}
          </h3>

          {/* Dynamic Action Area */}
          <div className="relative mt-2 overflow-hidden rounded-lg group/btn">
            <div className="flex items-center justify-between py-3 px-4 bg-white/5 border border-white/10 group-hover/btn:bg-[#FE1801] transition-all duration-300">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white italic">
                VIEW DETAILS
              </span>
              <ExternalLink className="w-4 h-4 text-white/40 group-hover/btn:text-white transition-colors" />
            </div>
          </div>
        </div>

        {/* Animated Light Sweep Effect */}
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-2xl">
          <div className="absolute top-0 -left-full w-full h-full bg-linear-to-r from-transparent via-white/10 to-transparent -skew-x-12 transition-all duration-1000 group-hover:left-full" />
        </div>
      </div>

      {/* Subtle glow behind the card */}
      <div className="absolute -inset-2 bg-[#FE1801]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
    </>
  );



  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.5 }}
      className="group relative cursor-pointer"
    >
      <Link href={`/tournaments/${id}`} className="block w-full h-full">
        <CardContent />
      </Link>
    </motion.div>
  );
};