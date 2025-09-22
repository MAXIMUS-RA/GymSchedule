export interface User {
  id: string;
  name: string;
  email: string;
  password_hash?: string; // Optional because we don't want to expose this in responses
  profile_picture?: string;
  date_of_birth?: Date;
  height_cm?: number;
  weight_kg?: number;
  fitness_level?: 'beginner' | 'intermediate' | 'advanced';
  goals?: string;
  created_at: Date;
  updated_at: Date;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  profile_picture?: string;
  date_of_birth?: Date;
  height_cm?: number;
  weight_kg?: number;
  fitness_level?: 'beginner' | 'intermediate' | 'advanced';
  goals?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: Omit<User, 'password_hash'>;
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
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  muscle_groups: string[];
  equipment?: string;
  description?: string;
  instructions?: string;
  difficulty_level?: 'beginner' | 'intermediate' | 'advanced';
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
  exercise?: Exercise; // Populated when joining
  sets?: ExerciseSet[]; // Populated when joining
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
  rpe?: number; // Rate of Perceived Exertion (1-10)
  notes?: string;
  is_completed: boolean;
  created_at: Date;
}

export interface CreateWorkoutRequest {
  name: string;
  date: string; // ISO date string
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
  total_time: number;
  total_calories: number;
  most_frequent_type: string;
  total_distance: number;
  total_workouts: number;
  avg_rating: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}