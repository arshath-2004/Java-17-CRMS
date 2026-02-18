@echo off
echo ========================================
echo Starting MOCK Backend (Instant!)
echo ========================================
echo.
echo This is a quick Node.js mock server
echo Use this while the real backend builds
echo.

cd mock-backend

echo Installing dependencies...
call npm install

echo.
echo Starting server on port 8080...
echo.

call npm start

pause
