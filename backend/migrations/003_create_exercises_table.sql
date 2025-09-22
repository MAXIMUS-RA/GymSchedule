-- Migration: 003_create_exercises_table.sql
-- Create exercises table for exercise library

CREATE TABLE exercises (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    category VARCHAR(100) NOT NULL, -- chest, back, legs, shoulders, arms, core, cardio
    muscle_groups TEXT[] NOT NULL, -- ['chest', 'triceps'] for bench press
    equipment VARCHAR(100), -- barbell, dumbbell, machine, bodyweight, etc.
    description TEXT,
    instructions TEXT,
    difficulty_level VARCHAR(20) CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_exercises_category ON exercises(category);
CREATE INDEX idx_exercises_name ON exercises(name);

-- Insert some common exercises
INSERT INTO exercises (name, category, muscle_groups, equipment, difficulty_level, description) VALUES
('Bench Press', 'chest', ARRAY['chest', 'triceps', 'shoulders'], 'barbell', 'intermediate', 'Classic chest exercise with barbell'),
('Squat', 'legs', ARRAY['quadriceps', 'glutes', 'hamstrings'], 'barbell', 'intermediate', 'Fundamental leg exercise'),
('Deadlift', 'legs', ARRAY['hamstrings', 'glutes', 'back'], 'barbell', 'advanced', 'Full body compound movement'),
('Pull-up', 'back', ARRAY['lats', 'biceps', 'rhomboids'], 'bodyweight', 'intermediate', 'Upper body pulling exercise'),
('Push-up', 'chest', ARRAY['chest', 'triceps', 'shoulders'], 'bodyweight', 'beginner', 'Basic bodyweight chest exercise'),
('Dumbbell Row', 'back', ARRAY['lats', 'rhomboids', 'biceps'], 'dumbbell', 'beginner', 'Single arm rowing motion'),
('Overhead Press', 'shoulders', ARRAY['shoulders', 'triceps'], 'barbell', 'intermediate', 'Vertical pressing movement'),
('Bicep Curl', 'arms', ARRAY['biceps'], 'dumbbell', 'beginner', 'Isolated bicep exercise'),
('Tricep Dip', 'arms', ARRAY['triceps'], 'bodyweight', 'intermediate', 'Bodyweight tricep exercise'),
('Plank', 'core', ARRAY['abs', 'core'], 'bodyweight', 'beginner', 'Isometric core strengthening'),
('Running', 'cardio', ARRAY['legs', 'cardiovascular'], 'none', 'beginner', 'Cardiovascular endurance exercise'),
('Cycling', 'cardio', ARRAY['legs', 'cardiovascular'], 'machine', 'beginner', 'Low impact cardio exercise');