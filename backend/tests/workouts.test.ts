import request from 'supertest';
import app from '../src/index';

describe('Workout Endpoints', () => {
  let authToken: string;
  let workoutId: string;

  beforeAll(async () => {
    // Login to get auth token
    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'john.doe@example.com',
        password: 'password123',
      });
    
    authToken = loginResponse.body.token;
  });

  describe('POST /api/workouts', () => {
    it('should create a new workout', async () => {
      const workoutData = {
        name: 'Test Workout',
        date: '2025-09-22',
        type: 'strength',
        duration_minutes: 60,
        calories: 300,
        notes: 'Great workout!',
        tags: ['chest', 'arms'],
        rating: 5,
      };

      const response = await request(app)
        .post('/api/workouts')
        .set('Authorization', `Bearer ${authToken}`)
        .send(workoutData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(workoutData.name);
      workoutId = response.body.data.id;
    });

    it('should require authentication', async () => {
      const workoutData = {
        name: 'Test Workout',
        date: '2025-09-22',
        type: 'strength',
        duration_minutes: 60,
      };

      await request(app)
        .post('/api/workouts')
        .send(workoutData)
        .expect(401);
    });
  });

  describe('GET /api/workouts', () => {
    it('should get paginated workouts', async () => {
      const response = await request(app)
        .get('/api/workouts?page=1&limit=10')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.pagination).toBeDefined();
    });

    it('should filter by date range', async () => {
      const response = await request(app)
        .get('/api/workouts?start=2025-09-01&end=2025-09-30')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });

  describe('GET /api/workouts/:id', () => {
    it('should get workout by id', async () => {
      const response = await request(app)
        .get(`/api/workouts/${workoutId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(workoutId);
    });
  });

  describe('PUT /api/workouts/:id', () => {
    it('should update workout', async () => {
      const updates = {
        name: 'Updated Workout Name',
        rating: 4,
      };

      const response = await request(app)
        .put(`/api/workouts/${workoutId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updates)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(updates.name);
    });
  });

  describe('DELETE /api/workouts/:id', () => {
    it('should delete workout', async () => {
      await request(app)
        .delete(`/api/workouts/${workoutId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(204);
    });
  });
});