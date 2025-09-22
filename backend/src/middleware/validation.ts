import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
import { createError } from './errorHandler';

export const validateRequest = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      const errorMessage = error.details.map(detail => detail.message).join(', ');
      next(createError(errorMessage, 400));
      return;
    }
    
    next();
  };
};

// Validation schemas
export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  profile_picture: Joi.string().uri().optional(),
  date_of_birth: Joi.date().optional(),
  height_cm: Joi.number().integer().min(50).max(300).optional(),
  weight_kg: Joi.number().min(20).max(500).optional(),
  fitness_level: Joi.string().valid('beginner', 'intermediate', 'advanced').optional(),
  goals: Joi.string().max(1000).optional(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const createWorkoutSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  date: Joi.date().iso().required(),
  type: Joi.string().min(1).max(50).required(),
  duration_minutes: Joi.number().integer().min(1).required(),
  distance_km: Joi.number().min(0).optional(),
  calories: Joi.number().integer().min(0).optional(),
  notes: Joi.string().max(2000).optional(),
  tags: Joi.array().items(Joi.string().max(50)).max(20).optional(),
  rating: Joi.number().integer().min(1).max(5).optional(),
  exercises: Joi.array().items(
    Joi.object({
      exercise_id: Joi.string().uuid().required(),
      order_in_workout: Joi.number().integer().min(1).required(),
      notes: Joi.string().max(500).optional(),
      sets: Joi.array().items(
        Joi.object({
          set_number: Joi.number().integer().min(1).required(),
          reps: Joi.number().integer().min(0).optional(),
          weight_kg: Joi.number().min(0).optional(),
          duration_seconds: Joi.number().integer().min(0).optional(),
          distance_meters: Joi.number().min(0).optional(),
          rest_seconds: Joi.number().integer().min(0).optional(),
          rpe: Joi.number().integer().min(1).max(10).optional(),
          notes: Joi.string().max(500).optional(),
          is_completed: Joi.boolean().optional(),
        })
      ).min(1).required(),
    })
  ).optional(),
});

export const updateWorkoutSchema = Joi.object({
  name: Joi.string().min(1).max(255).optional(),
  date: Joi.date().iso().optional(),
  type: Joi.string().min(1).max(50).optional(),
  duration_minutes: Joi.number().integer().min(1).optional(),
  distance_km: Joi.number().min(0).optional(),
  calories: Joi.number().integer().min(0).optional(),
  notes: Joi.string().max(2000).optional(),
  tags: Joi.array().items(Joi.string().max(50)).max(20).optional(),
  rating: Joi.number().integer().min(1).max(5).optional(),
});