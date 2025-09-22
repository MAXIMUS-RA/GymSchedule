# 🏋️ Gym Schedule - Workout Tracker

A comprehensive full-stack workout tracking application built with Node.js, Express, React, and PostgreSQL. Track your workouts, monitor progress, and achieve your fitness goals with detailed exercise logging including sets, reps, and weights.

## ✨ Features

### 🔐 Authentication & User Management

-   JWT-based authentication with bcrypt password hashing
-   User registration and login
-   Profile management with fitness level, goals, and body metrics
-   Secure password reset functionality

### 💪 Workout Tracking

-   Create detailed workouts with multiple exercises
-   Track sets, reps, weights, duration, and RPE (Rate of Perceived Exertion)
-   Support for various exercise types: strength, cardio, flexibility, sports
-   Exercise library with 12+ pre-loaded exercises
-   Custom notes and tags for workouts and individual sets

### 📊 Analytics & Progress Tracking

-   Comprehensive workout statistics and summaries
-   Weekly progress charts and trends
-   Personal records tracking for all exercises
-   Muscle group frequency analysis
-   Exercise progression history

### 🎨 Modern UI/UX

-   Responsive design with Tailwind CSS
-   Clean, intuitive interface
-   Real-time data updates
-   Mobile-friendly design

### 🏗️ Technical Features

-   RESTful API with comprehensive validation
-   Pagination and filtering for large datasets
-   CORS, rate limiting, and security headers
-   Comprehensive error handling and logging
-   Docker containerization for easy deployment
-   Full test coverage with Jest and Supertest

## 🚀 Quick Start

### Prerequisites

-   Docker and Docker Compose
-   Git

### Option 1: Docker (Recommended)

1. **Clone the repository**

    ```bash
    git clone <repository-url>
    cd GymSchedule
    ```

2. **Quick start with Docker**

    ```bash
    chmod +x start.sh
    ./start.sh
    ```

3. **Access the application**

    - Frontend: http://localhost:3000
    - Backend API: http://localhost:8000
    - Health Check: http://localhost:8000/health

4. **Demo Login**
    - Email: `john.doe@example.com`
    - Password: `password123`

### Option 2: Development Setup

1. **Prerequisites**

    - Node.js 18+
    - PostgreSQL 15+
    - npm or yarn

2. **Setup development environment**

    ```bash
    chmod +x setup-dev.sh
    ./setup-dev.sh
    ```

3. **Configure environment variables**

    ```bash
    # Backend
    cp backend/.env.example backend/.env
    # Edit backend/.env with your database credentials

    # Frontend
    echo "VITE_API_URL=http://localhost:8000/api" > frontend/.env
    ```

4. **Start services**

    ```bash
    # Terminal 1 - Database (if not using Docker)
    docker run -d --name postgres -p 5432:5432 -e POSTGRES_DB=gym_schedule_db -e POSTGRES_USER=gym_user -e POSTGRES_PASSWORD=password postgres:15-alpine

    # Terminal 2 - Backend
    cd backend
    npm run migrate  # Run database migrations
    npm run seed     # Seed with demo data
    npm run dev      # Start backend server

    # Terminal 3 - Frontend
    cd frontend
    npm run dev      # Start frontend development server
    ```

## 📚 API Documentation

### Authentication Endpoints

#### Register User

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "fitness_level": "intermediate",
  "height_cm": 175,
  "weight_kg": 75.5,
  "goals": "Build muscle and improve endurance"
}
```

#### Login

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile

```bash
GET /api/auth/profile
Authorization: Bearer <jwt_token>
```

### Workout Endpoints

#### Get Workouts (with filtering and pagination)

```bash
GET /api/workouts?start=2025-09-01&end=2025-09-30&type=strength&page=1&limit=10
Authorization: Bearer <jwt_token>
```

#### Get Workout by ID

```bash
GET /api/workouts/{workout_id}
Authorization: Bearer <jwt_token>
```

#### Create Workout

```bash
POST /api/workouts
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "Upper Body Strength",
  "date": "2025-09-22",
  "type": "strength",
  "duration_minutes": 60,
  "calories": 350,
  "notes": "Great workout today!",
  "tags": ["chest", "back", "arms"],
  "rating": 5,
  "exercises": [
    {
      "exercise_id": "uuid-of-bench-press",
      "order_in_workout": 1,
      "notes": "Focus on controlled movement",
      "sets": [
        {
          "set_number": 1,
          "reps": 12,
          "weight_kg": 60.0,
          "rest_seconds": 90,
          "rpe": 6,
          "is_completed": true
        },
        {
          "set_number": 2,
          "reps": 10,
          "weight_kg": 65.0,
          "rest_seconds": 90,
          "rpe": 7,
          "is_completed": true
        }
      ]
    }
  ]
}
```

#### Update Workout

```bash
PUT /api/workouts/{workout_id}
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "Updated Workout Name",
  "rating": 4
}
```

#### Delete Workout

```bash
DELETE /api/workouts/{workout_id}
Authorization: Bearer <jwt_token>
```

### Statistics Endpoints

#### Get Workout Summary

```bash
GET /api/stats/summary?start=2025-09-01&end=2025-09-30
Authorization: Bearer <jwt_token>
```

#### Get Weekly Statistics

```bash
GET /api/stats/weekly?weeks=12
Authorization: Bearer <jwt_token>
```

#### Get Exercise Progress

```bash
GET /api/stats/exercise/{exercise_id}/progress?limit=10
Authorization: Bearer <jwt_token>
```

#### Get Muscle Group Frequency

```bash
GET /api/stats/muscle-groups?days=30
Authorization: Bearer <jwt_token>
```

#### Get Personal Records

```bash
GET /api/stats/personal-records
Authorization: Bearer <jwt_token>
```

### Exercise Library

#### Get All Exercises

```bash
GET /api/workouts/exercises
Authorization: Bearer <jwt_token>
```

#### Get Exercises by Category

```bash
GET /api/workouts/exercises?category=chest
Authorization: Bearer <jwt_token>
```

## 🏗️ Project Structure

```
GymSchedule/
├── backend/                    # Node.js Express API
│   ├── src/
│   │   ├── controllers/        # Request handlers
│   │   ├── services/          # Business logic
│   │   ├── models/            # Data models
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Custom middleware
│   │   ├── config/            # Configuration files
│   │   └── scripts/           # Migration and seed scripts
│   ├── migrations/            # Database migrations
│   ├── seeds/                 # Database seed data
│   ├── tests/                 # Test files
│   └── Dockerfile
├── frontend/                   # React Vite application
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   ├── pages/             # Page components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── services/          # API service functions
│   │   ├── types/             # TypeScript type definitions
│   │   └── utils/             # Utility functions
│   └── Dockerfile
├── docker-compose.yml         # Development Docker setup
├── docker-compose.prod.yml    # Production Docker setup
└── README.md
```

## 🗄️ Database Schema

### Core Tables

-   **users**: User accounts and profiles
-   **workouts**: Workout sessions
-   **exercises**: Exercise library
-   **workout_exercises**: Exercises within workouts
-   **exercise_sets**: Individual sets with reps, weight, etc.
-   **user_stats**: Cached user statistics

### Key Relationships

-   Users have many workouts
-   Workouts have many workout_exercises
-   Workout_exercises have many exercise_sets
-   Exercises are referenced by workout_exercises

## 🧪 Testing

### Backend Tests

```bash
cd backend
npm test                # Run all tests
npm run test:watch      # Watch mode
```

### Frontend Tests

```bash
cd frontend
npm test                # Run all tests
npm run test:ui         # Visual test interface
```

## 🔧 Development

### Available Scripts

#### Backend

-   `npm run dev` - Start development server with hot reload
-   `npm run build` - Build for production
-   `npm start` - Start production server
-   `npm run migrate` - Run database migrations
-   `npm run seed` - Seed database with demo data
-   `npm test` - Run tests
-   `npm run lint` - Lint code
-   `npm run format` - Format code with Prettier

#### Frontend

-   `npm run dev` - Start development server
-   `npm run build` - Build for production
-   `npm run preview` - Preview production build
-   `npm test` - Run tests
-   `npm run lint` - Lint code

### Environment Variables

#### Backend (.env)

```env
PORT=8000
NODE_ENV=development
DATABASE_URL=postgresql://username:password@localhost:5432/gym_schedule_db
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=info
```

#### Frontend (.env)

```env
VITE_API_URL=http://localhost:8000/api
```

## 🚀 Deployment

### Production with Docker

```bash
# Create production environment file
cp .env.example .env
# Edit .env with production values

# Deploy with Docker Compose
docker-compose -f docker-compose.prod.yml up -d

# Run migrations
docker-compose -f docker-compose.prod.yml --profile migration up migrate
```

### Manual Deployment

1. Build backend: `cd backend && npm run build`
2. Build frontend: `cd frontend && npm run build`
3. Deploy built files to your hosting platform
4. Set up PostgreSQL database
5. Run migrations and seed data

## 🔒 Security Features

-   JWT token authentication
-   Password hashing with bcrypt
-   Input validation with Joi
-   SQL injection prevention with parameterized queries
-   CORS configuration
-   Rate limiting
-   Security headers with Helmet
-   Environment variable protection

## 🐛 Troubleshooting

### Common Issues

#### Database Connection Error

```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# Check database logs
docker logs gym_schedule_db
```

#### Port Already in Use

```bash
# Find process using port 3000 or 8000
lsof -i :3000
lsof -i :8000

# Kill the process
kill -9 <PID>
```

#### Docker Issues

```bash
# Clean up Docker containers and volumes
docker-compose down -v
docker system prune -a

# Rebuild containers
docker-compose build --no-cache
```

## 📖 Additional Resources

### Sample cURL Commands

#### Register a new user

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "fitness_level": "beginner"
  }'
```

#### Create a workout

```bash
curl -X POST http://localhost:8000/api/workouts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Morning Cardio",
    "date": "2025-09-22",
    "type": "cardio",
    "duration_minutes": 30,
    "calories": 250,
    "notes": "Great morning run!"
  }'
```

### Database Queries Examples

#### Get user workout summary

```sql
SELECT
  COUNT(*) as total_workouts,
  SUM(duration_minutes) as total_minutes,
  SUM(calories) as total_calories,
  AVG(rating) as avg_rating
FROM workouts
WHERE user_id = 'user-uuid'
  AND date >= '2025-09-01';
```

#### Get exercise progress

```sql
SELECT
  w.date,
  es.weight_kg,
  es.reps,
  es.rpe
FROM exercise_sets es
JOIN workout_exercises we ON es.workout_exercise_id = we.id
JOIN workouts w ON we.workout_id = w.id
WHERE w.user_id = 'user-uuid'
  AND we.exercise_id = 'exercise-uuid'
ORDER BY w.date DESC;
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

-   Built with modern web technologies
-   Inspired by fitness tracking needs
-   Community-driven feature requests

---

**Happy tracking your fitness journey! 💪🏋️‍♂️**

For support or questions, please open an issue on the repository.
