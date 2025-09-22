-- Migration: 002_create_workouts_table.sql
-- Create workouts table for tracking workout sessions

CREATE TABLE workouts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    type VARCHAR(50) NOT NULL, -- strength, cardio, flexibility, sports, etc.
    duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
    distance_km DECIMAL(8,2) DEFAULT NULL, -- for cardio workouts
    calories INTEGER DEFAULT NULL,
    notes TEXT,
    tags TEXT[], -- array of tags like ['chest', 'arms', 'push']
    rating INTEGER CHECK (rating >= 1 AND rating <= 5), -- workout satisfaction rating
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for efficient queries
CREATE INDEX idx_workouts_user_id ON workouts(user_id);
CREATE INDEX idx_workouts_date ON workouts(date);
CREATE INDEX idx_workouts_type ON workouts(type);
CREATE INDEX idx_workouts_user_date ON workouts(user_id, date);

-- Create trigger for workouts table
CREATE TRIGGER update_workouts_updated_at 
    BEFORE UPDATE ON workouts 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();