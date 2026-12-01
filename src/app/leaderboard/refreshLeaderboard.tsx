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
                setLoading(true);
                setError(null);

                console.log(
                    "Fetching leaderboard:",
                    eventId,
                    tournamentId
                );

                const data = await getLeaderboardData(
                    eventId,
                    tournamentId
                );

                if (Array.isArray(data)) {
                    // Update leaderboard
                    setLeaderboardData(data);

                    // Update cache
                    setCachedData((prev) => ({
                        ...prev,
                        [cacheKey]: data,
                    }));
                } else {
                    setLeaderboardData([]);
                }
            } catch (err) {
                console.error(
                    "Error fetching leaderboard:",
                    err
                );

                setError(
                    err instanceof Error
                        ? err.message
                        : "An unknown error occurred"
                );

                setLeaderboardData([]);
            } finally {
                setLoading(false);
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
}