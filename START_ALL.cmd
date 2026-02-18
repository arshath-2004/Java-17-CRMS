@echo off
echo ========================================
echo Starting Campus Resource Management System
echo ========================================
echo.
echo This will open 2 terminal windows:
echo 1. Backend (Spring Boot on port 8080)
echo 2. Frontend (React on port 5173)
echo.
echo Press any key to continue...
pause >nul

echo.
echo Opening Backend terminal...
start "Backend - Spring Boot" cmd /k "START_BACKEND.cmd"

timeout /t 3 /nobreak >nul

echo Opening Frontend terminal...
start "Frontend - React" cmd /k "START_FRONTEND.cmd"

echo.
echo ========================================
echo Both terminals opened!
echo ========================================
echo.
echo Backend: http://localhost:8080
echo Frontend: http://localhost:5173
echo.
echo Wait 30 seconds for backend to start, then open:
echo http://localhost:5173
echo.
echo Login: admin@campus.com / admin123
echo.
pause
