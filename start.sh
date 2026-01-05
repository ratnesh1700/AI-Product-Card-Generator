#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}Starting AI Product Card Generator...${NC}"
echo ""

# Start backend in background
echo -e "${GREEN}[Backend]${NC} Starting server..."
(cd server && npm start) &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 2

# Start frontend in background
echo -e "${GREEN}[Frontend]${NC} Starting Vite dev server..."
(cd client && npm run dev) &
FRONTEND_PID=$!

echo ""
echo -e "${GREEN}✓ Both servers started!${NC}"
echo ""
echo "Backend:  http://localhost:$(grep PORT server/.env | cut -d'=' -f2)"
echo "Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
