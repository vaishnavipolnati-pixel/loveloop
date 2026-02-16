@echo off
REM LoveLoop Quick Start Script for Windows
REM This script will help you get everything running

echo.
echo ================================
echo   LoveLoop Backend Quick Start
echo ================================
echo.

REM Check if backend directory exists
if not exist "backend" (
    echo ❌ ERROR: backend folder not found
    echo Please make sure you're in the loveloop root directory
    pause
    exit /b 1
)

echo ✅ Backend folder found
echo.

REM Navigate to backend folder
cd backend

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies... (first time only)
    echo.
    call npm install
    if errorlevel 1 (
        echo ❌ npm install failed. Make sure Node.js is installed
        echo Download from: https://nodejs.org/
        pause
        exit /b 1
    )
) else (
    echo ✅ Dependencies already installed
)

echo.
echo ================================
echo   IMPORTANT REQUIREMENTS
echo ================================
echo.
echo 1. MongoDB must be running:
echo    - Windows: MongoDB Community Edition as service
echo    - Mac: brew services start mongodb-community
echo    - Linux: sudo systemctl start mongodb
echo    - Cloud: Use MongoDB Atlas (free tier available)
echo.
echo 2. Update .env file with:
echo    - MONGODB_URI (local or Atlas)
echo    - JWT_SECRET (any random string)
echo.

REM Show status check
echo.
echo Checking configuration...
if exist ".env" (
    echo ✅ .env file found
) else (
    echo ⚠️  .env file not found - will use defaults
    echo    Create .env file with: MONGODB_URI and JWT_SECRET
)

echo.
echo ✅ Ready to start!
echo.
echo Starting backend server...
echo.
echo 🚀 Server will run on: http://localhost:5000
echo 📡 MySQL Database: loveloop
echo.
echo The frontend should connect to: http://localhost:5000/api
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the server
npm run dev

pause
