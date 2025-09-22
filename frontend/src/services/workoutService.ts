import { apiClient } from "./authService";
import { Workout, CreateWorkoutRequest, PaginatedResponse, Exercise, ApiResponse } from "../types";

export const workoutApi = {
    getWorkouts: async (
        params: {
            start?: string;
            end?: string;
            type?: string;
            page?: number;
            limit?: number;
        } = {}
    ): Promise<PaginatedResponse<Workout>> => {
        const response = await apiClient.get("/workouts", { params });
        return response.data;
    },

    getWorkoutById: async (id: string): Promise<ApiResponse<Workout>> => {
        const response = await apiClient.get(`/workouts/${id}`);
        return response.data;
    },

    createWorkout: async (workoutData: CreateWorkoutRequest): Promise<ApiResponse<Workout>> => {
        const response = await apiClient.post("/workouts", workoutData);
        return response.data;
    },

    updateWorkout: async (id: string, updates: Partial<CreateWorkoutRequest>): Promise<ApiResponse<Workout>> => {
        const response = await apiClient.put(`/workouts/${id}`, updates);
        return response.data;
    },

    deleteWorkout: async (id: string): Promise<void> => {
        await apiClient.delete(`/workouts/${id}`);
    },

    getExercises: async (category?: string): Promise<ApiResponse<Exercise[]>> => {
        const params = category ? { category } : {};
        const response = await apiClient.get("/workouts/exercises", { params });
        return response.data;
    },
};
