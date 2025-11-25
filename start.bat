@echo off
REM Deskify Quick Start Script for Windows
REM This script starts both the server and client

echo.
echo ===============================================
echo   Starting Deskify School Helpdesk System
echo ===============================================
echo.

REM Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo [OK] Node.js found
node --version
echo.

REM Check and install server dependencies
if not exist "server\node_modules" (
    echo Installing server dependencies...
    cd server
    call npm install
    cd ..
    echo [OK] Server dependencies installed
    echo.
)

REM Check and install client dependencies
if not exist "node_modules" (
    echo Installing client dependencies...
    call npm install
    echo [OK] Client dependencies installed
    echo.
)

REM Create data directory if it doesn't exist
if not exist "server\data" (
    echo Creating data directory...
    mkdir "server\data"
    echo [OK] Data directory created
    echo.
)

echo ===============================================
echo   Starting Backend Server...
echo ===============================================
echo.

REM Start server in new window
start "Deskify Server" cmd /k "cd server && npm start"

REM Wait for server to start
timeout /t 5 /nobreak >nul

echo [OK] Server started on http://localhost:3001
echo.

echo ===============================================
echo   Starting Frontend Client...
echo ===============================================
echo.

REM Start client in new window
start "Deskify Client" cmd /k "npm start"

echo.
echo ===============================================
echo   Deskify is now running!
echo ===============================================
echo.
echo Client: http://localhost:3000
echo Server: http://localhost:3001
echo Health: http://localhost:3001/api/health
echo.
echo Close this window to continue...
echo Close the other windows to stop Deskify
echo.
pause