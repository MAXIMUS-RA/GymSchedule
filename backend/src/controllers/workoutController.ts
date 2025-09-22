import { Request, Response, NextFunction } from 'express';
import { WorkoutService } from '../services/workoutService';
import { CreateWorkoutRequest } from '../types';
import { AuthenticatedRequest } from '../middleware/auth';

const workoutService = new WorkoutService();

export const createWorkout = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const workoutData: CreateWorkoutRequest = req.body;
    const workout = await workoutService.createWorkout(
      req.user.id,
      workoutData
    );

    res.status(201).json({
      success: true,
      data: workout,
    });
  } catch (error) {
    next(error);
  }
};

export const getWorkouts = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const filters = {
      start: req.query.start as string,
      end: req.query.end as string,
      type: req.query.type as string,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };

    const result = await workoutService.getWorkouts(req.user.id, filters);

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

export const getWorkoutById = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const workoutId = req.params.id;
    const workout = await workoutService.getWorkoutById(req.user.id, workoutId);

    if (!workout) {
      res.status(404).json({
        success: false,
        error: { message: 'Workout not found' },
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: workout,
    });
  } catch (error) {
    next(error);
  }
};

export const updateWorkout = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const workoutId = req.params.id;
    const updates: Partial<CreateWorkoutRequest> = req.body;
    const workout = await workoutService.updateWorkout(
      req.user.id,
      workoutId,
      updates
    );

    res.status(200).json({
      success: true,
      data: workout,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteWorkout = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const workoutId = req.params.id;
    await workoutService.deleteWorkout(req.user.id, workoutId);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const getExercises = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const category = req.query.category as string;
    const exercises = await workoutService.getExercises(category);

    res.status(200).json({
      success: true,
      data: exercises,
    });
  } catch (error) {
    next(error);
  }
};
