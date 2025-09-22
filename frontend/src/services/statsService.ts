import { apiClient } from "./authService";
import { WorkoutStats, ApiResponse } from "../types";

export const statsApi = {
    getWorkoutSummary: async (
        params: {
            start?: string;
            end?: string;
        } = {}
    ): Promise<ApiResponse<WorkoutStats>> => {
        const response = await apiClient.get("/stats/summary", { params });
        return response.data;
    },

    getWeeklyStats: async (weeks: number = 12): Promise<ApiResponse<any[]>> => {
        const response = await apiClient.get("/stats/weekly", {
            params: { weeks },
        });
        return response.data;
    },

    getExerciseProgress: async (exerciseId: string, limit: number = 10): Promise<ApiResponse<any[]>> => {
        const response = await apiClient.get(`/stats/exercise/${exerciseId}/progress`, {
            params: { limit },
        });
        return response.data;
    },

    getMuscleGroupFrequency: async (days: number = 30): Promise<ApiResponse<any[]>> => {
        const response = await apiClient.get("/stats/muscle-groups", {
            params: { days },
        });
        return response.data;
    },

    getPersonalRecords: async (): Promise<ApiResponse<any[]>> => {
        const response = await apiClient.get("/stats/personal-records");
        return response.data;
    },
};
