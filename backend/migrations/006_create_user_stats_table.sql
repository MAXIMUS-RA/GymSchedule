-- Migration: 006_create_user_stats_table.sql
-- Create user_stats table for caching user statistics and progress tracking

CREATE TABLE user_stats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    total_workouts INTEGER DEFAULT 0,
    total_duration_minutes INTEGER DEFAULT 0,
    total_calories INTEGER DEFAULT 0,
    total_distance_km DECIMAL(8,2) DEFAULT 0,
    avg_rating DECIMAL(3,2), -- average workout rating for the period
    most_frequent_exercise_type VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_user_stats_user_id ON user_stats(user_id);
CREATE INDEX idx_user_stats_date ON user_stats(date);
CREATE UNIQUE INDEX idx_user_stats_user_date ON user_stats(user_id, date);

-- Create trigger for user_stats table
CREATE TRIGGER update_user_stats_updated_at 
    BEFORE UPDATE ON user_stats 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();