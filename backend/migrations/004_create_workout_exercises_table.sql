-- Migration: 004_create_workout_exercises_table.sql
-- Create workout_exercises table for tracking exercises within workouts with sets and reps

CREATE TABLE workout_exercises (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workout_id UUID NOT NULL REFERENCES workouts(id) ON DELETE CASCADE,
    exercise_id UUID NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
    order_in_workout INTEGER NOT NULL, -- order of exercise in the workout
    notes TEXT, -- specific notes for this exercise in this workout
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_workout_exercises_workout_id ON workout_exercises(workout_id);
CREATE INDEX idx_workout_exercises_exercise_id ON workout_exercises(exercise_id);
CREATE UNIQUE INDEX idx_workout_exercises_order ON workout_exercises(workout_id, order_in_workout);