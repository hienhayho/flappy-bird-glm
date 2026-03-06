#!/bin/bash

echo "🐦 Flappy Bird Game - Quick Start"
echo "==================================="
echo ""
echo "📌 This script is for MANUAL setup (local development)"
echo "   For Docker setup, use: docker-compose up"
echo ""

# Check if Docker is available first
if command -v docker-compose &> /dev/null; then
    echo "🐳 Docker Compose found!"
    echo ""
    echo "   Option 1: Use Docker (Recommended)"
    echo "   Option 2: Manual setup (requires local MySQL)"
    echo ""
    read -p "   Use Docker? (y/n): " use_docker
    if [ "$use_docker" = "y" ] || [ "$use_docker" = "Y" ]; then
        echo ""
        echo "🚀 Starting with Docker Compose..."
        echo ""
        docker-compose up
    fi
    exit 0
fi

# Manual setup
echo "⚠️  Docker not found. Proceeding with manual setup..."
echo ""

# Check if MySQL is running
echo "📋 Checking MySQL connection..."
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed or not in PATH"
    echo "Please install MySQL first"
    exit 1
fi

# Manual setup
echo ""
echo "📝 Setting up backend..."
cd backend

# Create virtual environment if not exists
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit backend/.env with your MySQL credentials"
    echo "   Then run this script again"
    exit 1
fi

# Initialize database
echo "Initializing database..."
python init_db.py

# Start backend in background
echo "Starting FastAPI backend..."
python main.py &
BACKEND_PID=$!
cd ..

echo ""
echo "📝 Setting up frontend..."
cd frontend

# Install dependencies
if [ ! -d "node_modules" ]; then
    echo "Installing Node.js dependencies..."
    npm install
fi

# Create .env.local if not exists
if [ ! -f ".env.local" ]; then
    echo "Creating .env.local..."
    echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
fi

# Start frontend
echo "Starting Next.js frontend..."
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ All services started!"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for interrupt signal
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM

# Keep script running
wait