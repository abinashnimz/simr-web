const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://apis.xesports.pro";

type ApiResponse<T = any> = {
    ok: boolean;
    data?: T;
    message?: string;
    details?: any[];
};

export interface DefRegistrationData {
    facultyName: string;
    facultyEmail: string;
    facultryContact: string; // Keeping the typo as per requirement/API
    orgName: string;
    orgAddress: string;
    eventDate: string;
    emirates: string;
}

export const defService = {
    /**
     * Register a new organization
     */
    async createOrganization(data: DefRegistrationData): Promise<ApiResponse> {
        const endpoint = `${API_URL}/v1/simr/defnovice/register`;
        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ data }),
            });

            const resData = await res.json().catch(() => ({}));

            if (!res.ok) {
                return {
                    ok: false,
                    message: resData.message || "An error occurred during registration",
                    details: resData.details,
                };
            }

            return { ok: true, data: resData, message: resData.message };
        } catch (error: any) {
            console.error(`API Error (${endpoint}):`, error);
            return { ok: false, message: error.message || "Network error" };
        }
    },

    /**
     * Find all registered organizations (used to check taken dates)
     */
    async findAllOrganizations(criteria: any = {}): Promise<ApiResponse<DefRegistrationData[]>> {
        const endpoint = `${API_URL}/v1/simr/defnovice/find/all-org`;
        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ criteria }),
            });

            const resData = await res.json().catch(() => ({}));

            if (!res.ok) {
                return {
                    ok: false,
                    message: resData.message || "Failed to fetch organizations",
                };
            }

            // Ensure we return an array
            const list = Array.isArray(resData.data) ? resData.data : (Array.isArray(resData) ? resData : []);

            return { ok: true, data: list, message: resData.message };
        } catch (error: any) {
            console.error(`API Error (${endpoint}):`, error);
            return { ok: false, message: error.message || "Network error" };
        }
    },

    /**
     * Search for organizations by name (Autocomplete)
     */
    async searchOrganizations(name: string): Promise<ApiResponse<string[]>> {
        const endpoint = `${API_URL}/v1/simr/defnovice/search-org?name=${encodeURIComponent(name)}`;
        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            const resData = await res.json().catch(() => ([]));

            if (!res.ok) {
                return {
                    ok: false,
                    message: "Search failed",
                };
            }

            // The API returns the array directly: [{id, college_name}, ...]
            let list: any[] = [];
            if (Array.isArray(resData)) {
                list = resData;
            } else if (resData && Array.isArray(resData.data)) {
                // Fallback in case structure changes
                list = resData.data;
            }

            // Map to strings
            const strings = list
                .filter(item => item && item.college_name)
                .map(item => item.college_name);

            return { ok: true, data: strings, message: "Success" };
        } catch (error: any) {
            console.error(`API Error (${endpoint}):`, error);
            return { ok: false, message: error.message || "Network error" };
        }
    }
};
