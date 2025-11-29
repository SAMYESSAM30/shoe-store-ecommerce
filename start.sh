#!/bin/bash

# Script to start the entire Shoe Store project

echo "🚀 Starting Shoe Store E-Commerce Project..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first."
    echo "   On macOS: brew services start mongodb-community"
    echo "   On Linux: sudo systemctl start mongod"
    exit 1
fi

# Check if .env file exists
if [ ! -f "backend/.env" ]; then
    echo "⚠️  Creating .env file..."
    cat > backend/.env << EOF
PORT=5001
MONGODB_URI=mongodb://localhost:27017/shoe-store
JWT_SECRET=shoe_store_secret_key_2024_change_in_production
JWT_EXPIRE=7d
STRIPE_SECRET_KEY=sk_test_your_stripe_key_here
UPLOAD_PATH=./uploads
EOF
fi

# Start Backend
echo "📦 Starting Backend Server..."
cd backend
npm start > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 3

# Start Frontend Preview
echo "🛍️  Starting Frontend (Preview)..."
cd frontend
npm run preview > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

# Start Admin Preview
echo "⚙️  Starting Admin Dashboard (Preview)..."
cd admin
npm run preview > ../logs/admin.log 2>&1 &
ADMIN_PID=$!
cd ..

# Create logs directory if it doesn't exist
mkdir -p logs

# Save PIDs
echo $BACKEND_PID > logs/backend.pid
echo $FRONTEND_PID > logs/frontend.pid
echo $ADMIN_PID > logs/admin.pid

echo ""
echo "✅ All services started!"
echo ""
echo "📍 Services:"
echo "   Backend API:    http://localhost:5001"
echo "   Frontend Store: http://localhost:4173"
echo "   Admin Dashboard: http://localhost:4174"
echo ""
echo "📝 Logs are in the 'logs' directory"
echo ""
echo "🛑 To stop all services, run: ./stop.sh"

