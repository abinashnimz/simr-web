"use server";

import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://apis.xesports.pro";

export async function getLeaderboardData(eventId: string, tournamentId: string) {
    try {
        const criteria: Record<string, string> = {};
        if (eventId) criteria.event = eventId;
        if (tournamentId) criteria.tournament = tournamentId;

        const payload = { criteria };

        const response = await axios.post(
            ${API_URL}/v1/simr/leaderboard/find-all,
            payload,
            {
                headers: { "Content-Type": "application/json" },
            }
        );

        const data = response.data;
        const rawArray = Array.isArray(data) ? data : (data?.data ?? []);
        
        // Strip sensitive fields like email from the response before returning to client
        return rawArray.map((item: any) => ({
            _id: item._id,
            event: item.event,
            tournament: item.tournament,
            bestLapTime: item.bestLapTime,
            leaderboard: item.leaderboard,
            username: item.username,
            fullName: item.fullName,
            country: item.country,
            user: {
                username: item.user?.username || item.username || "Unknown",
                fullName: item.user?.fullName,
                country: item.user?.country
            }
        }));
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error("Server Action Axios Error:", error.response?.data || error.message);
            return [];
        }
        console.error("Server Action Error:", error);
        return [];
    }
}

export async function getEvents(): Promise<{ _id: string; name: string }[]> {
    try {
        const response = await axios.post(${API_URL}/v1/simr/event/find-all, {}, {
            headers: { "Content-Type": "application/json" },
        });

        const data = response.data;
        // API may return array directly or wrapped in { data: [...] }
        const events = Array.isArray(data) ? data : (data?.data ?? []);
        return events.map((e: any) => ({ _id: e._id, name: e.name }));
    } catch (error) {
        console.error("Error fetching events:", error);
        return [];
    }
}

export async function getTournaments(): Promise<{ _id: string; name: string; eventId: string }[]> {
    try {
        const response = await axios.post(${API_URL}/v1/simr/tournament/find-all, {}, {
            headers: { "Content-Type": "application/json" },
        });

        const data = response.data;
        // API may return array directly or wrapped in { data: [...] }
        const tournaments = Array.isArray(data) ? data : (data?.data ?? []);
        return tournaments.map((t: any) => ({
            _id: t._id,
            name: t.name,
            eventId: t.eventId ?? t.event ?? "",
        }));
    } catch (error) {
        console.error("Error fetching tournaments:", error);
        return [];
    }
}