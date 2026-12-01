"use client";

import React, { useState, useEffect } from "react";
import DOMPurify from "dompurify";
import { useParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import Header from "@/app/(components)/(layout)/Header";
import Footer from "@/app/(components)/(layout)/Footer";
import { EventTournamentCard } from "@/app/(components)/shared/EventTournamentCard";
import { eventService, Event } from "@/services/event";
import { tournamentService } from "@/services/tournament";
import { ExButton } from "@/app/(components)/ui";
import { Trophy, Calendar, MapPin } from "lucide-react";


// PartnerCard component with fallback image handling
function PartnerCard({ partners }: { partners: any }) {
    const logoToUse = partners.thumbnail || partners.logo || "";

    const logoSrc = logoToUse.startsWith('http') || logoToUse.startsWith('/')
        ? logoToUse
        : `/images/partners/${logoToUse}.png`;

    return (
        <a href={partners.websiteLink} target="_blank" rel="noopener noreferrer"
            className="relative w-24 md:w-32 h-10 md:h-12 flex items-center justify-center transition-all duration-300 group"
        >
            <Image
                src={logoSrc} alt={partners.name || "Partner Logo"} fill
                sizes="(max-width: 768px) 96px, 128px"
                className="object-contain opacity-60 group-hover:opacity-100 transition-opacity" // Removed filters
                onError={(e) => {
                    // console.error(`PartnerCard [${partners.name}] Error loading image:`, e);
                }}
                priority
                unoptimized
            />
        </a>
    );
}

export default function EventDetailPage() {
    const { id } = useParams();
    const [event, setEvent] = useState<Event | null>(null);
    const [tournaments, setTournaments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const paramId = Array.isArray(id) ? id[0] : id;
            if (!paramId) return;

            try {

                let fetchId = paramId;
                const dashIndex = paramId.lastIndexOf('-');
                if (dashIndex !== -1) {
                    const potentialId = paramId.substring(dashIndex + 1);

                    if (potentialId.length >= 10) {
                        fetchId = potentialId;
                    }
                }




                const response = await eventService.getDetailedEventById(fetchId);


                let detailedDataFound = false;

                if (response.ok && response.data) {
                    const apiResponse: any = response.data;

                    let eventData = apiResponse.event || apiResponse.data?.event;


                    if (Array.isArray(eventData) && eventData.length > 0) {
                        eventData = eventData[0];
                    }
                    const tournamentData = apiResponse.tournaments || apiResponse.tournament || apiResponse.data?.tournaments || apiResponse.data?.tournament;

                    if (eventData) {
                        setEvent(eventData);
                        detailedDataFound = true;
                        let tournamentsList = tournamentData || [];
                        if (!Array.isArray(tournamentsList) && (tournamentsList as any).data) {
                            tournamentsList = (tournamentsList as any).data;
                        } else if (!Array.isArray(tournamentsList) && tournamentsList) {

                            tournamentsList = [tournamentsList];
                        }

                        if (Array.isArray(tournamentsList) && tournamentsList.length > 0) {
                            setTournaments(tournamentsList);
                        } else {

                            const tournamentRes = await tournamentService.getAllTournaments();

                            let allTournaments = [];
                            if (tournamentRes.ok && tournamentRes.data) {
                                allTournaments = Array.isArray(tournamentRes.data)
                                    ? tournamentRes.data
                                    : ((tournamentRes.data as any).data || []);
                            }

                            if (allTournaments.length > 0) {
                                const filtered = allTournaments.filter((t: any) =>
                                    t.eventId === fetchId ||
                                    t.event?._id === fetchId ||
                                    t.event === fetchId ||
                                    t._id === fetchId
                                );
                                setTournaments(filtered);
                            } else {
                                setTournaments([]);
                            }
                        }
                    }
                }

                if (!detailedDataFound) {

                    const eventRes = await eventService.getEventById(fetchId);
                    if (eventRes.ok && eventRes.data) {
                        const eventData = eventRes.data;
                        setEvent(eventData);

                        const tournamentRes = await tournamentService.getAllTournaments();
                        let allTournaments = [];
                        if (tournamentRes.ok && tournamentRes.data) {
                            allTournaments = Array.isArray(tournamentRes.data)
                                ? tournamentRes.data
                                : ((tournamentRes.data as any).data || []);
                        }

                        if (allTournaments.length > 0) {
                            const filtered = allTournaments.filter((t: any) =>
                                t.eventId === fetchId ||
                                t.event?._id === fetchId ||
                                t.event === fetchId
                            );
                            setTournaments(filtered);
                        } else {
                            setTournaments([]);
                        }
                    }
                }
            } catch (error) {
                // console.error("❌ Error fetching event data:", error);
            } finally {
                setLoading(false);
            }
        };

        void fetchData();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
                <div className="w-16 h-16 border-4 border-[#FE1801] border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-400">Loading event details...</p>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
                <h1 className="text-4xl font-bold mb-4 uppercase tracking-tighter">Event Not Found</h1>
                <ExButton onClick={() => window.location.href = "/"}>Back to Home</ExButton>
            </div>
        );
    }

    const desktopImage = event.assets?.desktopBanner || event.assets?.desktopThumbnail || (event as any).desktopThumbnail || event.imageUrl || "/images/games/gt7.jpg";
    const mobileImage = event.assets?.mobileBanner || event.assets?.mobileThumbnail || (event as any).mobileThumbnail || desktopImage;

    return (
        <div className="min-h-screen bg-[#050505] text-white">
            <Header />

            {/* 1. Event Banner */}
            <section className="relative w-full mt-14 md:mt-[76px] bg-black">
                {/* Desktop Banner – fixed viewport height */}
                <div className="hidden md:block relative h-[80vh]">
                    <Image
                        src={desktopImage}
                        alt={event.name || "Event Desktop Banner"}
                        fill
                        className="object-cover object-center"
                        priority
                        unoptimized
                    />
                </div>

                {/* Mobile Banner – full portrait, natural height */}
                <div className="block md:hidden w-full relative">
                    <Image
                        src={mobileImage}
                        alt={event.name || "Event Mobile Banner"}
                        width={800}
                        height={1100}
                        className="w-full h-auto"
                        priority
                        unoptimized
                    />
                </div>
            </section>

            {/* 2. Event Title Section */}
            <section className="relative bg-[#050505] p-6">
                <div className="max-w-7xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase mb-8 leading-tight tracking-tight italic drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] break-words">
                            {event.name}
                        </h1>

                        <div className="flex flex-wrap gap-8 items-center">
                            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-white/10 shadow-2xl">
                                <Calendar className="w-5 h-5 text-[#FE1801] shrink-0" />
                                <span className="font-bold uppercase tracking-widest text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
                                    {event.startDate ? new Date(event.startDate).toLocaleDateString('en-GB', {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric'
                                    }) : "TBA"} — {event.endDate ? new Date(event.endDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "TBA"}
                                </span>
                            </div>

                            {event.location ? (
                                <div className="flex items-center gap-3 text-white/60 hover:text-white transition-colors cursor-default">
                                    <MapPin className="w-5 h-5 text-[#FE1801]" />
                                    <span className="font-bold uppercase tracking-widest text-xs md:text-sm">{event.location}</span>
                                </div>
                            ) : event.status && (
                                <div className="flex items-center gap-3 text-white/60 hover:text-white transition-colors cursor-default">
                                    <span className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest ${event.status === 'live' ? 'bg-red-500 text-white' : 'bg-white/10 text-white/70'
                                        }`}>
                                        {event.status}
                                    </span>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 3. Partners Section */}
            {event.partners && event.partners.length > 0 && (
                <div className="relative z-20 mt-8">
                    <div className="shrink-0 text-center bg-black/60 py-2">
                        <div className="text-white uppercase tracking-tight font-light text-base italic">
                            Partners
                        </div>
                    </div>
                    <section className="relative py-8 mb-12 bg-black border-y border-white/10 overflow-hidden z-20 font-exo">
                        <div className="mx-auto max-w-full px-4 flex flex-col items-center gap-8">
                            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-20">
                                {event.partners.map((partners) => (
                                    <PartnerCard key={partners._id} partners={partners} />
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            )}

            {/* 4. Event Description */}
            <section className="relative max-w-7xl mx-auto px-6 py-12 md:py-16">
                {/* Thin top rule */}
                <div className="h-px w-full bg-white/8 mb-10" />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Header row */}
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-1 h-10 bg-[#FE1801] rounded-full shrink-0" />
                        <div>
                            <p className="text-[#FE1801] text-[10px] font-black uppercase tracking-[0.25em] mb-0.5">Event Overview</p>
                            <h2 className="text-lg md:text-xl font-black uppercase tracking-tight text-white leading-tight">
                                About the <span className="text-[#FE1801]">Event</span>
                            </h2>
                        </div>
                    </div>

                    {/* Description body */}
                    <div
                        className="text-gray-400 text-sm md:text-base leading-7 [&_p]:mb-3 [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1 w-full overflow-hidden"
                        dangerouslySetInnerHTML={{
                            __html: typeof window !== "undefined" ? DOMPurify.sanitize(
                                event.description || event.overview ||
                                "Experience the pinnacle of competitive sim racing and esports culture. This event brings together world-class athletes and passionate fans for an unforgettable spectacle of speed and skill."
                            ) : (event.description || event.overview || "")
                        }}
                    />
                </motion.div>

                {/* Thin bottom rule */}
                <div className="h-px w-full bg-white/8 mt-10" />
            </section>


            {/* 5. Event Tournament */}
            <section className="relative bg-[#080808] py-16 md:py-32 px-4 md:px-6 border-y border-white/5">
                {/* Background stylized text */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 hidden sm:block text-[15vw] md:text-[20vw] font-black text-white/2 uppercase select-none pointer-events-none tracking-tighter italic whitespace-nowrap overflow-hidden max-w-full">
                    Tournaments
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-24 gap-4 md:gap-8">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-3 mb-4"
                            >
                                <div className="h-[2px] w-8 bg-[#FE1801]" />
                                {/* <span className="text-[#FE1801] font-black uppercase tracking-[0.3em] text-[10px]">Current Operations</span> */}
                            </motion.div>
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight italic">
                                Event <span className="text-[#FE1801]">Tournaments</span>
                            </h2>
                        </div>
                    </div>

                    {tournaments.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {tournaments.map((tournament, idx) => {
                                // Extract the best available image for the tournament
                                const tournamentImage =
                                    // 1. Prioritize Game Thumbnail (as requested)
                                    (typeof tournament.game === 'object' && tournament.game?.thumbnail) ||
                                    // 2. Banner Images
                                    tournament.assets?.desktopBanner ||
                                    tournament.assets?.mobileBanner ||
                                    // 3. Thumbnails
                                    tournament.assets?.desktopThumbnail ||
                                    tournament.assets?.mobileThumbnail ||
                                    // 4. Fallbacks
                                    tournament.assets?.logo ||
                                    tournament.imageUrl ||
                                    "/images/games/gt7.jpg";

                                // Handle game name extraction
                                const gameName = typeof tournament.game === 'object' ?
                                    (tournament.game.shortName || tournament.game.name || "TBA") :
                                    (tournament.game || "TBA");

                                const tournamentId = tournament._id || tournament.id;
                                // if (!tournamentId) console.warn("Tournament ID missing for:", tournament);

                                return (
                                    <motion.div
                                        key={tournament._id || tournament.id || `tourney-${idx}`}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                                        className="md:scale-90"
                                    >
                                        <EventTournamentCard
                                            id={tournamentId || ""}
                                            name={tournament.name || "Untitled Tournament"}
                                            game={gameName}
                                            date={tournament.date || "TBA"}
                                            prizePool={tournament.prizePool || "TBA"}
                                            mode={tournament.mode || "online"}
                                            imageUrl={tournamentImage}
                                            status={tournament.status || "Upcoming"}
                                            redirectionLink={tournament.redirectionLink}
                                        />
                                    </motion.div>
                                );
                            })}
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 border border-dashed border-white/10 rounded-[32px] py-24 px-6 md:px-24 text-center backdrop-blur-sm"
                        >
                            <div className="relative inline-block mb-10">
                                <Trophy className="w-20 h-20 text-white/5 mx-auto" />
                                <motion.div
                                    animate={{ opacity: [0.2, 1, 0.2] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="absolute inset-0 text-[#FE1801]/20"
                                >
                                    <Trophy className="w-20 h-20 mx-auto" />
                                </motion.div>
                            </div>
                            <h3 className="text-3xl font-black uppercase text-white/40 italic tracking-tight">No Active Sectors Detected</h3>
                            <p className="text-gray-600 mt-4 uppercase tracking-[0.3em] font-bold text-xs">Stay tuned for upcoming mission deployments.</p>
                        </motion.div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
}
