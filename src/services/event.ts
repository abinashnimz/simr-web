const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://apis.xesports.pro";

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

export interface Event {
    _id: string;
    id?: string;
    name: string;
    description?: string;
    game?: string | { name: string; shortName?: string };
    imageUrl?: string;
    assets?: {
        desktopThumbnail?: string;
        mobileThumbnail?: string;
        desktopBanner?: string;
        mobileBanner?: string;
        logo?: string;
    };
    startDate?: string;
    endDate?: string;
    registrationStart?: string;
    registrationEnd?: string;
    maxParticipants?: number;
    currentParticipants?: number;
    prizePool?: string;
    status?: "upcoming" | "live" | "completed";
    location?: string;
    mode?: string;
    format?: string;
    tournamentType?: string;
    overview?: string;
    rules?: string;
    schedule?: string;
    partners?: {
        _id: string;
        name: string;
        logo?: string;
        thumbnail?: string;
        websiteLink?: string;
    }[];
}

export const eventService = {
    /**
     * Get all events
     */
    async getAllEvents() {

        const response = await fetchClient<Event[]>("/v1/simr/event/find-all", {
            method: "POST",
            body: JSON.stringify({}),
        });


        return response;
    },

    /**
     * Get a single event by ID
     */
    async getEventById(eventId: string) {

        const response = await fetchClient<Event>(`/v1/simr/event/find/${eventId}`, {
            method: "POST",
            body: JSON.stringify({}),
        });

        return response;
    },


    /**
     * Get a detailed event (including tournaments) by ID
     */
    async getDetailedEventById(eventId: string) {

        const response = await fetchClient<{ event: Event; tournaments: any[] }>(`/v1/simr/event/find/${eventId}`, {
            method: "POST",
            body: JSON.stringify({
                ev_project: "name description season startDate endDate partners redirectionLink assets",
                tr_project: "name game assets isDraft _id eventId redirectionLink isOwn"
            }),
        });


        return response;
    },

    /**
     * Join an event (requires authentication)
     */
    async joinEvent(eventId: string) {
        const token = localStorage.getItem("token");

        if (!token) {
            return {
                ok: false,
                message: "Authentication required. Please login first.",
            };
        }

        const response = await fetchClient("/v1/simr/event/join", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                criteria: {
                    _id: eventId,
                },
            }),
        });

        return response;
    },
};
