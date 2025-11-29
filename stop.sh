#!/bin/bash

# Script to stop all Shoe Store services

echo "🛑 Stopping Shoe Store services..."

# Read PIDs from files
if [ -f "logs/backend.pid" ]; then
    BACKEND_PID=$(cat logs/backend.pid)
    kill $BACKEND_PID 2>/dev/null && echo "✅ Backend stopped" || echo "⚠️  Backend process not found"
    rm logs/backend.pid
fi

if [ -f "logs/frontend.pid" ]; then
    FRONTEND_PID=$(cat logs/frontend.pid)
    kill $FRONTEND_PID 2>/dev/null && echo "✅ Frontend stopped" || echo "⚠️  Frontend process not found"
    rm logs/frontend.pid
fi

if [ -f "logs/admin.pid" ]; then
    ADMIN_PID=$(cat logs/admin.pid)
    kill $ADMIN_PID 2>/dev/null && echo "✅ Admin stopped" || echo "⚠️  Admin process not found"
    rm logs/admin.pid
fi

# Also kill any processes on the ports
lsof -ti:5001 | xargs kill -9 2>/dev/null
lsof -ti:4173 | xargs kill -9 2>/dev/null
lsof -ti:4174 | xargs kill -9 2>/dev/null

echo "✅ All services stopped!"

