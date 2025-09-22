# Gym Schedule - Workout Tracker Makefile

.PHONY: help install start stop build test clean logs migrate seed reset dev-backend dev-frontend

# Default target
help:
	@echo "🏋️ Gym Schedule - Workout Tracker"
	@echo ""
	@echo "Available commands:"
	@echo "  make install     - Install all dependencies"
	@echo "  make start       - Start the application (Docker)"
	@echo "  make stop        - Stop the application"
	@echo "  make build       - Build all containers"
	@echo "  make test        - Run all tests"
	@echo "  make logs        - View application logs"
	@echo "  make migrate     - Run database migrations"
	@echo "  make seed        - Seed database with demo data"
	@echo "  make reset       - Reset database and containers"
	@echo "  make dev-backend - Start backend in development mode"
	@echo "  make dev-frontend- Start frontend in development mode"
	@echo "  make clean       - Clean up containers and volumes"

# Install dependencies for local development
install:
	@echo "📦 Installing dependencies..."
	cd backend && npm install
	cd frontend && npm install
	@echo "✅ Dependencies installed!"

# Start the application with Docker
start:
	@echo "🚀 Starting Gym Schedule..."
	docker-compose up -d
	@echo "✅ Application started!"
	@echo "🌐 Frontend: http://localhost:3000"
	@echo "🔧 Backend: http://localhost:5000"

# Stop the application
stop:
	@echo "🛑 Stopping Gym Schedule..."
	docker-compose down
	@echo "✅ Application stopped!"

# Build all Docker containers
build:
	@echo "🔨 Building containers..."
	docker-compose build
	@echo "✅ Build complete!"

# Run all tests
test:
	@echo "🧪 Running tests..."
	cd backend && npm test
	cd frontend && npm test
	@echo "✅ Tests complete!"

# View logs
logs:
	docker-compose logs -f

# Run database migrations
migrate:
	@echo "📊 Running database migrations..."
	docker-compose --profile migration up migrate
	@echo "✅ Migrations complete!"

# Seed database with demo data
seed:
	@echo "🌱 Seeding database..."
	docker-compose exec backend npm run seed
	@echo "✅ Database seeded!"

# Reset everything (dangerous!)
reset:
	@echo "⚠️  Resetting database and containers..."
	docker-compose down -v
	docker-compose --profile migration up migrate
	docker-compose up -d
	@echo "✅ Reset complete!"

# Development mode - backend only
dev-backend:
	@echo "🔧 Starting backend in development mode..."
	cd backend && npm run dev

# Development mode - frontend only
dev-frontend:
	@echo "🎨 Starting frontend in development mode..."
	cd frontend && npm run dev

# Clean up everything
clean:
	@echo "🧹 Cleaning up..."
	docker-compose down -v
	docker system prune -f
	@echo "✅ Cleanup complete!"

# Production deployment
prod:
	@echo "🚀 Starting production deployment..."
	docker-compose -f docker-compose.prod.yml up -d
	@echo "✅ Production deployment started!"

# Stop production
prod-stop:
	@echo "🛑 Stopping production deployment..."
	docker-compose -f docker-compose.prod.yml down
	@echo "✅ Production stopped!"