import { query } from '../config/database';
import { 
  Workout, 
  CreateWorkoutRequest, 
  WorkoutExercise, 
  ExerciseSet, 
  PaginatedResponse 
} from '../types';
import { createError } from '../middleware/errorHandler';

export class WorkoutService {
  async createWorkout(userId: string, workoutData: CreateWorkoutRequest): Promise<Workout> {
    const client = await require('../config/database').pool.connect();
    
    try {
      await client.query('BEGIN');
      
      // Create the workout
      const workoutResult = await client.query(
        `INSERT INTO workouts (user_id, name, date, type, duration_minutes, distance_km, calories, notes, tags, rating)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         RETURNING *`,
        [
          userId,
          workoutData.name,
          workoutData.date,
          workoutData.type,
          workoutData.duration_minutes,
          workoutData.distance_km || null,
          workoutData.calories || null,
          workoutData.notes || null,
          workoutData.tags || null,
          workoutData.rating || null,
        ]
      );

      const workout = workoutResult.rows[0];

      // Create workout exercises and sets if provided
      if (workoutData.exercises && workoutData.exercises.length > 0) {
        for (const exerciseData of workoutData.exercises) {
          // Create workout exercise
          const workoutExerciseResult = await client.query(
            `INSERT INTO workout_exercises (workout_id, exercise_id, order_in_workout, notes)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
              workout.id,
              exerciseData.exercise_id,
              exerciseData.order_in_workout,
              exerciseData.notes || null,
            ]
          );

          const workoutExercise = workoutExerciseResult.rows[0];

          // Create exercise sets
          for (const setData of exerciseData.sets) {
            await client.query(
              `INSERT INTO exercise_sets (workout_exercise_id, set_number, reps, weight_kg, duration_seconds, distance_meters, rest_seconds, rpe, notes, is_completed)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
              [
                workoutExercise.id,
                setData.set_number,
                setData.reps || null,
                setData.weight_kg || null,
                setData.duration_seconds || null,
                setData.distance_meters || null,
                setData.rest_seconds || null,
                setData.rpe || null,
                setData.notes || null,
                setData.is_completed !== undefined ? setData.is_completed : true,
              ]
            );
          }
        }
      }

      await client.query('COMMIT');
      return workout;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async getWorkouts(
    userId: string,
    filters: {
      start?: string;
      end?: string;
      type?: string;
      page?: number;
      limit?: number;
    }
  ): Promise<PaginatedResponse<Workout>> {
    const page = filters.page || 1;
    const limit = Math.min(filters.limit || 10, 100); // Max 100 items per page
    const offset = (page - 1) * limit;

    let whereClause = 'WHERE user_id = $1';
    const params: any[] = [userId];
    let paramCounter = 2;

    // Add date range filter
    if (filters.start) {
      whereClause += ` AND date >= $${paramCounter}`;
      params.push(filters.start);
      paramCounter++;
    }

    if (filters.end) {
      whereClause += ` AND date <= $${paramCounter}`;
      params.push(filters.end);
      paramCounter++;
    }

    // Add type filter
    if (filters.type) {
      whereClause += ` AND type = $${paramCounter}`;
      params.push(filters.type);
      paramCounter++;
    }

    // Get total count
    const countResult = await query(
      `SELECT COUNT(*) as total FROM workouts ${whereClause}`,
      params
    );
    const total = parseInt(countResult.rows[0].total);

    // Get workouts with pagination
    const workoutsResult = await query(
      `SELECT * FROM workouts ${whereClause} 
       ORDER BY date DESC, created_at DESC 
       LIMIT $${paramCounter} OFFSET $${paramCounter + 1}`,
      [...params, limit, offset]
    );

    return {
      data: workoutsResult.rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getWorkoutById(userId: string, workoutId: string): Promise<Workout | null> {
    const result = await query(
      `SELECT w.*, 
              JSON_AGG(
                CASE WHEN we.id IS NOT NULL THEN
                  JSON_BUILD_OBJECT(
                    'id', we.id,
                    'exercise_id', we.exercise_id,
                    'order_in_workout', we.order_in_workout,
                    'notes', we.notes,
                    'exercise', JSON_BUILD_OBJECT(
                      'id', e.id,
                      'name', e.name,
                      'category', e.category,
                      'muscle_groups', e.muscle_groups,
                      'equipment', e.equipment,
                      'difficulty_level', e.difficulty_level
                    ),
                    'sets', we.sets
                  )
                END
              ) FILTER (WHERE we.id IS NOT NULL) as exercises
       FROM workouts w
       LEFT JOIN workout_exercises we ON w.id = we.workout_id
       LEFT JOIN exercises e ON we.exercise_id = e.id
       LEFT JOIN (
         SELECT workout_exercise_id, JSON_AGG(
           JSON_BUILD_OBJECT(
             'id', id,
             'set_number', set_number,
             'reps', reps,
             'weight_kg', weight_kg,
             'duration_seconds', duration_seconds,
             'distance_meters', distance_meters,
             'rest_seconds', rest_seconds,
             'rpe', rpe,
             'notes', notes,
             'is_completed', is_completed
           ) ORDER BY set_number
         ) as sets
         FROM exercise_sets
         GROUP BY workout_exercise_id
       ) es ON we.id = es.workout_exercise_id
       WHERE w.user_id = $1 AND w.id = $2
       GROUP BY w.id`,
      [userId, workoutId]
    );

    return result.rows.length > 0 ? result.rows[0] : null;
  }

  async updateWorkout(
    userId: string,
    workoutId: string,
    updates: Partial<CreateWorkoutRequest>
  ): Promise<Workout> {
    const updateFields: string[] = [];
    const values: any[] = [];
    let paramCounter = 1;

    // Build dynamic update query
    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'exercises' && value !== undefined) {
        updateFields.push(`${key} = $${paramCounter}`);
        values.push(value);
        paramCounter++;
      }
    });

    if (updateFields.length === 0) {
      throw createError('No valid fields to update', 400);
    }

    values.push(userId, workoutId); // Add userId and workoutId as the last parameters

    const result = await query(
      `UPDATE workouts SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE user_id = $${paramCounter} AND id = $${paramCounter + 1}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      throw createError('Workout not found', 404);
    }

    return result.rows[0];
  }

  async deleteWorkout(userId: string, workoutId: string): Promise<void> {
    const result = await query(
      'DELETE FROM workouts WHERE user_id = $1 AND id = $2',
      [userId, workoutId]
    );

    if (result.rowCount === 0) {
      throw createError('Workout not found', 404);
    }
  }

  async getExercises(category?: string): Promise<any[]> {
    let whereClause = 'WHERE is_active = true';
    const params: any[] = [];

    if (category) {
      whereClause += ' AND category = $1';
      params.push(category);
    }

    const result = await query(
      `SELECT * FROM exercises ${whereClause} ORDER BY name`,
      params
    );

    return result.rows;
  }
}