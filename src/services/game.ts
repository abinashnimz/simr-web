const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://apis.xesports.pro";

type ApiResponse<T = any> = {
    ok: boolean;
    data?: T;
    message?: string;
    details?: any[];
};

export interface Game {
    _id: string;
    name: string;
    thumbnail: string;
    status?: string;
}

export const gameService = {
    /**
     * Fetch all games
     */
    async getAllGames(): Promise<ApiResponse<Game[]>> {
        const endpoint = `${API_URL}/v1/simr/game/find/all`;
        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({}),
                next: { revalidate: 60 } // Cache for 1 minute
            });

            const resData = await res.json().catch(() => ({}));

            if (!res.ok) {
                return {
                    ok: false,
                    message: resData.message || "Failed to fetch games",
                };
            }

            // Validating and mapping data structure
            let games: Game[] = [];
            if (Array.isArray(resData)) {
                games = resData;
            } else if (resData.data && Array.isArray(resData.data)) {
                games = resData.data;
            }

            return { ok: true, data: games, message: resData.message || "Success" };
        } catch (error: any) {
            console.error(`API Error (${endpoint}):`, error);
            return { ok: false, message: error.message || "Network error" };
        }
    }
};
