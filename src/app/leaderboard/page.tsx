"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { FloatingLabelSelect } from "@/app/(components)/ui";
import { Loader2, AlertCircle } from "lucide-react";
import Footer from "@/app/(components)/(layout)/Footer";
import Header from "@/app/(components)/(layout)/Header";
import {
    getLeaderboardData,
    getEvents,
    getTournaments,
} from "./actions";

// --------------------------------------------------
// Types
// --------------------------------------------------

interface PlayerData {
    _id: string;
    event: string;
    tournament: string;
    user: {
        _id: string;
        username: string;
        email: string;
    };
    bestLapTime: number; // milliseconds
}

interface DisplayPlayer extends PlayerData {
    formattedTiming: string;
}

interface RawEvent {
    _id: string;
    name: string;
}

interface RawTournament {
    _id: string;
    name: string;
    eventId: string;
}

interface DropdownOption {
    value: string;
    label: string;
}

// --------------------------------------------------
// Helper
// --------------------------------------------------

const formatTime = (ms: number): string => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = ms % 1000;

    return `${minutes
        .toString()
        .padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}:${milliseconds
                .toString()
                .padStart(3, "0")}`;
};

// --------------------------------------------------
// Constants
// --------------------------------------------------

const ITEMS_PER_PAGE = 10;

// 3 minutes in milliseconds
const REFRESH_INTERVAL = 3 * 60 * 1000;

// --------------------------------------------------
// Component
// --------------------------------------------------

export default function LeaderboardPage() {
    // --------------------------------------------------
    // Leaderboard state
    // --------------------------------------------------

    const [leaderboardData, setLeaderboardData] = useState<PlayerData[]>(
        []
    );

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState<string | null>(null);

    // Cache:
    // {
    //   "eventId__tournamentId": [players]
    // }
    const [cachedData, setCachedData] = useState<
        Record<string, PlayerData[]>
    >({});

    // --------------------------------------------------
    // Event / Tournament data
    // --------------------------------------------------

    const [rawEvents, setRawEvents] = useState<RawEvent[]>([]);

    const [allTournaments, setAllTournaments] = useState<RawTournament[]>(
        []
    );

    // --------------------------------------------------
    // Loading states
    // --------------------------------------------------

    const [eventsLoading, setEventsLoading] = useState(true);

    const [tournamentsLoading, setTournamentsLoading] = useState(true);

    // --------------------------------------------------
    // Selected Event / Tournament
    // --------------------------------------------------

    const [selectedEventId, setSelectedEventId] =
        useState<string>("");

    const [selectedTournamentId, setSelectedTournamentId] =
        useState<string>("");

    // --------------------------------------------------
    // Pagination
    // --------------------------------------------------

    const [currentPage, setCurrentPage] = useState(1);

    // --------------------------------------------------
    // Selected category label
    // --------------------------------------------------

    const selectedCategory =
        allTournaments.find(
            (t) => t._id === selectedTournamentId
        )?.name ||
        rawEvents.find(
            (e) => e._id === selectedEventId
        )?.name ||
        "";

    // --------------------------------------------------
    // Event dropdown options
    // --------------------------------------------------

    const eventOptions: DropdownOption[] = useMemo(
        () =>
            rawEvents.map((event) => ({
                value: event._id,
                label: event.name,
            })),
        [rawEvents]
    );

    // --------------------------------------------------
    // Tournament dropdown options
    // Only tournaments belonging to selected event
    // --------------------------------------------------

    const filteredTournamentOptions: DropdownOption[] =
        useMemo(() => {
            if (!selectedEventId) return [];

            return allTournaments
                .filter(
                    (tournament) =>
                        tournament.eventId === selectedEventId
                )
                .map((tournament) => ({
                    value: tournament._id,
                    label: tournament.name,
                }));
        }, [allTournaments, selectedEventId]);

    // --------------------------------------------------
    // Fetch Events + Tournaments on initial page load
    // --------------------------------------------------

    useEffect(() => {
        const fetchAll = async () => {
            try {
                setEventsLoading(true);
                setTournamentsLoading(true);

                const [events, tournaments] = await Promise.all([
                    getEvents(),
                    getTournaments(),
                ]);

                setRawEvents(events);
                setAllTournaments(tournaments);
            } catch (err) {
                console.error(
                    "Error fetching events/tournaments:",
                    err
                );

                setError(
                    err instanceof Error
                        ? err.message
                        : "Unable to load events and tournaments"
                );
            } finally {
                setEventsLoading(false);
                setTournamentsLoading(false);
            }
        };

        fetchAll();
    }, []);

    // --------------------------------------------------
    // Event change
    // --------------------------------------------------

    const handleEventChange = (eventId: string) => {
        setSelectedEventId(eventId);

        // Reset tournament because it may belong
        // to the previous event
        setSelectedTournamentId("");

        // Reset pagination
        setCurrentPage(1);

        // Clear old leaderboard while selecting new event
        setLeaderboardData([]);
    };

    // --------------------------------------------------
    // Tournament change
    // --------------------------------------------------

    const handleTournamentChange = (tournamentId: string) => {
        setSelectedTournamentId(tournamentId);

        // Reset pagination
        setCurrentPage(1);
    };

    // --------------------------------------------------
    // Main leaderboard fetch function
    //
    // useCache = true
    //     Used for normal Event/Tournament selection
    //
    // useCache = false
    //     Used for 3-minute auto refresh
    // --------------------------------------------------

    const fetchLeaderboard = useCallback(
        async (
            eventId: string,
            tournamentId: string,
            useCache: boolean = true
        ) => {
            if (!eventId) {
                setLeaderboardData([]);
                return;
            }

            const cacheKey = `${eventId}__${tournamentId}`;

            // --------------------------------------------------
            // Use cached data if available
            // --------------------------------------------------

            if (useCache && cachedData[cacheKey]) {
                setLeaderboardData(cachedData[cacheKey]);
                return;
            }

            try {
                // --------------------------------------------------
                // ONLY show loading for normal fetch
                //
                // For automatic refresh (useCache = false),
                // the existing leaderboard remains visible.
                // --------------------------------------------------

                if (useCache) {
                    setLoading(true);
                    setError(null);
                }

                console.log(
                    useCache
                        ? "Fetching leaderboard:"
                        : "Silently refreshing leaderboard:",
                    eventId,
                    tournamentId
                );

                const data = await getLeaderboardData(
                    eventId,
                    tournamentId
                );

                if (Array.isArray(data)) {
                    // --------------------------------------------------
                    // Update leaderboard
                    //
                    // Existing leaderboard stays visible while the
                    // background request is running.
                    // It is replaced only after fresh data arrives.
                    // --------------------------------------------------

                    setLeaderboardData(data);

                    // --------------------------------------------------
                    // Update cache
                    // --------------------------------------------------

                    setCachedData((prev) => ({
                        ...prev,
                        [cacheKey]: data,
                    }));
                } else if (useCache) {
                    // Only clear data for a normal fetch.
                    //
                    // During silent refresh, keep the existing
                    // leaderboard visible if API returns unexpected data.
                    setLeaderboardData([]);
                }
            } catch (err) {
                console.error(
                    "Error fetching leaderboard:",
                    err
                );

                // --------------------------------------------------
                // IMPORTANT:
                //
                // If this is the 3-minute background refresh,
                // DO NOT show the error screen and DO NOT clear
                // the existing leaderboard.
                // --------------------------------------------------

                if (useCache) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "An unknown error occurred"
                    );

                    setLeaderboardData([]);
                }
            } finally {
                // --------------------------------------------------
                // Only stop loading for normal fetch
                //
                // Silent refresh never changes loading state.
                // --------------------------------------------------

                if (useCache) {
                    setLoading(false);
                }
            }
        },
        [cachedData]
    );

    // --------------------------------------------------
    // Fetch leaderboard when Event / Tournament changes
    // --------------------------------------------------

    useEffect(() => {
        if (!selectedEventId) {
            setLeaderboardData([]);
            return;
        }

        fetchLeaderboard(
            selectedEventId,
            selectedTournamentId,
            true
        );
    }, [
        selectedEventId,
        selectedTournamentId,
        fetchLeaderboard,
    ]);

    // --------------------------------------------------
    // AUTO REFRESH LEADERBOARD EVERY 3 MINUTES
    // --------------------------------------------------

    useEffect(() => {
        if (!selectedEventId) {
            return;
        }

        console.log(
            "Leaderboard auto-refresh started."
        );

        const interval = setInterval(() => {
            console.log(
                "Refreshing leaderboard after 3 minutes..."
            );

            fetchLeaderboard(
                selectedEventId,
                selectedTournamentId,
                false // IMPORTANT: Ignore cache
            );
        }, REFRESH_INTERVAL);

        // --------------------------------------------------
        // Cleanup interval
        // --------------------------------------------------

        return () => {
            console.log(
                "Leaderboard auto-refresh stopped."
            );

            clearInterval(interval);
        };
    }, [
        selectedEventId,
        selectedTournamentId,
        fetchLeaderboard,
    ]);

    // --------------------------------------------------
    // Format + Sort leaderboard
    // --------------------------------------------------

    const filteredData = useMemo(() => {
        if (!leaderboardData.length) {
            return [];
        }

        return leaderboardData
            .map(
                (player) =>
                    ({
                        ...player,
                        formattedTiming: formatTime(
                            player.bestLapTime
                        ),
                    }) as DisplayPlayer
            )
            .sort(
                (a, b) =>
                    a.bestLapTime - b.bestLapTime
            );
    }, [leaderboardData]);

    // --------------------------------------------------
    // Total pages
    // --------------------------------------------------

    const totalPages = Math.max(
        1,
        Math.ceil(
            filteredData.length / ITEMS_PER_PAGE
        )
    );

    // --------------------------------------------------
    // Paginated data
    // --------------------------------------------------

    const paginatedData = useMemo(() => {
        const start =
            (currentPage - 1) * ITEMS_PER_PAGE;

        return filteredData.slice(
            start,
            start + ITEMS_PER_PAGE
        );
    }, [
        filteredData,
        currentPage,
    ]);

    // --------------------------------------------------
    // Page numbers
    // --------------------------------------------------

    const pageNumbers = useMemo(() => {
        const delta = 2;

        const range: number[] = [];

        for (
            let i = Math.max(
                1,
                currentPage - delta
            );
            i <=
            Math.min(
                totalPages,
                currentPage + delta
            );
            i++
        ) {
            range.push(i);
        }

        return range;
    }, [
        currentPage,
        totalPages,
    ]);

    // --------------------------------------------------
    // Go to page
    // --------------------------------------------------

    const goToPage = useCallback(
        (page: number) => {
            setCurrentPage(
                Math.max(
                    1,
                    Math.min(
                        page,
                        totalPages
                    )
                )
            );
        },
        [totalPages]
    );

    // --------------------------------------------------
    // Error UI
    // --------------------------------------------------

    if (error) {
        return (
            <div className="min-h-screen bg-black/80 bg-[url('/images/byClient/bg-secondary.jpg')] bg-cover bg-center bg-blend-darken text-white flex items-center justify-center p-4">
                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 max-w-md text-center">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />

                    <h2 className="text-xl font-bold text-red-400 mb-2">
                        Unable to Load Leaderboard
                    </h2>

                    <p className="text-white/60 mb-4">
                        {error}
                    </p>

                    <button
                        onClick={() =>
                            window.location.reload()
                        }
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <Header />
            <div className="min-h-screen text-white pb-20 pt-14 md:pt-24 px-4 md:px-8 bg-black/80 bg-[url('/images/byClient/bg-secondary.jpg')] bg-cover bg-center bg-blend-darken overflow-x-hidden">

                {/* Header */}
                <div className="max-w-9/12 mx-auto mb-10 text-center px-2">
                    <h1 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-wide sm:tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-2">
                        Leaderboard
                    </h1>
                    <div className="h-1 w-24 bg-crimson-500 mx-auto rounded-full shadow-[0_0_15px_rgba(231,41,64,0.6)]"></div>
                    <p className="text-white/60 mt-4 text-base md:text-lg">
                        Top players ranking for {selectedCategory}
                    </p>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="w-12 h-12 text-crimson-500 animate-spin mb-4" />
                        <p className="text-white/50 animate-pulse">Fetching latest rankings...</p>
                    </div>
                ) : (
                    <>
                        {(eventsLoading || tournamentsLoading) && (
                            <div className="flex justify-center py-4">
                                <Loader2 className="w-5 h-5 text-crimson-500 animate-spin" />
                            </div>
                        )}
                        {/* Filters */}
                        {!eventsLoading && !tournamentsLoading && (
                            <div className="max-w-9/12 mx-auto mb-8 flex flex-col md:flex-row gap-4 justify-center">
                                {/* Event dropdown */}
                                {eventOptions.length > 0 && (
                                    <FloatingLabelSelect
                                        id="filter-event"
                                        label="Select Event"
                                        options={eventOptions}
                                        value={selectedEventId}
                                        onChange={handleEventChange}
                                        className="w-full md:w-1/3"
                                    />
                                )}
                                {/* Tournament dropdown — only when event selected and has tournaments */}
                                {selectedEventId && filteredTournamentOptions.length > 0 && (
                                    <FloatingLabelSelect
                                        id="filter-tournament"
                                        label="Select Tournament"
                                        options={filteredTournamentOptions}
                                        value={selectedTournamentId}
                                        onChange={handleTournamentChange}
                                        className="w-full md:w-1/3"
                                    />
                                )}
                            </div>
                        )}

                        {/* Leaderboard Table */}
                        <div className="max-w-9/12 mx-auto">
                            <div className="bg-[#1a1a1a]/60 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-white/5 text-white/40 uppercase text-xs tracking-widest font-bold">
                                                <th className="p-3 md:p-5 text-center w-12 md:w-16">Rank</th>
                                                <th className="p-3 md:p-5">Name</th>
                                                <th className="hidden sm:table-cell p-3 md:p-5 text-right font-black">Timing</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {filteredData.length > 0 ? (
                                                paginatedData.map((player, index) => {
                                                    const globalIndex = (currentPage - 1) * ITEMS_PER_PAGE + index;
                                                    return (
                                                        <tr
                                                            key={player._id || Math.random().toString()}
                                                            className="hover:bg-white/5 transition-colors duration-200 group cursor-pointer"
                                                        >
                                                            {/* Rank */}
                                                            <td className="p-3 md:p-5 text-center">
                                                                <div className={`
                                        w-7 h-7 md:w-8 md:h-8 mx-auto flex items-center justify-center rounded-full font-bold text-xs md:text-sm
                                        ${globalIndex === 0 ? "bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 shadow-[0_0_10px_rgba(234,179,8,0.3)]" :
                                                                        globalIndex === 1 ? "bg-gray-400/20 text-gray-300 border border-gray-400/50" :
                                                                            globalIndex === 2 ? "bg-amber-700/20 text-amber-600 border border-amber-700/50" :
                                                                                "text-white/50"}
                                        `}>
                                                                    {globalIndex + 1}
                                                                </div>
                                                            </td>
                                                            {/* Name + mobile timing */}
                                                            <td className="p-3 md:p-5">
                                                                <div className="flex items-center gap-2 md:gap-3">
                                                                    {/* Avatar — hidden on mobile */}
                                                                    <div className="hidden sm:flex w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-black border border-white/10 items-center justify-center overflow-hidden shrink-0">
                                                                        <span className="text-xs font-bold text-white/40">{(player.user?.username ?? "?").substring(0, 2).toUpperCase()}</span>
                                                                    </div>
                                                                    <div className="min-w-0">
                                                                        <div className="font-bold text-white group-hover:text-crimson-400 transition-colors truncate">
                                                                            {player.user?.username ?? "Unknown"}
                                                                        </div>
                                                                        {/* Timing shown inline on mobile */}
                                                                        <div className="sm:hidden text-sm font-black text-crimson-500 mt-0.5">
                                                                            {player.formattedTiming}
                                                                        </div>
                                                                        {/* <div className="hidden sm:block text-xs text-white/0 group-hover:text-white/40 transition-colors duration-200 truncate">
                                                                                {player.user?.email ?? ""}
                                                                            </div> */}
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            {/* Timing column — hidden on mobile, shown on sm+ */}
                                                            <td className="hidden sm:table-cell p-3 md:p-5 text-right">
                                                                <span className="text-lg md:text-xl font-black text-crimson-500 shadow-crimson-glow">
                                                                    {player.formattedTiming}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            ) : (
                                                <tr>
                                                    <td colSpan={3} className="p-10 text-center text-white/30 italic">
                                                        No records found for the selected filters.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Pagination Controls */}
                        {filteredData.length > ITEMS_PER_PAGE && (
                            <div className="max-w-9/12 mx-auto mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                                {/* Result count */}
                                <p className="text-white/40 text-sm">
                                    Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} of {filteredData.length} results
                                </p>

                                {/* Page buttons */}
                                <div className="flex items-center gap-1">
                                    {/* First */}
                                    <button
                                        onClick={() => goToPage(1)}
                                        disabled={currentPage === 1}
                                        aria-label="First page"
                                        className="px-3 py-1.5 rounded border border-white/20 bg-white/5 text-white font-bold hover:bg-white/15 hover:border-white/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-sm"
                                    >
                                        «
                                    </button>

                                    {/* Prev */}
                                    <button
                                        onClick={() => goToPage(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        aria-label="Previous page"
                                        className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/15 hover:border-white/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-sm"
                                    >
                                        ‹ <span>Prev</span>
                                    </button>

                                    {/* Leading ellipsis */}
                                    {pageNumbers[0] > 1 && (
                                        <span className="px-2 py-1.5 text-white/30 text-sm select-none">…</span>
                                    )}

                                    {/* Page numbers */}
                                    {pageNumbers.map(page => (
                                        <button
                                            key={page}
                                            onClick={() => goToPage(page)}
                                            aria-current={page === currentPage ? "page" : undefined}
                                            className={`
                                                    w-9 h-9 rounded font-bold text-sm transition-all duration-200
                                                    ${page === currentPage
                                                    ? "bg-crimson-600 text-white shadow-[0_0_12px_rgba(231,41,64,0.5)]"
                                                    : "text-white/50 hover:text-white hover:bg-white/10"
                                                }
                                                `}
                                        >
                                            {page}
                                        </button>
                                    ))}

                                    {/* Trailing ellipsis */}
                                    {pageNumbers[pageNumbers.length - 1] < totalPages && (
                                        <span className="px-2 py-1.5 text-white/30 text-sm select-none">…</span>
                                    )}

                                    {/* Next */}
                                    <button
                                        onClick={() => goToPage(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        aria-label="Next page"
                                        className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/15 hover:border-white/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-sm"
                                    >
                                        <span>Next</span> ›
                                    </button>

                                    {/* Last */}
                                    <button
                                        onClick={() => goToPage(totalPages)}
                                        disabled={currentPage === totalPages}
                                        aria-label="Last page"
                                        className="px-3 py-1.5 rounded border border-white/20 bg-white/5 text-white font-bold hover:bg-white/15 hover:border-white/40 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-sm"
                                    >
                                        »
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
            <Footer />
        </>
    );
}
