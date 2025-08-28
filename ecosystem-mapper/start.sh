#!/bin/bash

echo "Starting Ecosystem Mapper..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null
then
    echo "MongoDB is not running. Please start MongoDB first."
    echo "You can start it with: sudo systemctl start mongod"
    exit 1
fi

# Start backend server
echo "Starting backend server..."
cd server
npm run dev &
BACKEND_PID=$!

# Wait for backend to start
sleep 5

# Start frontend
echo "Starting frontend..."
cd ../client
npm start &
FRONTEND_PID=$!

echo "Ecosystem Mapper is running!"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait