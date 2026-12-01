"use client";

import React, { useState, useRef, useEffect } from "react";
import DOMPurify from "dompurify";
import { useParams } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/app/(components)/(layout)/Header";
import Footer from "@/app/(components)/(layout)/Footer";
import { TOURNAMENTS, TournamentDetail } from "@/app/(data)/tournaments";
import { TournamentLeaderboard } from "@/app/(components)/shared/TournamentLeaderboard";
import { ExButton } from "@/app/(components)/ui";
import { tournamentService } from "@/services/tournament";
import { toast } from "sonner";
import { Trophy, ScrollText, BarChart3, Clock, Users, Globe, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { JoinTournamentModal } from "@/app/(components)/shared/JoinTournamentModal";
import { TournamentJoinSuccessModal } from "@/app/(components)/shared/TournamentJoinSuccessModal";

type TabType = "overview" | "prizepool" | "schedule" | "rules" | "leaderboard" | "participants";

export default function TournamentDetailPage() {
  const { id } = useParams();
  const [tournament, setTournament] = useState<TournamentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [joinLoading, setJoinLoading] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // hasJoined is now driven entirely by the API's joinStatus field
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const tabContainerRef = useRef<HTMLDivElement>(null);
  const scrollCheckTimer = useRef<NodeJS.Timeout | null>(null);

  const formatDate = (dateStr: string | null | undefined): string => {
    if (!dateStr) return "TBA";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "TBA";
    const day = date.getDate();
    const suffix =
      day === 1 || day === 21 || day === 31 ? "st"
        : day === 2 || day === 22 ? "nd"
          : day === 3 || day === 23 ? "rd"
            : "th";
    const month = date.toLocaleString("en-US", { month: "long" });
    return `${day}${suffix} ${month} ${date.getFullYear()}`;
  };

  useEffect(() => {
    const fetchTournament = async () => {
      setLoading(true);
      const paramId = Array.isArray(id) ? id[0] : id;

      if (!paramId) {
        setLoading(false);
        return;
      }

      try {

        const response = await tournamentService.getTournamentById(paramId);


        if (response.ok && response.data) {

          const rawData: any = response.data;

          let foundTournament: any = rawData;

          if (Array.isArray(rawData)) {
            foundTournament = rawData[0];
          } else if ((rawData as any).tournament) {

            foundTournament = (rawData as any).tournament;
            if ((rawData as any).participatedPlayers) {
              foundTournament.participants = (rawData as any).participatedPlayers;
            }
          } else if ((rawData as any).data) {
            if (Array.isArray((rawData as any).data)) {
              foundTournament = (rawData as any).data[0];
            } else {
              foundTournament = (rawData as any).data;
            }
          }

          if (!foundTournament) {
            // console.error("❌ No tournament data found in response");

            setTournament(null);
            return;
          }



          if (foundTournament.participants) {

          }


          const processedTournament: any = {
            ...foundTournament,
            id: foundTournament.id || foundTournament._id,
            _id: foundTournament._id || foundTournament.id,
            eventId: foundTournament.eventId || (typeof foundTournament.event === 'object' ? (foundTournament.event?._id || foundTournament.event?.id) : foundTournament.event) || "",
            name: foundTournament.name || "TBA",
            game: typeof foundTournament.game === 'object' ? (foundTournament.game.shortName || foundTournament.game.name || "TBA") : (foundTournament.game || "TBA"),

            imageUrl: foundTournament.assets?.desktopBanner || foundTournament.assets?.desktopThumbnail || foundTournament.imageUrl || foundTournament.thumbnail || "/images/games/gt7.jpg",
            desktopImage: foundTournament.assets?.desktopBanner || foundTournament.assets?.desktopThumbnail || foundTournament.imageUrl || foundTournament.thumbnail || "/images/games/gt7.jpg",
            mobileImage: foundTournament.assets?.mobileBanner || foundTournament.assets?.mobileThumbnail || (foundTournament.assets?.desktopBanner || foundTournament.assets?.desktopThumbnail || foundTournament.imageUrl || foundTournament.thumbnail || "/images/games/gt7.jpg"),
            logo: foundTournament.assets?.logo || foundTournament.logo || "",

            registrationStart: typeof foundTournament.registrationStart === 'string'
              ? formatDate(foundTournament.registrationStart)
              : (foundTournament.schedule?.registrationStart ? formatDate(foundTournament.schedule.registrationStart) : "TBA"),
            registrationStartRaw: typeof foundTournament.registrationStart === 'string'
              ? foundTournament.registrationStart
              : (foundTournament.schedule?.registrationStart || null),
            registrationEnd: typeof foundTournament.registrationEnd === 'string'
              ? formatDate(foundTournament.registrationEnd)
              : (foundTournament.schedule?.registrationEnd ? formatDate(foundTournament.schedule.registrationEnd) : "TBA"),
            tournamentStart: foundTournament.schedule?.tournamentStart
              ? formatDate(foundTournament.schedule.tournamentStart)
              : ((foundTournament.date && foundTournament.date.includes("-") ? foundTournament.date.split("-")[0].trim() : "TBA")),
            tournamentEnd: foundTournament.schedule?.tournamentEnd
              ? formatDate(foundTournament.schedule.tournamentEnd)
              : ((foundTournament.date && foundTournament.date.includes("-") ? foundTournament.date.split("-")[1].trim() : "TBA")),
            time: typeof foundTournament.time === 'string' ? foundTournament.time : (foundTournament.schedule?.time || "TBA"),

            schedule: typeof foundTournament.schedule === 'string'
              ? foundTournament.schedule
              : (typeof foundTournament.schedule === 'object' ? JSON.stringify(foundTournament.schedule) : undefined),
            scheduleObj: typeof foundTournament.schedule === 'object' ? foundTournament.schedule : undefined,

            rules: typeof foundTournament.rules === 'string'
              ? foundTournament.rules
              : (typeof foundTournament.rules === 'object' ? JSON.stringify(foundTournament.rules) : undefined),

            overview: (foundTournament as any).description || (typeof foundTournament.overview === 'string'
              ? foundTournament.overview
              : (typeof foundTournament.overview === 'object' ? JSON.stringify(foundTournament.overview) : undefined)),
            participantsList: Array.isArray(foundTournament.participants) ? foundTournament.participants : [],
            participants: Array.isArray(foundTournament.participants) ? foundTournament.participants.length : (typeof foundTournament.participants === 'number' ? foundTournament.participants : 0),

            prizePool: foundTournament.totalPrizePool || foundTournament.totalprizepool || foundTournament.prizePool || foundTournament.prizepool ||
              (Array.isArray(foundTournament.prizes) && foundTournament.prizes.length > 0
                ? (foundTournament.prizes.find((p: any) => Number(p.position) === 1)?.prize || foundTournament.prizes[0]?.prize || "TBA")
                : "TBA"),
            prizes: Array.isArray(foundTournament.prizes) ? foundTournament.prizes : [],
            status: foundTournament.status || "upcoming",
            format: foundTournament.format || "TBA",
            tournamentType: foundTournament.tournamentType || "TBA",
            buttonText: foundTournament.buttonText,
            redirectionLink: foundTournament.redirectionLink,
            rulesLink: foundTournament.rulesLink,
            joinStatus: foundTournament.joinStatus || "not-joined",
            registrationFields: foundTournament.registrationFields || [],
            successFields: foundTournament.successFields || null,
          };
          console.log("Processed Tournament Data:", processedTournament);
          setTournament(processedTournament);
          // Drive join button state from API response — not localStorage
          setHasJoined(processedTournament.joinStatus === "joined");
        } else {
          console.warn(" TournamentDetailPage Not found in API");

          setTournament(null);
        }
      } catch (error) {
        // console.error(" TournamentDetailPage - API failed", error);
        setTournament(null);
      } finally {
        setLoading(false);
      }
    };

    void fetchTournament();
  }, [id]);

  const checkScroll = () => {
    if (tabContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(Math.ceil(scrollLeft) < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    // Defer checkScroll to ensure DOM is fully rendered
    const timer = setTimeout(checkScroll, 0);

    window.addEventListener('resize', checkScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkScroll);

      if (scrollCheckTimer.current) {
        clearTimeout(scrollCheckTimer.current);
      }
    };
  }, [tournament]); // Re-run when tournament data loads

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabContainerRef.current) {
      const scrollAmount = 200;
      tabContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });

      if (scrollCheckTimer.current) {
        clearTimeout(scrollCheckTimer.current);
      }
      scrollCheckTimer.current = setTimeout(checkScroll, 300);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#FE1801] border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-400">Loading tournament...</p>
      </div>
    );
  }

  if (!tournament) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Tournament Not Found</h1>
        <ExButton onClick={() => window.location.href = "/"}>Go Back Home</ExButton>
      </div>
    );
  }

  const handleJoin = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      return;
    }

    if (tournament?.registrationFields && tournament.registrationFields.length > 0) {
      setIsJoinModalOpen(true);
    } else {
      // Directly join if no additional registration fields are required
      void handleModalJoinConfirm({});
    }
  };

  const handleModalJoinConfirm = async (formData: Record<string, string>) => {
    setJoinLoading(true);
    try {
      const paramId = Array.isArray(id) ? id[0] : id;
      const tournamentId = tournament?._id || tournament?.id || paramId;

      if (!tournamentId) {
        toast.error("Invalid tournament ID");
        return;
      }

      const res = await tournamentService.joinTournament(tournamentId, formData);

      if (res.ok) {
        setHasJoined(true);
        setIsJoinModalOpen(false);
        
        if (tournament?.successFields) {
          setIsSuccessModalOpen(true);
        } else {
          toast.success("Successfully joined the tournament!");
        }
      } else {
        toast.error(res.message || "Failed to join tournament");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setJoinLoading(false);
    }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Globe },
    { id: "participants", label: "Participants", icon: Users },
    { id: "prizepool", label: "Prize Pool", icon: Trophy },
    { id: "rules", label: "Rule & Regulation", icon: ScrollText },
    { id: "leaderboard", label: "Leaderboard", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />

      {/* Banner Section */}
      <section className="relative w-full mt-14 md:mt-[76px] bg-black">
        {/* Desktop Banner – fixed viewport height */}
        <div className="hidden md:block relative h-[80vh]">
          <Image
            src={tournament.desktopImage || tournament.imageUrl}
            alt={tournament.name}
            fill
            className="object-cover object-center"
            priority
            unoptimized
          />
        </div>

        {/* Mobile Banner – full portrait, natural height */}
        <div className="block md:hidden w-full relative">
          <Image
            src={tournament.mobileImage || tournament.imageUrl}
            alt={tournament.name}
            width={800}
            height={1100}
            className="w-full h-auto"
            priority
            unoptimized
          />
        </div>
      </section>

      {/* JOIN NOW BUTTON IN TOP SECTION FOR MOBILE */}
      <div className="block md:hidden px-6 pt-4 pb-2 bg-[#050505]">
        {(() => {
          const status = (tournament.status || "").toLowerCase();
          const regStartRaw = (tournament as any).registrationStartRaw;

          const regNotOpenYet =
            regStartRaw && new Date() < new Date(regStartRaw);

          type BtnState = {
            label: string;
            disabled: boolean;
          };

          const getButtonState = (): BtnState => {
            if (joinLoading) {
              return {
                label: "JOINING...",
                disabled: true,
              };
            }

            if (hasJoined) {
              return {
                label: tournament.buttonText || "JOINED",
                disabled: true,
              };
            }

            if (status === "completed") {
              return {
                label: "TOURNAMENT COMPLETED",
                disabled: true,
              };
            }

            if (status === "coming soon") {
              return {
                label: "COMING SOON",
                disabled: true,
              };
            }

            if (status === "draft" || (tournament as any).isDraft) {
              return {
                label: "COMING SOON",
                disabled: true,
              };
            }

            if (regNotOpenYet) {
              return {
                label: "REGISTRATION NOT OPEN",
                disabled: true,
              };
            }

            return {
              label: tournament.buttonText || "JOIN TOURNAMENT",
              disabled: false,
            };
          };

          const { label, disabled } = getButtonState();

          return (
            <ExButton
              onClick={handleJoin}
              disabled={disabled}
              className="
        !w-full
        !h-[42px]
        !rounded-[12px]
        !px-0
        !py-0
        text-center
        justify-center
        cursor-pointer
    "
            >
              {label}
            </ExButton>
          );
        })()}
      </div>
	

      {/* Tournament Title Section */}
      <section className="relative bg-[#050505] px-6 pt-6 pb-2">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#FE1801] font-bold tracking-widest uppercase mb-2">{tournament.game}</p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase mb-4 leading-tight break-words">
              {tournament.name}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content Section with Tabs */}
      <section className="max-w-7xl mx-auto px-6 pt-1 pb-12 md:pt-2 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {/* Tab Navigation */}
            <div className="relative">
              {/* Left Arrow */}
              {showLeftArrow && (
                <button
                  onClick={() => scrollTabs('left')}
                  className="absolute left-0 top-0 bottom-0 z-40 bg-linear-to-r from-[#050505] via-[#050505] to-transparent px-2 flex items-center hover:opacity-80 transition-opacity"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-6 h-6 text-[#FE1801]" />
                </button>
              )}

              {/* Right Arrow */}
              {showRightArrow && (
                <button
                  onClick={() => scrollTabs('right')}
                  className="absolute right-0 top-0 bottom-0 z-40 bg-linear-to-l from-[#050505] via-[#050505] to-transparent px-2 flex items-center hover:opacity-80 transition-opacity"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-6 h-6 text-[#FE1801]" />
                </button>
              )}

              <div
                ref={tabContainerRef}
                onScroll={checkScroll}
                className="flex border-b border-white/10 mb-8 sticky top-22 bg-[#050505] z-30 overflow-x-auto no-scrollbar"
              >
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`
                    flex items-center gap-2 px-4 md:px-6 py-4 text-[10px] md:text-sm font-bold uppercase tracking-widest transition-all relative whitespace-nowrap shrink-0
                    ${activeTab === tab.id ? "text-[#FE1801]" : "text-gray-500 hover:text-white"}
                  `}
                  >
                    <tab.icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FE1801]"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="min-h-[400px]"
              >
                {activeTab === "overview" && (
                  <div className="space-y-4">
                    <h2 className="text-lg md:text-xl font-bold uppercase border-l-4 border-[#FE1801] pl-3 leading-tight">Tournament Overview</h2>
                    <div
                      className="text-gray-400 text-sm md:text-base leading-7 [&_p]:mb-3 [&_strong]:text-white [&_b]:text-white [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:mb-1 [&_a]:text-[#FE1801] [&_a]:underline [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white [&_h4]:text-white w-full overflow-hidden"
                      dangerouslySetInnerHTML={{
                        __html:
                          typeof window !== "undefined"
                            ? DOMPurify.sanitize(
                              tournament.overview ||
                              "Tournament overview to be announced soon."
                            )
                            : tournament.overview || ""
                      }}
                    />
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
                      <div className="bg-white/5 p-4 rounded-xl border border-white/5 cursor-pointer">
                        <h3 className="text-[#FE1801] font-bold uppercase mb-1 text-[10px] tracking-widest">Game</h3>
                        <p className="text-white text-sm font-medium truncate" title={tournament.game || "TBA"}>{tournament.game || "TBA"}</p>
                      </div>
                      <div className="bg-white/5 p-4 rounded-xl border border-white/5 cursor-pointer">
                        <h3 className="text-[#FE1801] font-bold uppercase mb-1 text-[10px] tracking-widest">Format</h3>
                        <p className="text-white text-sm font-medium truncate" title={tournament.format || "TBA"}>{tournament.format || "TBA"}</p>
                      </div>
                      <div className="bg-white/5 p-4 rounded-xl border border-white/5 cursor-pointer">
                        <h3 className="text-[#FE1801] font-bold uppercase mb-1 text-[10px] tracking-widest">Mode</h3>
                        <p className="text-white text-sm font-medium truncate" title={tournament.mode || "TBA"}>{tournament.mode || "TBA"}</p>
                      </div>
                      <div className="bg-white/5 p-4 rounded-xl border border-white/5 cursor-pointer">
                        <h3 className="text-[#FE1801] font-bold uppercase mb-1 text-[10px] tracking-widest">Platform</h3>
                        <p className="text-white text-sm font-medium truncate" title={(tournament as any).platform || "TBA"}>{(tournament as any).platform || "TBA"}</p>
                      </div>
                      <div className="bg-white/5 p-4 rounded-xl border border-white/5 cursor-pointer">
                        <h3 className="text-[#FE1801] font-bold uppercase mb-1 text-[10px] tracking-widest">Location</h3>
                        <p className="text-white text-sm font-medium truncate" title={[(tournament as any).city, (tournament as any).country].filter(Boolean).join(", ") || "TBA"}>
                          {[(tournament as any).city, (tournament as any).country].filter(Boolean).join(", ") || "TBA"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "participants" && (
                  <div className="space-y-6">
                    <h2 className="text-lg md:text-xl font-bold uppercase border-l-4 border-[#FE1801] pl-4">Participants</h2>
                    {tournament.participantsList && tournament.participantsList.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tournament.participantsList.map((participant: any, idx: number) => (
                          <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center gap-4 min-w-0">
                            <div className="w-10 h-10 rounded-full bg-[#FE1801]/20 flex items-center justify-center text-[#FE1801] font-bold shrink-0">
                              {participant.username ? participant.username.charAt(0).toUpperCase() : "P"}
                            </div>
                            <span 
                              className="text-white font-medium truncate" 
                              title={participant.username || participant.name || "Unknown Player"}
                            >
                              {participant.username || participant.name || "Unknown Player"}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-white/5 p-8 rounded-xl border border-white/5 text-center">
                        <Users className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-400">No participants yet. Be the first to join!</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "prizepool" && (
                  <div className="space-y-6">
                    <h2 className="text-lg md:text-xl font-bold uppercase border-l-4 border-[#FE1801] pl-4">Prize Pool</h2>
                    <div className="bg-white/5 p-8 rounded-xl border border-white/5">
                      <div className="text-center mb-8">
                        <Trophy className="w-16 h-16 text-[#FE1801] mx-auto mb-4" />
                        <p className="text-xl md:text-2xl font-black text-white mb-2">{tournament.prizePool}</p>
                        <p className="text-gray-400 text-sm uppercase tracking-widest">Total Prize Pool</p>
                      </div>

                      {(tournament as any).prizes && (tournament as any).prizes.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                          {[...(tournament as any).prizes]
                            .sort((a: any, b: any) => Number(a.position) - Number(b.position))
                            .map((prize: any, idx: number) => {
                              const position = typeof prize === 'string' ? idx + 1 : (prize.position ?? idx + 1);
                              const medal =
                                Number(position) === 1 ? '🥇'
                                  : Number(position) === 2 ? '🥈'
                                    : Number(position) === 3 ? '🥉'
                                      : null;
                              const isTop3 = Number(position) <= 3;
                              return (
                                <div
                                  key={idx}
                                  className={`relative bg-white/5 p-5 rounded-xl border flex flex-col items-center justify-center text-center gap-2 transition-all duration-300
                                    ${isTop3 ? 'border-yellow-400/30 shadow-[0_0_20px_rgba(250,204,21,0.1)]' : 'border-white/5'}`}
                                >
                                  {medal ? (
                                    <span className="text-4xl leading-none">{medal}</span>
                                  ) : (
                                    <span className="text-[#FE1801] font-black text-2xl">#{position}</span>
                                  )}
                                  <span className={`font-bold text-sm uppercase tracking-widest ${isTop3 ? 'text-yellow-400' : 'text-gray-400'}`}>
                                    {Number(position) === 1 ? '1st Place'
                                      : Number(position) === 2 ? '2nd Place'
                                        : Number(position) === 3 ? '3rd Place'
                                          : `#${position} Place`}
                                  </span>
                                  <span className="text-white font-black text-md">
                                    {typeof prize === 'string' ? prize : (prize.prize || prize.reward || prize.amount || 'TBA')}
                                  </span>
                                </div>
                              );
                            })}

                        </div>
                      )}
                    </div>
                  </div>
                )}


                {activeTab === "rules" && (
                  <div className="space-y-6">
                    <h2 className="text-lg md:text-xl font-bold uppercase border-l-4 border-[#FE1801] pl-4">Rules & Regulations</h2>
                    <div className="bg-white/5 p-8 rounded-xl border border-white/5">
                      <pre className="text-gray-400 leading-relaxed text-sm md:text-base whitespace-pre-wrap font-sans">
                        {tournament.rules || "Click ‘View More’ to see the official rules & regulations."}
                      </pre>
                      {((tournament as any).redirectionLink || (tournament as any).rulesLink) && (
                        <div className="mt-6 flex justify-end">
                          <ExButton
                            onClick={() => {
                              let url = (tournament as any).redirectionLink || (tournament as any).rulesLink;
                              if (!url.startsWith("http://") && !url.startsWith("https://")) {
                                url = `https://${url}`;
                              }
                              window.open(url, '_blank');
                            }}
                            variant="primary"
                          >
                            VIEW MORE
                          </ExButton>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === "leaderboard" && (
                  <div className="space-y-6">
                    <h2 className="text-lg md:text-xl font-bold uppercase border-l-4 border-[#FE1801] pl-4">Current Rankings</h2>
                    <TournamentLeaderboard eventId={(tournament as any).eventId || (typeof (tournament as any).event === 'object' ? (tournament as any).event?._id || (tournament as any).event?.id : (tournament as any).event) || ""} tournamentId={tournament._id || tournament.id || ""} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 sticky top-30">
              <h3 className="text-xl font-bold uppercase mb-6">Registration</h3>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Starts</span>
                  <span className="text-white">{tournament.registrationStart || "TBA"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Ends</span>
                  <span className="text-white">{tournament.registrationEnd || "TBA"}</span>
                </div>

                <div className="w-full h-px bg-white/10 my-6" />

                <h3 className="text-xl font-bold uppercase mb-6">Tournament</h3>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Starts</span>
                    <span className="text-white">{tournament.tournamentStart || "TBA"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Ends</span>
                    <span className="text-white">{tournament.tournamentEnd || "TBA"}</span>
                  </div>
                  {tournament.time && tournament.time !== "TBA" && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Time</span>
                      <span className="text-white">{tournament.time}</span>
                    </div>
                  )}
                </div>

                <div className="w-full h-px bg-white/10 my-6" />

                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Status</span>
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${tournament.status === 'live' ? 'bg-red-500/20 text-red-500' :
                    tournament.status === 'completed' ? 'bg-gray-500/20 text-gray-500' :
                      'bg-green-500/20 text-green-500'
                    }`}>
                    {tournament.status}
                  </span>
                </div>
              </div>

              {(() => {
                const status = (tournament.status || "").toLowerCase();
                const regStartRaw = (tournament as any).registrationStartRaw;
                const regNotOpenYet = regStartRaw && new Date() < new Date(regStartRaw);

                // Compute button label + disabled from API status
                type BtnState = { label: string; disabled: boolean };
                const getButtonState = (): BtnState => {
                  if (joinLoading) return { label: "JOINING...", disabled: true };
                  if (hasJoined) return { label: tournament.buttonText || "JOINED", disabled: true };
                  if (status === "completed") return { label: "TOURNAMENT COMPLETED", disabled: true };
                  if (status === "coming soon") return { label: "COMING SOON", disabled: true };
                  if (status === "draft" || (tournament as any).isDraft) return { label: "COMING SOON", disabled: true };
                  if (regNotOpenYet) return { label: "REGISTRATION NOT OPEN", disabled: true };
                  return { label: tournament.buttonText || "JOIN TOURNAMENT", disabled: false };
                };

                const { label, disabled } = getButtonState();

                return (
                  <ExButton
                    onClick={handleJoin}
                    className="w-full py-4 text-center justify-center! cursor-pointer"
                    disabled={disabled}
                  >
                    {label}
                  </ExButton>
                );
              })()}

              <p className="text-[10px] text-gray-500 text-center mt-4 uppercase tracking-tighter">
                By joining, you agree to the tournament rules.
              </p>
            </div>
          </div>

        </div>
      </section>

      <Footer />

      <JoinTournamentModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        onJoin={handleModalJoinConfirm}
        loading={joinLoading}
        registrationFields={tournament.registrationFields || []}
      />

      {tournament.successFields && (
        <TournamentJoinSuccessModal
          isOpen={isSuccessModalOpen}
          onClose={() => setIsSuccessModalOpen(false)}
          successFields={tournament.successFields}
        />
      )}
    </div>
  );
}
