export interface User {
    id: string;
    name: string;
    email: string;
    profile_picture?: string;
    date_of_birth?: Date;
    height_cm?: number;
    weight_kg?: number;
    fitness_level?: "beginner" | "intermediate" | "advanced";
    goals?: string;
    created_at: Date;
    updated_at: Date;
}

export interface AuthResponse {
    success: boolean;
    token: string;
    user: User;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    profile_picture?: string;
    date_of_birth?: Date;
    height_cm?: number;
    weight_kg?: number;
    fitness_level?: "beginner" | "intermediate" | "advanced";
    goals?: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface Workout {
    id: string;
    user_id: string;
    name: string;
    date: Date;
    type: string;
    duration_minutes: number;
    distance_km?: number;
    calories?: number;
    notes?: string;
    tags?: string[];
    rating?: number;
    created_at: Date;
    updated_at: Date;
    exercises?: WorkoutExercise[];
}

export interface Exercise {
    id: string;
    name: string;
    category: string;
    muscle_groups: string[];
    equipment?: string;
    description?: string;
    instructions?: string;
    difficulty_level?: "beginner" | "intermediate" | "advanced";
    is_active: boolean;
    created_at: Date;
}

export interface WorkoutExercise {
    id: string;
    workout_id: string;
    exercise_id: string;
    order_in_workout: number;
    notes?: string;
    created_at: Date;
    exercise?: Exercise;
    sets?: ExerciseSet[];
}

export interface ExerciseSet {
    id: string;
    workout_exercise_id: string;
    set_number: number;
    reps?: number;
    weight_kg?: number;
    duration_seconds?: number;
    distance_meters?: number;
    rest_seconds?: number;
    rpe?: number;
    notes?: string;
    is_completed: boolean;
    created_at: Date;
}

export interface CreateWorkoutRequest {
    name: string;
    date: string;
    type: string;
    duration_minutes: number;
    distance_km?: number;
    calories?: number;
    notes?: string;
    tags?: string[];
    rating?: number;
    exercises?: CreateWorkoutExerciseRequest[];
}

export interface CreateWorkoutExerciseRequest {
    exercise_id: string;
    order_in_workout: number;
    notes?: string;
    sets: CreateExerciseSetRequest[];
}

export interface CreateExerciseSetRequest {
    set_number: number;
    reps?: number;
    weight_kg?: number;
    duration_seconds?: number;
    distance_meters?: number;
    rest_seconds?: number;
    rpe?: number;
    notes?: string;
    is_completed?: boolean;
}

export interface WorkoutStats {
    total_workouts: number;
    total_time: number;
    total_calories: number;
    most_frequent_type: string;
    total_distance: number;
    avg_rating: number;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: {
        message: string;
    };
}
