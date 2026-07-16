@echo off
SETLOCAL

echo ==========================================================
echo    Starting Farm2Bag AI Recommendation System
echo ==========================================================

:: Check for Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
  echo Node.js is not installed. Please install Node.js to continue.
  exit /b 1
)

:: Check for backend dependencies
if not exist ".\backend\node_modules\" (
  echo Installing backend dependencies...
  pushd .\backend
  call npm install
  popd
)

:: Check for client dependencies
if not exist ".\client\node_modules\" (
  echo Installing client dependencies...
  pushd .\client
  call npm install
  popd
)

echo Starting both servers...
echo.

:: Start the backend server in a new window
start "Farm2Bag Backend Server" cmd /k "cd backend && npm run dev"

:: Wait a moment for backend to start
timeout /t 5 /nobreak >nul

:: Start the client server in a new window
start "Farm2Bag Client" cmd /k "cd client && npm start"

echo.
echo Both servers are now running!
echo - Client: http://localhost:3000
echo - Backend API: http://localhost:5000
echo.
echo Close the server windows or press Ctrl+C in each window to stop the servers.

ENDLOCAL
