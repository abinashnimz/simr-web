"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { getLeaderboardData } from "@/app/leaderboard/actions";

interface PlayerData {
    _id: string;
    username: string;
    email: string;
    fullName: string;
    country: string;
    gameName: string;
    category: string;
    leaderboard: number;
    createdAt: { $date: string };
    updatedAt: { $date: string };
    __v: number;
}

interface DisplayPlayer extends PlayerData {
    formattedTiming: string;
}

const formatTime = (ms: number): string => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = ms % 1000;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}:${milliseconds.toString().padStart(3, "0")}`;
};

export const TournamentLeaderboard = ({ eventId, tournamentId }: { eventId: string; tournamentId: string }) => {
    const [leaderboardData, setLeaderboardData] = useState<PlayerData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const data = await getLeaderboardData(eventId, tournamentId);
                if (Array.isArray(data)) {
                    setLeaderboardData(data);
                } else {
                    setLeaderboardData([]);
                }
            } catch (err) {
                console.error("Error fetching leaderboard:", err);
                setError("Failed to load rankings");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [eventId, tournamentId]);

    const filteredData = useMemo(() => {
        if (!leaderboardData.length) return [];
        let data: DisplayPlayer[] = leaderboardData.map((player: any) => {
            // Handle nested user object from API
            const username = player.username || player.user?.username || "Unknown";
            const fullName = player.fullName || player.user?.fullName || player.user?.username || username;
            const country = player.country || player.user?.country || "";
            const email = player.email || player.user?.email || "";
            const timing = player.leaderboard ?? player.bestLapTime ?? 0;
            return {
                ...player,
                username,
                fullName,
                country,
                email,
                leaderboard: timing,
                formattedTiming: formatTime(timing),
            };
        });
        return data.sort((a, b) => a.leaderboard - b.leaderboard);
    }, [leaderboardData]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-12 h-12 text-[#FE1801] animate-spin mb-4" />
                <p className="text-white/50 animate-pulse">Fetching latest rankings...</p>
            </div>
        );
    }

    return (
        <div className="bg-[#1a1a1a]/60 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/5 text-white/40 uppercase text-xs tracking-widest font-bold">
                            <th className="p-5 text-center w-16">Rank</th>
                            <th className="p-5">Name</th>
                            <th className="p-5 text-right font-black">Timing</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {filteredData.length > 0 ? (
                            filteredData.map((player, index) => (
                                <tr
                                    key={player._id || index}
                                    className="hover:bg-white/5 transition-colors duration-200 group cursor-pointer"
                                >
                                    <td className="p-5 text-center">
                                        <div className={`
                                            w-8 h-8 mx-auto flex items-center justify-center rounded-full font-bold text-sm
                                            ${index === 0 ? "bg-yellow-500/20 text-yellow-500 border border-yellow-500/50" :
                                                index === 1 ? "bg-gray-400/20 text-gray-300 border border-gray-400/50" :
                                                    index === 2 ? "bg-amber-700/20 text-amber-600 border border-amber-700/50" :
                                                        "text-white/50"}
                                        `}>
                                            {index + 1}
                                        </div>
                                    </td>
                                    <td className="p-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center overflow-hidden">
                                                <span className="text-xs font-bold text-white/40">{player.username.substring(0, 2).toUpperCase()}</span>
                                            </div>
                                            <div>
                                                <div className="font-bold text-white group-hover:text-[#FE1801] transition-colors">
                                                    {player.username}
                                                </div>
                                                <div className="text-xs text-white/40">
                                                    {/* <div className="flex items-center gap-2 group-hover:hidden">
                                                        <span>{player.fullName}</span>
                                                        {player.country && (
                                                            <>
                                                                <span className="w-1 h-1 rounded-full bg-white/20"></span>
                                                                <span>{player.country}</span>
                                                            </>
                                                        )}
                                                    </div> */}
                                                    {/* {player.email && (
                                                        <div className="hidden group-hover:flex items-center gap-1 text-white/60">
                                                            <span>{player.email}</span>
                                                        </div>
                                                    )} */}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-5 text-right">
                                        <span className="text-xl font-black text-[#FE1801]">
                                            {player.formattedTiming}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={3} className="p-10 text-center text-white/30 italic">
                                    No records found for this tournament.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
