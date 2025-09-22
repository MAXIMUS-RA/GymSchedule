import axios, { AxiosResponse } from "axios";
import { AuthResponse, LoginRequest, RegisterRequest, User } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8001/api";

// Create axios instance with default config
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("gym_schedule_token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("gym_schedule_token");
            localStorage.removeItem("gym_schedule_user");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export const authApi = {
    register: async (userData: RegisterRequest): Promise<AuthResponse> => {
        const response: AxiosResponse<AuthResponse> = await apiClient.post("/auth/register", userData);
        return response.data;
    },

    login: async (credentials: LoginRequest): Promise<AuthResponse> => {
        const response: AxiosResponse<AuthResponse> = await apiClient.post("/auth/login", credentials);
        return response.data;
    },

    getProfile: async (): Promise<{ success: boolean; user: User }> => {
        const response = await apiClient.get("/auth/profile");
        return response.data;
    },

    updateProfile: async (updates: Partial<RegisterRequest>): Promise<{ success: boolean; user: User }> => {
        const response = await apiClient.put("/auth/profile", updates);
        return response.data;
    },
};

export { apiClient };
