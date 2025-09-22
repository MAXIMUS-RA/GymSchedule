import { Router } from 'express';
import { 
  getWorkoutSummary, 
  getWeeklyStats, 
  getExerciseProgress, 
  getMuscleGroupFrequency, 
  getPersonalRecords 
} from '../controllers/statsController';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Stats routes
router.get('/summary', getWorkoutSummary);
router.get('/weekly', getWeeklyStats);
router.get('/exercise/:exerciseId/progress', getExerciseProgress);
router.get('/muscle-groups', getMuscleGroupFrequency);
router.get('/personal-records', getPersonalRecords);

export default router;