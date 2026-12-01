const API_URL = process.env.NEXT_PUBLIC_API_URL;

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

        const url = endpoint.startsWith("http") ? endpoint : `${API_URL}${endpoint}`;
        const res = await fetch(url, {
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

export interface LoginResponse {
    token: string;
    username: string;
    _id?: string;
    email?: string;
    fullName?: string;
    country?: string;
}

export const authService = {
    async login(email: string, password: string) {
        return fetchClient<LoginResponse>("/v1/user/login", {
            method: "POST",
            body: JSON.stringify({
                criteria: { email, password },
            }),
        });
    },

    async signup(username: string, email: string, password: string, firstName: string, lastName: string, countryCode: string, phone: string) {
        return fetchClient("https://apis.xesports.pro/v1/user/signup", {
            method: "POST",
            body: JSON.stringify({
                data: {
                    username,
                    email,
                    password,
                    firstName,
                    lastName,
                    countryCode,
                    phone
                },
            }),
        });
    },

    async forgotPassword(email: string) {
        return fetchClient("/v1/user/sendpasswordresetmail", {
            method: "POST",
            body: JSON.stringify({
                data: { email },
            }),
        });
    },

    async resetPassword(token: string, password: string) {
        return fetchClient("/v1/user/reset/password", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                data: { password },
            }),
        });
    },

    // COMMENTED OUT - Email verification is skipped in current registration flow
    // Keeping for future reference if email verification is needed
    /*
    async verifyEmail(token: string) {
        return fetchClient("/v1/user/verify/email", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }
    */


};
