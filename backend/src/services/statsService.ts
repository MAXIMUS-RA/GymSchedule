import { query } from '../config/database';
import { WorkoutStats } from '../types';

export class StatsService {
  async getWorkoutSummary(
    userId: string,
    startDate?: string,
    endDate?: string
  ): Promise<WorkoutStats> {
    let whereClause = 'WHERE user_id = $1';
    const params: any[] = [userId];
    let paramCounter = 2;

    // Add date range filter
    if (startDate) {
      whereClause += ` AND date >= $${paramCounter}`;
      params.push(startDate);
      paramCounter++;
    }

    if (endDate) {
      whereClause += ` AND date <= $${paramCounter}`;
      params.push(endDate);
      paramCounter++;
    }

    // Get comprehensive workout statistics
    const result = await query(
      `SELECT 
         COUNT(*) as total_workouts,
         COALESCE(SUM(duration_minutes), 0) as total_time,
         COALESCE(SUM(calories), 0) as total_calories,
         COALESCE(SUM(distance_km), 0) as total_distance,
         COALESCE(AVG(rating), 0) as avg_rating,
         (
           SELECT type 
           FROM workouts w2 
           ${whereClause.replace('user_id = $1', 'w2.user_id = $1')}
           GROUP BY type 
           ORDER BY COUNT(*) DESC 
           LIMIT 1
         ) as most_frequent_type
       FROM workouts w
       ${whereClause}`,
      params
    );

    const stats = result.rows[0];

    return {
      total_workouts: parseInt(stats.total_workouts) || 0,
      total_time: parseInt(stats.total_time) || 0,
      total_calories: parseInt(stats.total_calories) || 0,
      total_distance: parseFloat(stats.total_distance) || 0,
      avg_rating: parseFloat(stats.avg_rating) || 0,
      most_frequent_type: stats.most_frequent_type || '',
    };
  }

  async getWeeklyStats(userId: string, weeks: number = 12): Promise<any[]> {
    const result = await query(
      `SELECT 
         DATE_TRUNC('week', date) as week_start,
         COUNT(*) as workout_count,
         SUM(duration_minutes) as total_minutes,
         SUM(calories) as total_calories,
         AVG(rating) as avg_rating,
         STRING_AGG(DISTINCT type, ', ') as workout_types
       FROM workouts
       WHERE user_id = $1 
         AND date >= CURRENT_DATE - INTERVAL '${weeks} weeks'
       GROUP BY DATE_TRUNC('week', date)
       ORDER BY week_start DESC`,
      [userId]
    );

    return result.rows.map((row: any) => ({
      week_start: row.week_start,
      workout_count: parseInt(row.workout_count),
      total_minutes: parseInt(row.total_minutes) || 0,
      total_calories: parseInt(row.total_calories) || 0,
      avg_rating: parseFloat(row.avg_rating) || 0,
      workout_types: row.workout_types ? row.workout_types.split(', ') : [],
    }));
  }

  async getExerciseProgress(
    userId: string,
    exerciseId: string,
    limit: number = 10
  ): Promise<any[]> {
    const result = await query(
      `SELECT 
         w.date,
         w.name as workout_name,
         es.set_number,
         es.reps,
         es.weight_kg,
         es.duration_seconds,
         es.rpe,
         e.name as exercise_name
       FROM exercise_sets es
       JOIN workout_exercises we ON es.workout_exercise_id = we.id
       JOIN workouts w ON we.workout_id = w.id
       JOIN exercises e ON we.exercise_id = e.id
       WHERE w.user_id = $1 AND e.id = $2
       ORDER BY w.date DESC, es.set_number ASC
       LIMIT $3`,
      [userId, exerciseId, limit * 10] // Get more sets to show progression
    );

    return result.rows;
  }

  async getMuscleGroupFrequency(
    userId: string,
    days: number = 30
  ): Promise<any[]> {
    const result = await query(
      `SELECT 
         UNNEST(e.muscle_groups) as muscle_group,
         COUNT(*) as frequency,
         AVG(es.rpe) as avg_rpe
       FROM exercises e
       JOIN workout_exercises we ON e.id = we.exercise_id
       JOIN workouts w ON we.workout_id = w.id
       LEFT JOIN exercise_sets es ON we.id = es.workout_exercise_id
       WHERE w.user_id = $1 
         AND w.date >= CURRENT_DATE - INTERVAL '${days} days'
       GROUP BY muscle_group
       ORDER BY frequency DESC`,
      [userId]
    );

    return result.rows.map((row: any) => ({
      muscle_group: row.muscle_group,
      frequency: parseInt(row.frequency),
      avg_rpe: parseFloat(row.avg_rpe) || 0,
    }));
  }

  async getPersonalRecords(userId: string): Promise<any[]> {
    const result = await query(
      `WITH exercise_maxes AS (
         SELECT 
           e.id,
           e.name,
           e.category,
           MAX(es.weight_kg) as max_weight,
           MAX(es.reps) as max_reps,
           MAX(es.duration_seconds) as max_duration,
           MAX(es.distance_meters) as max_distance
         FROM exercises e
         JOIN workout_exercises we ON e.id = we.exercise_id
         JOIN workouts w ON we.workout_id = w.id
         JOIN exercise_sets es ON we.id = es.workout_exercise_id
         WHERE w.user_id = $1 AND es.is_completed = true
         GROUP BY e.id, e.name, e.category
       )
       SELECT * FROM exercise_maxes
       WHERE max_weight IS NOT NULL 
          OR max_reps IS NOT NULL 
          OR max_duration IS NOT NULL 
          OR max_distance IS NOT NULL
       ORDER BY name`,
      [userId]
    );

    return result.rows;
  }
}
