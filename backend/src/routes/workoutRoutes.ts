import { Router } from 'express';
import { 
  createWorkout, 
  getWorkouts, 
  getWorkoutById, 
  updateWorkout, 
  deleteWorkout, 
  getExercises 
} from '../controllers/workoutController';
import { authenticate } from '../middleware/auth';
import { validateRequest, createWorkoutSchema, updateWorkoutSchema } from '../middleware/validation';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Exercise routes (for workout creation)
router.get('/exercises', getExercises);

// Workout routes
router.get('/', getWorkouts);
router.get('/:id', getWorkoutById);
router.post('/', validateRequest(createWorkoutSchema), createWorkout);
router.put('/:id', validateRequest(updateWorkoutSchema), updateWorkout);
router.delete('/:id', deleteWorkout);

export default router;