#!/bin/bash

# Gym Schedule - Quick Setup Script
echo "🏋️ Setting up Gym Schedule Workout Tracker..."

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check dependencies
echo "🔍 Checking dependencies..."

if ! command_exists docker; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command_exists docker-compose; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Dependencies check passed!"

# Create environment file from example
if [ ! -f .env ]; then
    echo "📝 Creating environment file..."
    cat > .env << EOL
# Production Environment Variables
POSTGRES_PASSWORD=secure_gym_password_change_me
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars-please
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
LOG_LEVEL=warn
EOL
    echo "⚠️  Please update the .env file with secure values before production use!"
fi

# Start the application
echo "🚀 Starting Gym Schedule application..."

# Run migrations first
echo "📊 Running database migrations..."
docker-compose --profile migration up migrate

# Start all services
echo "🎯 Starting all services..."
docker-compose up -d

echo ""
echo "🎉 Gym Schedule is starting up!"
echo ""
echo "📍 Application URLs:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:5000"
echo "   Health Check: http://localhost:5000/health"
echo ""
echo "🔑 Demo credentials:"
echo "   Email: john.doe@example.com"
echo "   Password: password123"
echo ""
echo "📱 To stop the application:"
echo "   docker-compose down"
echo ""
echo "🔄 To view logs:"
echo "   docker-compose logs -f"
echo ""
echo "⚠️  Note: Please change default passwords in .env file for production use!"
echo ""
echo "✨ Happy tracking your workouts! 💪"