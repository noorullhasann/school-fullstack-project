#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🌈 Rainbow Bridge School Management System${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Check if backend is already running
if lsof -i :8080 > /dev/null; then
    echo -e "${GREEN}✅ Backend already running on port 8080${NC}"
else
    echo -e "${BLUE}Starting Backend (Spring Boot)...${NC}"
    cd backend
    mvn spring-boot:run &
    BACKEND_PID=$!
    echo -e "${GREEN}✅ Backend started (PID: $BACKEND_PID)${NC}"
    cd ..
    sleep 5
fi

# Check if frontend is already running
if lsof -i :3000 > /dev/null; then
    echo -e "${GREEN}✅ Frontend already running on port 3000${NC}"
else
    echo -e "${BLUE}Starting Frontend (React)...${NC}"
    cd frontend
    npm start &
    FRONTEND_PID=$!
    echo -e "${GREEN}✅ Frontend started (PID: $FRONTEND_PID)${NC}"
    cd ..
fi

echo -e "\n${GREEN}🚀 Application is running!${NC}"
echo -e "${BLUE}Frontend:${NC} http://localhost:3000"
echo -e "${BLUE}Backend:${NC} http://localhost:8080"
echo -e "\n${BLUE}Admin Credentials:${NC}"
echo -e "Email: admin@rainbowbridge.edu"
echo -e "Password: founder@2010"
echo -e "\n${BLUE}Press Ctrl+C to stop${NC}"

# Wait for both processes
wait