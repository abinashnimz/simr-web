const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://apis.xesports.pro";
import { TournamentDetail } from "@/app/(data)/tournaments";

if (!API_URL) {
    console.warn("NEXT_PUBLIC_API_URL is not defined");
}

type ApiResponse<T = any> = {
    ok: boolean;
    data?: T;
    message?: string;
    details?: any[];
};

async function fetchClient<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    try {
        const headers = {
            "Content-Type": "application/json",
            ...options.headers,
        };

        const res = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers,
        });

        const data = await res.json().catch(() => ({}));
        // console.log(`[API] ${endpoint} response:`, data);

        if (!res.ok) {
            return {
                ok: false,
                message: data.message || "An error occurred",
                details: data.details,
            };
        }

        return { ok: true, data, message: data.message };
    } catch (error: any) {
        console.error(`API Error (${endpoint}):`, error);
        return { ok: false, message: error.message || "Network error" };
    }
}

export const tournamentService = {
    /**
     * Join a tournament using the tournament ID
     * Requires user to be authenticated (token in localStorage)
     * @param tournamentId - MongoDB _id of the tournament to join
     */
    async joinTournament(tournamentId: string, fields: Record<string, string>) {
        const token = localStorage.getItem("token");

        if (!token) {
            return {
                ok: false,
                message: "Authentication required. Please login first.",
            };
        }

        return fetchClient("/v1/simr/tournament/join", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                criteria: {
                    _id: tournamentId,
                    ...fields,
                },
            }),
        });
    },

    /**
     * Get all tournaments
     */
    async getAllTournaments() {
        return fetchClient("/v1/simr/tournament/find/all", {
            method: "POST",
            body: JSON.stringify({}),
        });
    },

    /**
     * Get a single tournament by ID
     * @param tournamentId - MongoDB _id or slug of the tournament
     */
    async getTournamentById(tournamentId: string) {

        // Get userId from localStorage if available (client-side only check)
        // STRICT REQUIREMENT: If user not logged in, userId MUST be empty string ""
        let userId = "";
        if (typeof window !== 'undefined') {
            const storedUserId = localStorage.getItem("userId");
            if (storedUserId && storedUserId !== "undefined" && storedUserId !== "null") {
                userId = storedUserId;
            }
        }



        return fetchClient<TournamentDetail>(`/v1/simr/tournament/find/${tournamentId}`, {
            method: "POST",
            body: JSON.stringify({
                criteria: {
                    userId: userId
                }
            })
        });
    },
};
