-- Seed: 001_demo_user_and_workouts.sql
-- Creates demo user and sample workout data

-- Insert demo user
INSERT INTO users (id, name, email, password_hash, height_cm, weight_kg, fitness_level, goals) 
VALUES (
    '550e8400-e29b-41d4-a716-446655440000',
    'John Doe',
    'john.doe@example.com',
    '$2a$10$example.hash.for.password123', -- This would be bcrypt hash of 'password123'
    175,
    75.5,
    'intermediate',
    'Build muscle mass and improve cardiovascular health'
) ON CONFLICT (email) DO NOTHING;

-- Insert sample workouts for the demo user
INSERT INTO workouts (id, user_id, name, date, type, duration_minutes, calories, notes, tags, rating) VALUES
('651e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'Upper Body Strength', '2025-09-15', 'strength', 60, 350, 'Great workout, felt strong today', ARRAY['chest', 'back', 'arms'], 5),
('651e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440000', 'Morning Run', '2025-09-16', 'cardio', 30, 300, 'Perfect weather for running', ARRAY['cardio', 'endurance'], 4),
('651e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000', 'Leg Day', '2025-09-17', 'strength', 75, 400, 'Challenging leg workout', ARRAY['legs', 'glutes'], 4),
('651e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', 'HIIT Session', '2025-09-18', 'cardio', 25, 280, 'High intensity interval training', ARRAY['cardio', 'hiit'], 5),
('651e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440000', 'Push Day', '2025-09-19', 'strength', 55, 320, 'Focused on pushing movements', ARRAY['chest', 'shoulders', 'triceps'], 4),
('651e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440000', 'Yoga Flow', '2025-09-20', 'flexibility', 45, 150, 'Relaxing yoga session', ARRAY['flexibility', 'yoga'], 5),
('651e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440000', 'Pull Day', '2025-09-21', 'strength', 65, 380, 'Back and biceps focused', ARRAY['back', 'biceps'], 4),
('651e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440000', 'Cycling', '2025-09-22', 'cardio', 40, 320, 'Indoor cycling session', ARRAY['cardio', 'cycling'], 4);

-- Get exercise IDs for sample workout exercises
-- Workout 1: Upper Body Strength (Bench Press, Pull-ups, Overhead Press)
INSERT INTO workout_exercises (id, workout_id, exercise_id, order_in_workout, notes) VALUES
('751e8400-e29b-41d4-a716-446655440001', '651e8400-e29b-41d4-a716-446655440001', (SELECT id FROM exercises WHERE name = 'Bench Press'), 1, 'Focus on controlled movement'),
('751e8400-e29b-41d4-a716-446655440002', '651e8400-e29b-41d4-a716-446655440001', (SELECT id FROM exercises WHERE name = 'Pull-up'), 2, 'Assisted pull-ups for last set'),
('751e8400-e29b-41d4-a716-446655440003', '651e8400-e29b-41d4-a716-446655440001', (SELECT id FROM exercises WHERE name = 'Overhead Press'), 3, 'Strict form, no leg drive');

-- Sample sets for Bench Press (workout 1, exercise 1)
INSERT INTO exercise_sets (workout_exercise_id, set_number, reps, weight_kg, rest_seconds, rpe, is_completed) VALUES
('751e8400-e29b-41d4-a716-446655440001', 1, 12, 60.0, 60, 6, true),
('751e8400-e29b-41d4-a716-446655440001', 2, 10, 65.0, 90, 7, true),
('751e8400-e29b-41d4-a716-446655440001', 3, 8, 70.0, 120, 8, true),
('751e8400-e29b-41d4-a716-446655440001', 4, 6, 75.0, 120, 9, true);

-- Sample sets for Pull-ups (workout 1, exercise 2)
INSERT INTO exercise_sets (workout_exercise_id, set_number, reps, weight_kg, rest_seconds, rpe, is_completed) VALUES
('751e8400-e29b-41d4-a716-446655440002', 1, 8, NULL, 90, 7, true),
('751e8400-e29b-41d4-a716-446655440002', 2, 6, NULL, 90, 8, true),
('751e8400-e29b-41d4-a716-446655440002', 3, 5, NULL, 90, 8, true);

-- Sample sets for Overhead Press (workout 1, exercise 3)
INSERT INTO exercise_sets (workout_exercise_id, set_number, reps, weight_kg, rest_seconds, rpe, is_completed) VALUES
('751e8400-e29b-41d4-a716-446655440003', 1, 10, 45.0, 90, 6, true),
('751e8400-e29b-41d4-a716-446655440003', 2, 8, 50.0, 90, 7, true),
('751e8400-e29b-41d4-a716-446655440003', 3, 6, 52.5, 90, 8, true);

-- Workout 3: Leg Day (Squat, Deadlift)
INSERT INTO workout_exercises (id, workout_id, exercise_id, order_in_workout, notes) VALUES
('751e8400-e29b-41d4-a716-446655440004', '651e8400-e29b-41d4-a716-446655440003', (SELECT id FROM exercises WHERE name = 'Squat'), 1, 'Deep squats, full range'),
('751e8400-e29b-41d4-a716-446655440005', '651e8400-e29b-41d4-a716-446655440003', (SELECT id FROM exercises WHERE name = 'Deadlift'), 2, 'Conventional deadlift');

-- Sample sets for Squats (workout 3, exercise 1)
INSERT INTO exercise_sets (workout_exercise_id, set_number, reps, weight_kg, rest_seconds, rpe, is_completed) VALUES
('751e8400-e29b-41d4-a716-446655440004', 1, 15, 80.0, 90, 6, true),
('751e8400-e29b-41d4-a716-446655440004', 2, 12, 90.0, 120, 7, true),
('751e8400-e29b-41d4-a716-446655440004', 3, 10, 100.0, 120, 8, true),
('751e8400-e29b-41d4-a716-446655440004', 4, 8, 105.0, 120, 9, true);

-- Sample sets for Deadlifts (workout 3, exercise 2)
INSERT INTO exercise_sets (workout_exercise_id, set_number, reps, weight_kg, rest_seconds, rpe, is_completed) VALUES
('751e8400-e29b-41d4-a716-446655440005', 1, 8, 100.0, 180, 7, true),
('751e8400-e29b-41d4-a716-446655440005', 2, 6, 110.0, 180, 8, true),
('751e8400-e29b-41d4-a716-446655440005', 3, 5, 120.0, 180, 9, true);