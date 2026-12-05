// "use client";

// import React, { useState, useMemo, useEffect, useCallback } from "react";
// import { FloatingLabelSelect } from "@/app/(components)/ui";
// import { Loader2, AlertCircle } from "lucide-react";
// import Footer from "@/app/(components)/(layout)/Footer";
// import Header from "@/app/(components)/(layout)/Header";
// import {
//     getLeaderboardData,
//     getEvents,
//     getTournaments,
// } from "./actions";

// // --------------------------------------------------
// // Types
// // --------------------------------------------------

// interface PlayerData {
//     _id: string;
//     event: string;
//     tournament: string;
//     user: {
//         _id: string;
//         username: string;
//         email: string;
//     };
//     bestLapTime: number; // milliseconds
// }

// interface DisplayPlayer extends PlayerData {
//     formattedTiming: string;
// }

// interface RawEvent {
//     _id: string;
//     name: string;
// }

// interface RawTournament {
//     _id: string;
//     name: string;
//     eventId: string;
// }

// interface DropdownOption {
//     value: string;
//     label: string;
// }

// // --------------------------------------------------
// // Helper
// // --------------------------------------------------

// const formatTime = (ms: number): string => {
//     const minutes = Math.floor(ms / 60000);
//     const seconds = Math.floor((ms % 60000) / 1000);
//     const milliseconds = ms % 1000;

//     return `${minutes
//         .toString()
//         .padStart(2, "0")}:${seconds
//             .toString()
//             .padStart(2, "0")}:${milliseconds
//                 .toString()
//                 .padStart(3, "0")}`;
// };

// // --------------------------------------------------
// // Constants
// // --------------------------------------------------

// const ITEMS_PER_PAGE = 10;

// // 3 minutes in milliseconds
// const REFRESH_INTERVAL = 3 * 60 * 1000;

// // --------------------------------------------------
// // Component
// // --------------------------------------------------

// export default function LeaderboardPage() {
//     // --------------------------------------------------
//     // Leaderboard state
//     // --------------------------------------------------

//     const [leaderboardData, setLeaderboardData] = useState<PlayerData[]>(
//         []
//     );

//     const [loading, setLoading] = useState(false);

//     const [error, setError] = useState<string | null>(null);

//     // Cache:
//     // {
//     //   "eventId__tournamentId": [players]
//     // }
//     const [cachedData, setCachedData] = useState<
//         Record<string, PlayerData[]>
//     >({});

//     // --------------------------------------------------
//     // Event / Tournament data
//     // --------------------------------------------------

//     const [rawEvents, setRawEvents] = useState<RawEvent[]>([]);

//     const [allTournaments, setAllTournaments] = useState<RawTournament[]>(
//         []
//     );

//     // --------------------------------------------------
//     // Loading states
//     // --------------------------------------------------

//     const [eventsLoading, setEventsLoading] = useState(true);

//     const [tournamentsLoading, setTournamentsLoading] = useState(true);

//     // --------------------------------------------------
//     // Selected Event / Tournament
//     // --------------------------------------------------

//     const [selectedEventId, setSelectedEventId] =
//         useState<string>("");

//     const [selectedTournamentId, setSelectedTournamentId] =
//         useState<string>("");

//     // --------------------------------------------------
//     // Pagination
//     // --------------------------------------------------

//     const [currentPage, setCurrentPage] = useState(1);

//     // --------------------------------------------------
//     // Selected category label
//     // --------------------------------------------------

//     const selectedCategory =
//         allTournaments.find(
//             (t) => t._id === selectedTournamentId
//         )?.name ||
//         rawEvents.find(
//             (e) => e._id === selectedEventId
//         )?.name ||
//         "";

//     // --------------------------------------------------
//     // Event dropdown options
//     // --------------------------------------------------

//     const eventOptions: DropdownOption[] = useMemo(
//         () =>
//             rawEvents.map((event) => ({
//                 value: event._id,
//                 label: event.name,
//             })),
//         [rawEvents]
//     );

//     // --------------------------------------------------
//     // Tournament dropdown options
//     // Only tournaments belonging to selected event
//     // --------------------------------------------------

//     const filteredTournamentOptions: DropdownOption[] =
//         useMemo(() => {
//             if (!selectedEventId) return [];

//             return allTournaments
//                 .filter(
//                     (tournament) =>
//                         tournament.eventId === selectedEventId
//                 )
//                 .map((tournament) => ({
//                     value: tournament._id,
//                     label: tournament.name,
//                 }));
//         }, [allTournaments, selectedEventId]);

//     // --------------------------------------------------
//     // Fetch Events + Tournaments on initial page load
//     // --------------------------------------------------

//     useEffect(() => {
//         const fetchAll = async () => {
//             try {
//                 setEventsLoading(true);
//                 setTournamentsLoading(true);

//                 const [events, tournaments] = await Promise.all([
//                     getEvents(),
//                     getTournaments(),
//                 ]);

//                 setRawEvents(events);
//                 setAllTournaments(tournaments);
//             } catch (err) {
//                 console.error(
//                     "Error fetching events/tournaments:",
//                     err
//                 );

//                 setError(
//                     err instanceof Error
//                         ? err.message
//                         : "Unable to load events and tournaments"
//                 );
//             } finally {
//                 setEventsLoading(false);
//                 setTournamentsLoading(false);
//             }
//         };

//         fetchAll();
//     }, []);

//     // --------------------------------------------------
//     // Event change
//     // --------------------------------------------------

//     const handleEventChange = (eventId: string) => {
//         setSelectedEventId(eventId);

//         // Reset tournament because it may belong
//         // to the previous event
//         setSelectedTournamentId("");

//         // Reset pagination
//         setCurrentPage(1);

//         // Clear old leaderboard while selecting new event
//         setLeaderboardData([]);
//     };

//     // --------------------------------------------------
//     // Tournament change
//     // --------------------------------------------------

//     const handleTournamentChange = (tournamentId: string) => {
//         setSelectedTournamentId(tournamentId);

//         // Reset pagination
//         setCurrentPage(1);
//     };

//     // --------------------------------------------------
//     // Main leaderboard fetch function
//     //
//     // useCache = true
//     //     Used for normal Event/Tournament selection
//     //
//     // useCache = false
//     //     Used for 3-minute auto refresh
//     // --------------------------------------------------

//     const fetchLeaderboard = useCallback(
//         async (
//             eventId: string,
//             tournamentId: string,
//             useCache: boolean = true
//         ) => {
//             if (!eventId) {
//                 setLeaderboardData([]);
//                 return;
//             }

//             const cacheKey = `${eventId}__${tournamentId}`;

//             // --------------------------------------------------
//             // Use cached data if available
//             // --------------------------------------------------

//             if (useCache && cachedData[cacheKey]) {
//                 setLeaderboardData(cachedData[cacheKey]);
//                 return;
//             }

//             try {
//                 // --------------------------------------------------
//                 // ONLY show loading for normal fetch
//                 //
//                 // For automatic refresh (useCache = false),
//                 // the existing leaderboard remains visible.
//                 // --------------------------------------------------

//                 if (useCache) {
//                     setLoading(true);
//                     setError(null);
//                 }

//                 console.log(
//                     useCache
//                         ? "Fetching leaderboard:"
//                         : "Silently refreshing leaderboard:",
//                     eventId,
//                     tournamentId
//                 );

//                 const data = await getLeaderboardData(
//                     eventId,
//                     tournamentId
//                 );

//                 if (Array.isArray(data)) {
//                     // --------------------------------------------------
//                     // Update leaderboard
//                     //
//                     // Existing leaderboard stays visible while the
//                     // background request is running.
//                     // It is replaced only after fresh data arrives.
//                     // --------------------------------------------------

//                     setLeaderboardData(data);

//                     // --------------------------------------------------
//                     // Update cache
//                     // --------------------------------------------------

//                     setCachedData((prev) => ({
//                         ...prev,
//                         [cacheKey]: data,
//                     }));
//                 } else if (useCache) {
//                     // Only clear data for a normal fetch.
//                     //
//                     // During silent refresh, keep the existing
//                     // leaderboard visible if API returns unexpected data.
//                     setLeaderboardData([]);
//                 }
//             } catch (err) {
//                 console.error(
//                     "Error fetching leaderboard:",
//                     err
//                 );

//                 // --------------------------------------------------
//                 // IMPORTANT:
//                 //
//                 // If this is the 3-minute background refresh,
//                 // DO NOT show the error screen and DO NOT clear
//                 // the existing leaderboard.
//                 // --------------------------------------------------

//                 if (useCache) {
//                     setError(
//                         err instanceof Error
//                             ? err.message
//                             : "An unknown error occurred"
//                     );

//                     setLeaderboardData([]);
//                 }
//             } finally {
//                 // --------------------------------------------------
//                 // Only stop loading for normal fetch
//                 //
//                 // Silent refresh never changes loading state.
//                 // --------------------------------------------------

//                 if (useCache) {
//                     setLoading(false);
//                 }
//             }
//         },
//         [cachedData]
//     );

//     // --------------------------------------------------
//     // Fetch leaderboard when Event / Tournament changes
//     // --------------------------------------------------

//     useEffect(() => {
//         if (!selectedEventId) {
//             setLeaderboardData([]);
//             return;
//         }

//         fetchLeaderboard(
//             selectedEventId,
//             selectedTournamentId,
//             true
//         );
//     }, [
//         selectedEventId,
//         selectedTournamentId,
//         fetchLeaderboard,
//     ]);

//     // --------------------------------------------------
//     // AUTO REFRESH LEADERBOARD EVERY 3 MINUTES
//     // --------------------------------------------------

//     useEffect(() => {
//         if (!selectedEventId) {
//             return;
//         }

//         console.log(
//             "Leaderboard auto-refresh started."
//         );

//         const interval = setInterval(() => {
//             console.log(
//                 "Refreshing leaderboard after 3 minutes..."
//             );

//             fetchLeaderboard(
//                 selectedEventId,
//                 selectedTournamentId,
//                 false // IMPORTANT: Ignore cache
//             );
//         }, REFRESH_INTERVAL);

//         // --------------------------------------------------
//         // Cleanup interval
//         // --------------------------------------------------

//         return () => {
//             console.log(
//                 "Leaderboard auto-refresh stopped."
//             );

//             clearInterval(interval);
//         };
//     }, [
//         selectedEventId,
//         selectedTournamentId,
//         fetchLeaderboard,
//     ]);

//     // --------------------------------------------------
//     // Format + Sort leaderboard
//     // --------------------------------------------------

//     const filteredData = useMemo(() => {
//         if (!leaderboardData.length) {
//             return [];
//         }

//         return leaderboardData
//             .map(
//                 (player) =>
//                     ({
//                         ...player,
//                         formattedTiming: formatTime(
//                             player.bestLapTime
//                         ),
//                     }) as DisplayPlayer
//             )
//             .sort(
//                 (a, b) =>
//                     a.bestLapTime - b.bestLapTime
//             );
//     }, [leaderboardData]);

//     // --------------------------------------------------
//     // Total pages
//     // --------------------------------------------------

//     const totalPages = Math.max(
//         1,
//         Math.ceil(
//             filteredData.length / ITEMS_PER_PAGE
//         )
//     );

//     // --------------------------------------------------
//     // Paginated data
//     // --------------------------------------------------

//     const paginatedData = useMemo(() => {
//         const start =
//             (currentPage - 1) * ITEMS_PER_PAGE;

//         return filteredData.slice(
//             start,
//             start + ITEMS_PER_PAGE
//         );
//     }, [
//         filteredData,
//         currentPage,
//     ]);

//     // --------------------------------------------------
//     // Page numbers
//     // --------------------------------------------------

//     const pageNumbers = useMemo(() => {
//         const delta = 2;

//         const range: number[] = [];

//         for (
//             let i = Math.max(
//                 1,
//                 currentPage - delta
//             );
//             i <=
//             Math.min(
//                 totalPages,
//                 currentPage + delta
//             );
//             i++
//         ) {
//             range.push(i);
//         }

//         return range;
//     }, [
//         currentPage,
//         totalPages,
//     ]);

//     // --------------------------------------------------
//     // Go to page
//     // --------------------------------------------------

//     const goToPage = useCallback(
//         (page: number) => {
//             setCurrentPage(
//                 Math.max(
//                     1,
//                     Math.min(
//                         page,
//                         totalPages
//                     )
//                 )
//             );
//         },
//         [totalPages]
//     );

//     // --------------------------------------------------
//     // Error UI
//     // --------------------------------------------------

//     if (error) {
//         return (
//             <div className="min-h-screen bg-black/80 bg-[url('/images/byClient/bg-secondary.jpg')] bg-cover bg-center bg-blend-darken text-white flex items-center justify-center p-4">
//                 <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 max-w-md text-center">
//                     <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />

//                     <h2 className="text-xl font-bold text-red-400 mb-2">
//                         Unable to Load Leaderboard
//                     </h2>

//                     <p className="text-white/60 mb-4">
//                         {error}
//                     </p>

//                     <button
//                         onClick={() =>
//                             window.location.reload()
//                         }
//                         className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
//                     >
//                         Try Again
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <>
//             <Header />
//             <div className="min-h-screen text-white pb-20 pt-14 md:pt-24 px-4 md:px-8 bg-black/80 bg-[url('/images/byClient/bg-secondary.jpg')] bg-cover bg-center bg-blend-darken overflow-x-hidden">

//                 {/* Header */}
//                 <div className="max-w-9/12 mx-auto mb-10 text-center px-2">
//                     <h1 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-wide sm:tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-2">
//                         Leaderboard
//                     </h1>
//                     <div className="h-1 w-24 bg-crimson-500 mx-auto rounded-full shadow-[0_0_15px_rgba(231,41,64,0.6)]"></div>
//                     <p className="text-white/60 mt-4 text-base md:text-lg">
//                         Top players ranking for {selectedCategory}
//                     </p>
//                 </div>

//                 {loading ? (
//                     <div className="flex flex-col items-center justify-center py-20">
//                         <Loader2 className="w-12 h-12 text-crimson-500 animate-spin mb-4" />
//                         <p className="text-white/50 animate-pulse">Fetching latest rankings...</p>
//                     </div>
//                 ) : (
//                     <>
//                         {(eventsLoading || tournamentsLoading) && (
//                             <div className="flex justify-center py-4">
//                                 <Loader2 className="w-5 h-5 text-crimson-500 animate-spin" />
//                             </div>
//                         )}
//                         {/* Filters */}
//                         {!eventsLoading && !tournamentsLoading && (
//                             <div className="max-w-9/12 mx-auto mb-8 flex flex-col md:flex-row gap-4 justify-center">
//                                 {/* Event dropdown */}
//                                 {eventOptions.length > 0 && (
//                                     <FloatingLabelSelect
//                                         id="filter-event"
//                                         label="Select Event"
//                                         options={eventOptions}
//                                         value={selectedEventId}
//                                         onChange={handleEventChange}
//                                         className="w-full md:w-1/3"
//                                     />
//                                 )}
//                                 {/* Tournament dropdown — only when event selected and has tournaments */}
//                                 {selectedEventId && filteredTournamentOptions.length > 0 && (
//                                     <FloatingLabelSelect
//                                         id="filter-tournament"
//                                         label="Select Tournament"
//                                         options={filteredTournamentOptions}
//                                         value={selectedTournamentId}
//                                         onChange={handleTournamentChange}
//                                         className="w-full md:w-1/3"
//                                     />
//                                 )}
//                             </div>
//                         )}

//                         {/* Leaderboard Table */}
//                         <div className="max-w-9/12 mx-auto">
//                             <div className="bg-[#1a1a1a]/60 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
//                                 <div className="overflow-x-auto">
//                                     <table className="w-full text-left border-collapse">
//                                         <thead>
//                                             <tr className="bg-white/5 text-white/40 uppercase text-xs tracking-widest font-bold">
//                                                 <th className="p-3 md:p-5 text-center w-12 md:w-16">Rank</th>
//                                                 <th className="p-3 md:p-5">Name</th>
//                                                 <th className="hidden sm:table-cell p-3 md:p-5 text-right font-black">Timing</th>
//                                             </tr>
//                                         </thead>
//                                         <tbody className="divide-y divide-white/5">
//                                             {filteredData.length > 0 ? (
//                                                 paginatedData.map((player, index) => {
//                                                     const globalIndex = (currentPage - 1) * ITEMS_PER_PAGE + index;
//                                                     return (
//                                                         <tr
//                                                             key={player._id || Math.random().toString()}
//                                                             className="hover:bg-white/5 transition-colors duration-200 group cursor-pointer"
//                                                         >
//                                                             {/* Rank */}
//                                                             <td className="p-3 md:p-5 text-center">
//                                                                 <div className={`
//                                         w-7 h-7 md:w-8 md:h-8 mx-auto flex items-center justify-center rounded-full font-bold text-xs md:text-sm
//                                         ${globalIndex === 0 ? "bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 shadow-[0_0_10px_rgba(234,179,8,0.3)]" :
//                                                                         globalIndex === 1 ? "bg-gray-400/20 text-gray-300 border border-gray-400/50" :
//                                                                             globalIndex === 2 ? "bg-amber-700/20 text-amber-600 border border-amber-700/50" :
//                                                                                 "text-white/50"}
//                                         `}>
//                                                                     {globalIndex + 1}
//                                                                 </div>
//                                                             </td>
//                                                             {/* Name + mobile timing */}
//                                                             <td className="p-3 md:p-5">
//                                                                 <div className="flex items-center gap-2 md:gap-3">
//                                                                     {/* Avatar — hidden on mobile */}
//                                                                     <div className="hidden sm:flex w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-black border border-white/10 items-center justify-center overflow-hidden shrink-0">
//                                                                         <span className="text-xs font-bold text-white/40">{(player.user?.username ?? "?").substring(0, 2).toUpperCase()}</span>
//                                                                     </div>
//                                                                     <div className="min-w-0">
//                                                                         <div className="font-bold text-white group-hover:text-crimson-400 transition-colors truncate">
//                                                                             {player.user?.username ?? "Unknown"}
//                                                                         </div>
//                                                                         {/* Timing shown inline on mobile */}
//                                                                         <div className="sm:hidden text-sm font-black text-crimson-500 mt-0.5">
//                                                                             {player.formattedTiming}
//                                                                         </div>
//                                                                         {/* <div className="hidden sm:block text-xs text-white/0 group-hover:text-white/40 transition-colors duration-200 truncate">
//                                                                                 {player.user?.email ?? ""}
//                                                                             </div> */}
//                                                                     </div>
//                                                                 </div>
//                                                             </td>
//                                                             {/* Timing column — hidden on mobile, shown on sm+ */}
//                                                             <td className="hidden sm:table-cell p-3 md:p-5 text-right">
//                                                                 <span className="text-lg md:text-xl font-black text-crimson-500 shadow-crimson-glow">
//                                                                     {player.formattedTiming}
//                                                                 </span>
//                                                             </td>
//                                                         </tr>
//                                                     );
//                                                 })
//                                             ) : (
//                                                 <tr>
//                                                     <td colSpan={3} className="p-10 text-center text-white/30 italic">
//                                                         No records found for the selected filters.
//                                                     </td>
//                                                 </tr>
//                                             )}
//                                         </tbody>
//                                     </table>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Pagination Controls */}
//                         {filteredData.length > ITEMS_PER_PAGE && (
//                             <div className="max-w-9/12 mx-auto mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
//                                 {/* Result count */}
//                                 <p className="text-white/40 text-sm">
//                                     Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} of {filteredData.length} results
//                                 </p>

//                                 {/* Page buttons */}
//                                 <div className="flex items-center gap-1">
//                                     {/* First */}
//                                     <button
//                                         onClick={() => goToPage(1)}
//                                         disabled={currentPage === 1}
//                                         aria-label="First page"
//                                         className="px-3 py-1.5 rounded border border-white/20 bg-white/5 text-white font-bold hover:bg-white/15 hover:border-white/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-sm"
//                                     >
//                                         «
//                                     </button>

//                                     {/* Prev */}
//                                     <button
//                                         onClick={() => goToPage(currentPage - 1)}
//                                         disabled={currentPage === 1}
//                                         aria-label="Previous page"
//                                         className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/15 hover:border-white/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-sm"
//                                     >
//                                         ‹ <span>Prev</span>
//                                     </button>

//                                     {/* Leading ellipsis */}
//                                     {pageNumbers[0] > 1 && (
//                                         <span className="px-2 py-1.5 text-white/30 text-sm select-none">…</span>
//                                     )}

//                                     {/* Page numbers */}
//                                     {pageNumbers.map(page => (
//                                         <button
//                                             key={page}
//                                             onClick={() => goToPage(page)}
//                                             aria-current={page === currentPage ? "page" : undefined}
//                                             className={`
//                                                     w-9 h-9 rounded font-bold text-sm transition-all duration-200
//                                                     ${page === currentPage
//                                                     ? "bg-crimson-600 text-white shadow-[0_0_12px_rgba(231,41,64,0.5)]"
//                                                     : "text-white/50 hover:text-white hover:bg-white/10"
//                                                 }
//                                                 `}
//                                         >
//                                             {page}
//                                         </button>
//                                     ))}

//                                     {/* Trailing ellipsis */}
//                                     {pageNumbers[pageNumbers.length - 1] < totalPages && (
//                                         <span className="px-2 py-1.5 text-white/30 text-sm select-none">…</span>
//                                     )}

//                                     {/* Next */}
//                                     <button
//                                         onClick={() => goToPage(currentPage + 1)}
//                                         disabled={currentPage === totalPages}
//                                         aria-label="Next page"
//                                         className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/15 hover:border-white/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-sm"
//                                     >
//                                         <span>Next</span> ›
//                                     </button>

//                                     {/* Last */}
//                                     <button
//                                         onClick={() => goToPage(totalPages)}
//                                         disabled={currentPage === totalPages}
//                                         aria-label="Last page"
//                                         className="px-3 py-1.5 rounded border border-white/20 bg-white/5 text-white font-bold hover:bg-white/15 hover:border-white/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-sm"
//                                     >
//                                         »
//                                     </button>
//                                 </div>
//                             </div>
//                         )}
//                     </>
//                 )}
//             </div>
//             <Footer />
//         </>
//     );
// }



// =============================================================================================================
// New code with Split Display mode (manual portrait for split display) and TV mode (rotate 90 Clockwise)///////
// =============================================================================================================
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FloatingLabelSelect } from "@/app/(components)/ui";
import { AlertCircle, Loader2, Search, Trophy, Timer, Users, Monitor, X, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/app/(components)/(layout)/Header";
import Footer from "@/app/(components)/(layout)/Footer";
import { getLeaderboardData, getEvents, getTournaments } from "./actions";

type DisplayMode = "website" | "split" | "tv";

interface PlayerData {
    _id: string;
    event: string;
    tournament: string;
    user: { _id: string; username: string; email: string };
    bestLapTime: number;
}
interface RawEvent { _id: string; name: string }
interface RawTournament { _id: string; name: string; eventId: string }
const ITEMS_PER_PAGE = 10;
const REFRESH_INTERVAL = 180_000;
const TV_PAGE_INTERVAL = 12_000;
const MOBILE_BREAKPOINT = 1280; // Mobile and tablet, including 1024px landscape tablets
const formatTime = (ms: number) => {
    const n = Math.round(ms);
    return `${String(Math.floor(n / 60000)).padStart(2, "0")}:${String(Math.floor(n / 1000) % 60).padStart(2, "0")}.${String(n % 1000).padStart(3, "0")}`;
};
const podium = [
    "border-yellow-500/70 bg-gradient-to-r from-yellow-700/50 via-yellow-950/40 to-[#141419]",
    "border-zinc-400/60 bg-gradient-to-r from-zinc-500/40 via-zinc-800/50 to-[#141419]",
    "border-orange-700/70 bg-gradient-to-r from-orange-800/50 via-orange-950/40 to-[#141419]",
];
const rankColors = ["text-yellow-300", "text-zinc-200", "text-orange-400"];
const buttonClass = "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 text-sm font-semibold hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500";

export default function LeaderboardPage() {
    const [events, setEvents] = useState<RawEvent[]>([]);
    const [tournaments, setTournaments] = useState<RawTournament[]>([]);
    const [eventId, setEventId] = useState("");
    const [tournamentId, setTournamentId] = useState("");
    const [catalogLoading, setCatalogLoading] = useState(true);
    const [catalogError, setCatalogError] = useState("");
    const [result, setResult] = useState<{ key: string; data: PlayerData[] } | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [refreshFailed, setRefreshFailed] = useState(false);
    const [retry, setRetry] = useState(0);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [displayMode, setDisplayMode] = useState<DisplayMode>("website");
    const tv = displayMode !== "website";
    const [viewport, setViewport] = useState({ width: 0, height: 0 });
    useEffect(() => {
        const resize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);
    const [isMobile, setIsMobile] = useState(false);
    const cache = useRef(new Map<string, PlayerData[]>());
    const key = `${eventId}__${tournamentId}`;

    useEffect(() => {
        let active = true;
        Promise.all([getEvents(), getTournaments()]).then(([e, t]) => {
            if (!active) return;
            setEvents(e); setTournaments(t);
        }).catch((err: unknown) => {
            if (active) setCatalogError(err instanceof Error ? err.message : "Unable to load events and tournaments");
        }).finally(() => { if (active) setCatalogLoading(false); });
        return () => { active = false; };
    }, []);

    useEffect(() => {
        setError(""); setRefreshFailed(false);
        if (!eventId) { setResult(null); setLoading(false); return; }
        let active = true;
        let pending = false;
        const cached = cache.current.get(key);
        setResult(cached ? { key, data: cached } : null);
        setLoading(!cached);
        const fetchData = async () => {
            if (pending) return;
            pending = true;
            try {
                const data = await getLeaderboardData(eventId, tournamentId);
                if (!Array.isArray(data)) throw new Error("Invalid leaderboard response");
                if (!active) return;
                cache.current.set(key, data);
                setResult({ key, data }); setError(""); setRefreshFailed(false);
            } catch (err) {
                if (!active) return;
                if (cache.current.has(key)) setRefreshFailed(true);
                else setError(err instanceof Error ? err.message : "Unable to load leaderboard");
            } finally {
                pending = false;
                if (active) setLoading(false);
            }
        };
        void fetchData();
        const interval = window.setInterval(fetchData, REFRESH_INTERVAL);
        return () => { active = false; window.clearInterval(interval); };
    }, [eventId, tournamentId, key, retry]);

    useEffect(() => {
        const mediaQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
        const handleResize = () => setIsMobile(mediaQuery.matches);

        handleResize();
        mediaQuery.addEventListener("change", handleResize);

        return () => mediaQuery.removeEventListener("change", handleResize);
    }, []);

    const eventOptions = useMemo(() => events.map(e => ({ value: e._id, label: e.name })), [events]);
    const tournamentOptions = useMemo(() => tournaments.filter(t => t.eventId === eventId).map(t => ({ value: t._id, label: t.name })), [tournaments, eventId]);
    const category = tournaments.find(t => t._id === tournamentId)?.name || events.find(e => e._id === eventId)?.name || "Select an event to view rankings";
    const ranked = useMemo(() => {
        if (result?.key !== key) return [];
        const sorted = result.data.filter(p => Number.isFinite(p.bestLapTime) && p.bestLapTime > 0).sort((a,b) => a.bestLapTime - b.bestLapTime || a._id.localeCompare(b._id));
        const leader = sorted[0]?.bestLapTime ?? 0;
        return sorted.map((p, i) => ({ ...p, rank: i + 1, timing: formatTime(p.bestLapTime), gap: i === 0 ? "—" : `+${((p.bestLapTime - leader) / 1000).toFixed(3)}` }));
    }, [result, key]);
    const filtered = useMemo(() => ranked.filter(p => tv || (p.user?.username ?? "Unknown").toLowerCase().includes(search.trim().toLowerCase())), [ranked, search, tv]);
    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    const currentPage = Math.min(page, totalPages);
    // Mobile/tablet use natural page scrolling; TV always remains paginated.
    const scrollMode = isMobile && !tv;
    const visible = scrollMode
        ? filtered
        : filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
    useEffect(() => { setPage(p => Math.min(p, totalPages)); }, [totalPages]);
    useEffect(() => { if (scrollMode) setPage(1); }, [scrollMode]);
    useEffect(() => {
        if (!tv || totalPages <= 1) return;
        const id = window.setInterval(() => setPage(p => p >= totalPages ? 1 : p + 1), TV_PAGE_INTERVAL);
        return () => window.clearInterval(id);
    }, [tv, totalPages]);
    useEffect(() => {
        if (!tv) return;
        const exit = (e: KeyboardEvent) => { if (e.key === "Escape") setDisplayMode("website"); };
        window.addEventListener("keydown", exit);
        return () => window.removeEventListener("keydown", exit);
    }, [tv]);



    const changeEvent = (id: string) => { setEventId(id); setTournamentId(""); setSearch(""); setPage(1); };
    const changeTournament = (id: string) => { setTournamentId(id); setSearch(""); setPage(1); };
    const changeDisplayMode = (mode: DisplayMode) => { setDisplayMode(mode); setPage(1); };
    const waiting = catalogLoading || loading || (!!eventId && result?.key !== key && !error);
    const columns = "grid grid-cols-[2.1rem_minmax(0,1fr)_6.6rem] sm:grid-cols-[3.5rem_minmax(0,1fr)_minmax(8rem,0.65fr)_minmax(5rem,0.45fr)] lg:grid-cols-[5rem_minmax(0,1fr)_minmax(12rem,0.65fr)_minmax(8rem,0.45fr)] items-center gap-2 sm:gap-4";

    // Fit a 9:16 canvas into the available viewport, swapping axes for TV mode.
    const rotated = displayMode === "tv";
    const canvasWidth = Math.min(rotated ? viewport.height : viewport.width,
        (rotated ? viewport.width : viewport.height) * 9 / 16);
    const canvasHeight = canvasWidth * 16 / 9;
    // All display dimensions are proportional to the canvas, including font sizes.
    const unit = canvasWidth / 100;
    const displayColumns = "grid grid-cols-[8%_minmax(0,1fr)_29%_18%] items-center gap-[1%]";

    if (tv) return (
        <main className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black text-white">
            <div className="relative flex shrink-0 flex-col overflow-hidden bg-[#08090d]"
                style={{ width: canvasWidth, height: canvasHeight, transform: rotated ? "rotate(90deg)" : "none", padding: 2 * unit, gap: unit, fontSize: 2.5 * unit }}>
                <section className="relative isolate flex shrink-0 flex-col justify-center overflow-hidden rounded-xl border border-white/10 bg-[#111118] text-center" style={{ height: canvasHeight * .14, padding: 2 * unit }}>
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/byClient/bg-secondary.jpg')] bg-cover bg-center opacity-35" />
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-red-950/30" />
                    <p className="font-bold uppercase tracking-widest text-red-400" style={{ fontSize: 2.3 * unit }}>SIMR Racing / Time Trial</p>
                    <h1 className="font-black italic uppercase leading-tight" style={{ fontSize: 6.2 * unit }}>Leaderboard<span className="text-red-600">//</span></h1>
                    <p className="break-words text-zinc-300" style={{ fontSize: 2.6 * unit }}>{category}</p>
                </section>
                <div className="flex shrink-0 items-center justify-between text-zinc-400" style={{ fontSize: 2.2 * unit }}>
                    <span>{displayMode === "split" ? "SPLIT DISPLAY" : "TV DISPLAY"} · Page {currentPage} / {totalPages}{refreshFailed ? " · Refresh delayed" : ""}</span>
                    <button onClick={() => changeDisplayMode("website")} className="rounded border border-white/20 px-2 py-1 text-white">Exit display</button>
                </div>
                <section aria-label="Rankings" className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-red-500/30 bg-[#101117]">
                    <div className={`${displayColumns} shrink-0 bg-[#1c1d25] font-bold uppercase text-zinc-400`} style={{ padding: unit, fontSize: 2 * unit }}>
                        <span className="text-center">Rank</span><span>Driver</span><span className="text-center">Best lap</span><span className="text-right">Gap</span>
                    </div>
                    <div className="grid min-h-0 flex-1" style={{ gridTemplateRows: `repeat(${ITEMS_PER_PAGE}, minmax(0, 1fr))`, gap: .55 * unit, padding: unit }}>
                        {waiting || error || catalogError || !visible.length ? <div className="flex items-center justify-center text-center text-zinc-400" style={{ gridRow: "1 / -1" }}>{waiting ? "Loading rankings..." : error || catalogError || "No valid lap times found."}</div> : visible.map(player => {
                            const name = player.user?.username || "Unknown";
                            return <div key={player._id} className={`${displayColumns} min-h-0 rounded-lg border ${player.rank <= 3 ? podium[player.rank - 1] : "border-white/5 bg-white/[0.035]"}`} style={{ padding: unit }}>
                                <span className={`text-center font-black tabular-nums ${rankColors[player.rank - 1] || "text-zinc-300"}`} style={{ fontSize: 3.2 * unit }}>{player.rank}</span>
                                <div className="flex min-w-0 items-center" style={{ gap: unit }}>
                                    <span aria-hidden="true" className="flex shrink-0 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-zinc-700 to-black font-bold" style={{ width: 5.5 * unit, height: 5.5 * unit, fontSize: 1.8 * unit }}>{name.slice(0, 2).toUpperCase()}</span>
                                    <span title={name} className="min-w-0 break-all font-bold leading-tight" style={{ fontSize: 2.7 * unit, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{name}</span>
                                </div>
                                <span className="whitespace-nowrap bg-gradient-to-r from-red-800 to-red-950 text-center font-black tabular-nums [clip-path:polygon(9%_0,100%_0,91%_100%,0_100%)]" style={{ fontSize: 3.1 * unit, padding: unit }}>{player.timing}</span>
                                <span className="whitespace-nowrap text-right font-semibold tabular-nums text-zinc-300" style={{ fontSize: 2.5 * unit }}>{player.gap}</span>
                            </div>;
                        })}
                    </div>
                </section>
                <div className="grid shrink-0 grid-cols-2 divide-x divide-white/10 rounded-xl border border-white/10 bg-[#14141b] text-center" style={{ padding: unit }}>
                    <div><p className="text-zinc-400">Ranked entries</p><p className="font-black" style={{ fontSize: 3.5 * unit }}>{ranked.length}</p></div>
                    <div><p className="text-zinc-400">Fastest lap</p><p className="font-black text-red-400" style={{ fontSize: 3.5 * unit }}>{ranked[0]?.timing ?? "—"}</p></div>
                </div>
            </div>
        </main>
    );

    return (
        <>
            <Header />
            <main className={`min-h-screen overflow-x-hidden bg-[#08090d] text-white px-3 pb-16 pt-20 sm:px-6 md:pt-24 lg:px-12`}>
                <div className={`mx-auto w-full max-w-[1600px]`}>
                    <section className={`relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#111118] `}>
                        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/images/byClient/bg-secondary.jpg')] bg-cover bg-center opacity-35" />
                        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-red-950/30" />
                        <div aria-hidden="true" className="absolute -right-12 top-0 -z-10 h-full w-40 -skew-x-12 border-x-[18px] border-red-600/20 bg-red-600/10" />
                        <div className={`p-5 sm:p-8 `}>
                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-red-400 sm:text-sm">SIMR Racing / Time Trial</p>
                            <h1 className={`font-black italic uppercase leading-none tracking-tight text-[clamp(1.8rem,4vw,4rem)]`}>Leaderboard<span className="ml-2 text-red-600">//</span></h1>
                            <p className={`mt-3 break-words text-zinc-300 text-sm sm:text-base`}>{category}</p>
                        </div>
                        <div className="h-1 bg-gradient-to-r from-red-600 via-red-900 to-transparent" />
                    </section>

                    {!tv && <section aria-label="Leaderboard filters" className="my-5 grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] xl:items-center">
                        <FloatingLabelSelect id="filter-event" label="Select Event" options={eventOptions} value={eventId} onChange={changeEvent} className="w-full min-w-0" />
                        {eventId && tournamentOptions.length > 0 ? <FloatingLabelSelect id="filter-tournament" label="Select Tournament" options={tournamentOptions} value={tournamentId} onChange={changeTournament} className="w-full min-w-0" /> : <div className="hidden xl:block" />}
                        <label className="flex min-h-12 min-w-0 items-center gap-3 rounded-xl border border-white/15 bg-[#14141b] px-4 focus-within:border-red-500">
                            <Search className="h-5 w-5 shrink-0 text-zinc-400" />
                            <input aria-label="Search driver" placeholder="Search driver..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-zinc-400" />
                        </label>
                        <div className="flex flex-wrap gap-2">
                            <button className={buttonClass} onClick={() => changeDisplayMode("split")} disabled={!eventId || waiting || !!error || !!catalogError}><Monitor className="h-4 w-4" /> Split Display</button>
                            <button className={buttonClass} onClick={() => changeDisplayMode("tv")} disabled={!eventId || waiting || !!error || !!catalogError}><Monitor className="h-4 w-4" /> TV Mode</button>
                        </div>
                    </section>}

                    {refreshFailed && <p role="status" className="mb-3 text-sm text-amber-300">Refresh unavailable. Showing last successful rankings.</p>}

                    <section aria-label="Rankings" className="overflow-hidden rounded-2xl border border-red-500/30 bg-[#101117]/95 shadow-[0_12px_60px_rgba(0,0,0,0.4)]">
                        <div className={`${columns} border-b border-white/10 bg-[#1c1d25] px-2 py-3 text-[10px] font-bold uppercase tracking-wide text-zinc-400 sm:px-5 sm:text-xs `}>
                            <span className="text-center">Rank</span><span>Driver</span><span className="text-right sm:text-center">Best lap<span className="sm:hidden"> / Gap</span></span><span className="hidden text-right sm:block">Gap to leader</span>
                        </div>
                        <div className="space-y-1.5 p-2 sm:p-3">
                            {waiting ? <div role="status" className="flex min-h-52 items-center justify-center gap-3 text-zinc-400"><Loader2 className="h-6 w-6 animate-spin text-red-500" /> Loading rankings...</div> : catalogError || error ? <div role="alert" className="flex min-h-52 flex-col items-center justify-center gap-4 p-5 text-center"><AlertCircle className="h-8 w-8 text-red-500" /><p>{catalogError || error}</p><button className={buttonClass} onClick={() => catalogError ? window.location.reload() : setRetry(r => r + 1)}>Try again</button></div> : !visible.length ? <p className="py-20 text-center text-sm text-zinc-400">{!eventId ? "Select an event to get started." : search && !tv ? "No matching drivers." : "No valid lap times found."}</p> : visible.map(player => {
                                const name = player.user?.username || "Unknown";
                                return <div key={player._id} className={`${columns} rounded-lg border px-2 py-2 sm:px-4 ${player.rank <= 3 ? podium[player.rank - 1] : "border-white/5 odd:bg-white/[0.035]"} min-h-[58px] lg:min-h-[54px]`}>
                                    <div className={`flex items-center justify-center gap-1 font-black tabular-nums ${rankColors[player.rank - 1] || "text-zinc-300"} text-base sm:text-xl`}>
                                        {player.rank <= 3 && <Trophy aria-hidden="true" className="hidden h-4 w-4 lg:block" />}{player.rank}
                                    </div>
                                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                                        <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-zinc-700 to-black font-bold text-zinc-300 h-7 w-7 text-[10px] sm:h-10 sm:w-10 sm:text-xs`}>{name.slice(0, 2).toUpperCase()}</span>
                                        <span title={name} className={`min-w-0 break-all font-bold leading-tight text-xs sm:text-base lg:text-lg`}>{name}</span>
                                    </div>
                                    <div className="min-w-0 text-right sm:text-center">
                                        <div className={`whitespace-nowrap bg-gradient-to-r from-red-800 to-red-950 px-2 py-1.5 font-black tabular-nums text-white sm:px-5 sm:[clip-path:polygon(9%_0,100%_0,91%_100%,0_100%)] text-xs sm:text-lg lg:text-xl ${player.rank === 1 ? "from-red-600 to-red-900" : ""}`}>{player.timing}</div>
                                        <div className="mt-1 text-[10px] tabular-nums text-zinc-300 sm:hidden">{player.gap}</div>
                                    </div>
                                    <span className={`hidden text-right font-semibold tabular-nums text-zinc-300 sm:block text-sm lg:text-base`}>{player.gap}</span>
                                </div>;
                            })}
                        </div>
                    </section>
                    {!waiting && filtered.length > 0 && <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-zinc-400">
                        <span>{scrollMode
                            ? `Showing all ${filtered.length} ${filtered.length === 1 ? "racer" : "racers"}`
                            : `Showing ${(currentPage - 1) * ITEMS_PER_PAGE + 1}–${Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of ${filtered.length}`}</span>
                        {!tv && !scrollMode && totalPages > 1 && <nav aria-label="Pagination" className="flex flex-wrap items-center gap-2">
                            <button className={buttonClass} disabled={currentPage === 1} onClick={() => setPage(1)} aria-label="First page">«</button>
                            <button className={buttonClass} disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} aria-label="Previous page"><ChevronLeft className="h-4 w-4" /></button>
                            <span className="px-2 tabular-nums">{currentPage} / {totalPages}</span>
                            <button className={buttonClass} disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)} aria-label="Next page"><ChevronRight className="h-4 w-4" /></button>
                            <button className={buttonClass} disabled={currentPage === totalPages} onClick={() => setPage(totalPages)} aria-label="Last page">»</button>
                        </nav>}
                    </div>}
                    <div className={`mt-5 grid grid-cols-2 divide-x divide-white/10 rounded-xl border border-white/10 bg-[#14141b] `}>
                        <div className="flex items-center justify-center gap-3 p-4"><Users className="hidden h-6 w-6 text-red-500 sm:block" /><div><p className="text-xs text-zinc-400">Ranked entries</p><p className="text-xl font-black tabular-nums">{ranked.length}</p></div></div>
                        <div className="flex items-center justify-center gap-3 p-4"><Timer className="hidden h-6 w-6 text-red-500 sm:block" /><div><p className="text-xs text-zinc-400">Fastest lap</p><p className="text-xl font-black tabular-nums text-red-400">{ranked[0]?.timing ?? "—"}</p></div></div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
