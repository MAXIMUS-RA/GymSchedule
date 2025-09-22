#!/bin/bash

# Gym Schedule - Development Setup Script
echo "🏋️‍♂️ Setting up Gym Schedule for Development..."

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Create backend .env file
if [ ! -f backend/.env ]; then
    echo "📝 Creating backend .env file..."
    cp backend/.env.example backend/.env
    echo "⚠️  Please update backend/.env file with your database credentials!"
fi

# Create frontend .env file
if [ ! -f frontend/.env ]; then
    echo "📝 Creating frontend .env file..."
    cat > frontend/.env << EOL
VITE_API_URL=http://localhost:5000/api
EOL
fi

echo ""
echo "🎉 Development setup complete!"
echo ""
echo "📍 To start development:"
echo "   1. Start PostgreSQL database (Docker or local)"
echo "   2. Run backend: cd backend && npm run dev"
echo "   3. Run frontend: cd frontend && npm run dev"
echo ""
echo "🐳 Or use Docker for everything:"
echo "   docker-compose up"
echo ""
echo "🔧 Development commands:"
echo "   Backend tests: cd backend && npm test"
echo "   Frontend tests: cd frontend && npm test"
echo "   Linting: npm run lint"
echo "   Database migration: cd backend && npm run migrate"
echo "   Database seeding: cd backend && npm run seed"
echo ""
echo "✨ Happy coding! 🚀"