import { Request, Response, NextFunction } from 'express';
import { StatsService } from '../services/statsService';
import { AuthenticatedRequest } from '../middleware/auth';

const statsService = new StatsService();

export const getWorkoutSummary = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const startDate = req.query.start as string;
    const endDate = req.query.end as string;

    const summary = await statsService.getWorkoutSummary(req.user.id, startDate, endDate);
    
    res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};

export const getWeeklyStats = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const weeks = req.query.weeks ? parseInt(req.query.weeks as string) : 12;
    const stats = await statsService.getWeeklyStats(req.user.id, weeks);
    
    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

export const getExerciseProgress = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const exerciseId = req.params.exerciseId;
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;

    const progress = await statsService.getExerciseProgress(req.user.id, exerciseId, limit);
    
    res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    next(error);
  }
};

export const getMuscleGroupFrequency = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const days = req.query.days ? parseInt(req.query.days as string) : 30;
    const frequency = await statsService.getMuscleGroupFrequency(req.user.id, days);
    
    res.status(200).json({
      success: true,
      data: frequency,
    });
  } catch (error) {
    next(error);
  }
};

export const getPersonalRecords = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      return next(new Error('User not authenticated'));
    }

    const records = await statsService.getPersonalRecords(req.user.id);
    
    res.status(200).json({
      success: true,
      data: records,
    });
  } catch (error) {
    next(error);
  }
};