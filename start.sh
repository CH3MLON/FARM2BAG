#!/bin/bash

# Farm2Bag Application Starter Script
# This script runs both the backend and client servers simultaneously

echo "=========================================================="
echo "   Starting Farm2Bag AI Recommendation System"
echo "=========================================================="

# Check for Node.js and npm
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js to continue."
    exit 1
fi

# Check for node_modules in backend and client
if [ ! -d "./backend/node_modules" ]; then
    echo "Installing backend dependencies..."
    cd ./backend
    npm install
    cd ..
fi

if [ ! -d "./client/node_modules" ]; then
    echo "Installing client dependencies..."
    cd ./client
    npm install
    cd ..
fi

# Function to handle script termination
cleanup() {
    echo "Stopping all processes..."
    kill $(jobs -p) 2>/dev/null
    exit 0
}

# Set up trap for script termination
trap cleanup SIGINT SIGTERM

# Start backend server
echo "Starting backend server on http://localhost:5000"
cd ./backend
npm run dev &
cd ..

# Start client server
echo "Starting client server on http://localhost:3000"
cd ./client
npm start &
cd ..

echo "Both servers are now running!"
echo "- Client: http://localhost:3000"
echo "- Backend API: http://localhost:5000"
echo "Press Ctrl+C to stop both servers."

# Wait for all background processes to finish
wait
