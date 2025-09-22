-- Migration: 005_create_exercise_sets_table.sql
-- Create exercise_sets table for tracking individual sets with reps and weight

CREATE TABLE exercise_sets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workout_exercise_id UUID NOT NULL REFERENCES workout_exercises(id) ON DELETE CASCADE,
    set_number INTEGER NOT NULL, -- 1, 2, 3, etc.
    reps INTEGER, -- number of repetitions (null for time-based exercises)
    weight_kg DECIMAL(6,2), -- weight used (null for bodyweight exercises)
    duration_seconds INTEGER, -- for time-based exercises like plank
    distance_meters DECIMAL(8,2), -- for distance-based exercises
    rest_seconds INTEGER, -- rest time after this set
    rpe INTEGER CHECK (rpe >= 1 AND rpe <= 10), -- Rate of Perceived Exertion (1-10)
    notes TEXT, -- notes for this specific set
    is_completed BOOLEAN DEFAULT TRUE, -- did the user complete this set as planned
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_exercise_sets_workout_exercise_id ON exercise_sets(workout_exercise_id);
CREATE INDEX idx_exercise_sets_set_number ON exercise_sets(workout_exercise_id, set_number);

-- Ensure unique set numbers per workout exercise
CREATE UNIQUE INDEX idx_exercise_sets_unique_set ON exercise_sets(workout_exercise_id, set_number);