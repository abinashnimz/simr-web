"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ExIconTrophy,
  ExIconGlobe,
  ExIconBracketType,
  ExIconTournamentType,
  ExIconPlayerBase,
  ExButton,
  ExModal,
  ExIconDiscord,
} from "@/app/(components)/ui";
import { authService } from "@/services/auth";
import { tournamentService } from "@/services/tournament";
import { toast } from "sonner";
import { AlertTriangle, MapPin } from "lucide-react";

export interface EventCardProps {
  id: string;
  name: string;
  game: string;
  organizer: string;
  date: string;
  prizePool: string;
  participants?: number;
  maxParticipants: number;
  mode: "online" | "offline";
  imageUrl: string;
  format: string;
  tournamentType: string;
  context: "landing" | "dashboard";
  status?: "live" | "upcoming" | "completed";
  externalLink?: string;
  locationLink?: string;
  locations?: { name: string; link: string }[];
  isComingSoon?: boolean;
  isOwn?: boolean;
  redirectionLink?: string;
  registrationStart?: string;
  registrationEnd?: string;
  variant?: "default" | "featured"; // Added variant prop
}

export const EventCard: React.FC<EventCardProps & { isActive?: boolean }> = ({
  id,
  name,
  game,
  organizer,
  date,
  prizePool,
  participants,
  maxParticipants,
  mode,
  imageUrl,
  format,
  tournamentType,
  context,
  status,
  locationLink,
  locations,
  isComingSoon,
  isOwn,
  redirectionLink,
  registrationStart,
  registrationEnd,
  variant = "default", // Default to standard styling
  isActive = true, // Default to true for non-carousel usage
}) => {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [isJoined, setIsJoined] = React.useState(false); // Add state for joined status
  const [showSuccessModal, setShowSuccessModal] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState("");
  const [showErrorModal, setShowErrorModal] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");

  const handleViewMore = () => {
    if (isOwn === false && redirectionLink) {
      window.open(redirectionLink, '_blank');
      return;
    }
    router.push(`/event/${id}`);
  };

  const handleJoin = async () => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;

    if (!token) {
      router.push(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }

    setLoading(true);
    try {
      // 1. Get user details from localStorage
      const username = localStorage.getItem("username");
      const email = localStorage.getItem("email");
      const fullName = localStorage.getItem("fullName");
      const country = localStorage.getItem("country");

      if (!username || !email || !fullName || !country) {
        const missing = [];
        if (!email) missing.push("Email");
        if (!fullName) missing.push("Full Name");
        if (!country) missing.push("Country");

        toast.error(`Missing profile data: ${missing.join(", ")}. Please sign up again or contact support.`);
        // setErrorMessage(`Missing profile data: ${missing.join(", ")}. Please sign up again or contact support.`);
        // setShowErrorModal(true);
        setLoading(false);
        return;
      }

      // 2. Join Tournament
      const joinRes = await tournamentService.joinTournament(id, {});

      if (joinRes.ok) {
        toast.success(joinRes.message || "Tournament Joined Successfully.");
        setIsJoined(true); // Update state to Joined
        // setSuccessMessage(joinRes.message || "Tournament Joined Successfully.");
        // setShowSuccessModal(true);
      } else {
        toast.error(joinRes.message || "Failed to join tournament");
        // setErrorMessage(joinRes.message || "Failed to join tournament");
        // setShowErrorModal(true);
      }
    } catch (error) {
      console.error("Join error:", error);
      toast.error("An error occurred while joining");
      // setErrorMessage("An error occurred while joining");
      // setShowErrorModal(true);
    } finally {
      setLoading(false);
    }
  };

  // Styles based on variant
  const isFeatured = variant === "featured";
  const containerClasses = isFeatured
    ? "bg-black border border-white/10 hover:border-white/20 shadow-2xl"
    : "bg-[#4d1111] border border-[#300909] hover:border-[#661515] shadow-[0_8px_20px_rgba(0,0,0,0.35)] hover:shadow-[0_0_25px_rgba(77,17,17,0.28)]";

  return (
    <motion.div
      whileHover={isFeatured ? {} : { scale: 1.02 }}
      whileTap={isFeatured ? {} : { scale: 0.99 }}
      className={`
        group relative rounded-2xl overflow-hidden h-full
        transition-all duration-300
        ${containerClasses}
      `}
    >
      {/* Full Image Background with Landscape Aspect Ratio */}
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0">
          {imageUrl && imageUrl.trim() !== "" ? (
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, 50vw"
              unoptimized
            />
          ) : (
            <div className="w-full h-full bg-linear-to-br from-crimson-900/20 to-black flex items-center justify-center">
              <span className="text-white/30 text-4xl font-bold">{game || "Tournament"}</span>
            </div>
          )}
          {/* Gradient overlay - stronger at bottom for text readability */}
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-radial-to-t from-[#FE1801]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Content Overlay - Bottom Section */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-4 md:p-6 flex flex-col gap-3">

          {/* Always Visible: Game Tag and Title */}
          <div className="flex flex-col gap-2">
            {/* Game Tag */}
            <div className="flex flex-wrap gap-2">
              {game && game !== "TBA" && (
                <span className="px-2 py-1 bg-[#FE1801] text-white text-[9px] font-black uppercase tracking-widest italic rounded-sm">
                  {game}
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-sm md:text-base lg:text-lg font-black text-white uppercase italic leading-tight group-hover:text-[#FE1801] transition-colors duration-300">
              {name}
            </h3>
          </div>

          {/* Animated on Hover (Desktop) / Always Visible (Mobile): Date and Button */}
          <div className="flex flex-col gap-3 max-h-40 opacity-100 md:max-h-0 md:opacity-0 overflow-hidden md:group-hover:max-h-40 md:group-hover:opacity-100 transition-all duration-400 ease-in-out">

            {/* Date */}
            {date && date !== "TBA" && (
              <div className="flex items-center gap-2 pt-2 border-t border-white/20">
                <span className="text-sm font-medium text-white/90 uppercase tracking-wider">{date}</span>
              </div>
            )}

            {/* Action Button */}
            {isFeatured ? (
              <button
                onClick={isActive ? handleViewMore : undefined}
                disabled={!isActive || isComingSoon}
                className={`
                  w-full py-2 px-4 
                  bg-[#FE1801] hover:bg-[#FE3B26] 
                  text-white text-sm uppercase tracking-widest font-black
                  transition-all active:scale-95 rounded-lg
                  shadow-[0_4px_14px_rgba(254,24,1,0.5)] hover:shadow-[0_6px_20px_rgba(254,24,1,0.7)]
                  disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer
                `}
              >
                {isComingSoon ? "COMING SOON" : "VIEW MORE"}
              </button>
            ) : (
              <div
                className="scale-[0.75] origin-center"
                onClick={(e) => e.stopPropagation()}
              >
                <ExButton onClick={handleViewMore} disabled={isComingSoon}>
                  {isComingSoon ? "COMING SOON" : "VIEW MORE"}
                </ExButton>
              </div>
            )}
          </div>
        </div>

        {/* Animated Light Sweep Effect */}
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-2xl">
          <div className="absolute top-0 -left-full w-full h-full bg-linear-to-r from-transparent via-white/10 to-transparent -skew-x-12 transition-all duration-1000 group-hover:left-full" />
        </div>
      </div>

      {/* Success Modal */}
      {/* <ExModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Success!"
      >
        <div className="flex flex-col gap-6 items-center text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-2">
            <ExIconTrophy className="w-8 h-8 text-green-500" />
          </div>

          <p className="text-gray-300 text-lg">
            {successMessage}
          </p>

          <div className="w-full h-px bg-white/10" />

          <div className="flex flex-col gap-3 w-full">
            <p className="text-sm text-gray-400">
              {mode === "offline" ? "Visit our offline location for tournament" : "Join our discord for tournament related updates"}
            </p>

            {mode === "offline" ? (
              <>
                {locations && locations.length > 0 ? (
                  locations.map((loc, index) => (
                    <a
                      key={index}
                      href={loc.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      <ExButton
                        variant="classic"
                        className="w-full flex items-center justify-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] border-none bg-none!"
                      >
                        <MapPin className="w-5 h-5" />
                        View Location ({loc.name})
                      </ExButton>
                    </a>
                  ))
                ) : locationLink ? (
                  <a
                    href={locationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <ExButton
                      variant="classic"
                      className="w-full flex items-center justify-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] border-none bg-none!"
                    >
                      <MapPin className="w-5 h-5" />
                      View Location
                    </ExButton>
                  </a>
                ) : null}
              </>
            ) : (
              <a
                href={process.env.NEXT_PUBLIC_DISCORD_LINK || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <ExButton
                  variant="classic"
                  className="w-full flex items-center justify-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] border-none bg-none!"
                >
                  <ExIconDiscord className="w-5 h-5" />
                  Join Discord Server
                </ExButton>
              </a>
            )}
          </div>
        </div>
      </ExModal> */}

      {/* Error Modal */}
      {/* <ExModal
        isOpen={showErrorModal}
        onClose={() => setShowErrorModal(false)}

      >
        <div className="flex flex-col gap-6 items-center text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-2">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>

          <p className="text-gray-300 text-lg">
            {errorMessage}
          </p>

          <div className="w-full h-px bg-white/10" />

          <div className="flex flex-col gap-3 w-full">
            <p className="text-sm text-gray-400">
              {mode === "offline" ? "Visit our offline location for tournament" : "Need help? Join our discord for support"}
            </p>

            {mode === "offline" ? (
              <>
                {locations && locations.length > 0 ? (
                  locations.map((loc, index) => (
                    <a
                      key={index}
                      href={loc.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      <ExButton
                        variant="classic"
                        className="w-full flex items-center justify-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] border-none !bg-none"
                      >
                        <MapPin className="w-5 h-5" />
                        View Location ({loc.name})
                      </ExButton>
                    </a>
                  ))
                ) : locationLink ? (
                  <a
                    href={locationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <ExButton
                      variant="classic"
                      className="w-full flex items-center justify-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] border-none !bg-none"
                    >
                      <MapPin className="w-5 h-5" />
                      View Location
                    </ExButton>
                  </a>
                ) : null}
              </>
            ) : (
              <a
                href={process.env.NEXT_PUBLIC_DISCORD_LINK || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <ExButton
                  variant="classic"
                  className="w-full flex items-center justify-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] border-none !bg-none"
                >
                  <ExIconDiscord className="w-5 h-5" />
                  Join Discord Server
                </ExButton>
              </a>
            )}

            <ExButton onClick={() => setShowErrorModal(false)} className="w-full">
              Close
            </ExButton>
          </div>
        </div>
      </ExModal> */}
    </motion.div>
  );
};