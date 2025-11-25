#!/bin/bash

# Deskify Quick Start Script
# This script starts both the server and client

echo "🎓 Starting Deskify..."
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed!${NC}"
    exit 1
fi

echo -e "${GREEN}✓ npm found: $(npm --version)${NC}"
echo ""

# Install server dependencies if needed
if [ ! -d "server/node_modules" ]; then
    echo -e "${YELLOW}📦 Installing server dependencies...${NC}"
    cd server
    npm install
    cd ..
    echo -e "${GREEN}✓ Server dependencies installed!${NC}"
    echo ""
fi

# Install client dependencies if needed
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing client dependencies...${NC}"
    npm install
    echo -e "${GREEN}✓ Client dependencies installed!${NC}"
    echo ""
fi

# Create data directory if it doesn't exist
if [ ! -d "server/data" ]; then
    echo -e "${YELLOW}📁 Creating data directory...${NC}"
    mkdir -p server/data
    echo -e "${GREEN}✓ Data directory created!${NC}"
    echo ""
fi

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}     Starting Deskify Services${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo -e "${YELLOW}📡 Starting server on port 3001...${NC}"
echo -e "${YELLOW}🌐 Starting client on port 3000...${NC}"
echo ""
echo -e "${GREEN}Press Ctrl+C to stop both services${NC}"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}🛑 Stopping services...${NC}"
    kill $SERVER_PID $CLIENT_PID 2>/dev/null
    echo -e "${GREEN}✓ Services stopped${NC}"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Start server in background
cd server
npm start &
SERVER_PID=$!
cd ..

# Wait a moment for server to start
sleep 3

# Start client in background
npm start &
CLIENT_PID=$!

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}   Deskify is now running!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${BLUE}📡 Server:${NC} http://localhost:3001"
echo -e "${BLUE}🌐 Client:${NC} http://localhost:3000"
echo ""
echo -e "${YELLOW}ℹ️  If the browser doesn't open automatically,${NC}"
echo -e "${YELLOW}   navigate to http://localhost:3000${NC}"
echo ""
echo -e "${RED}Press Ctrl+C to stop both services${NC}"
echo ""

# Wait for both processes
wait