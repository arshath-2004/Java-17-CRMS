@echo off
echo ========================================
echo Starting Frontend
echo ========================================
echo.

cd frontend

echo Checking npm...
call npm --version
if errorlevel 1 (
    echo ERROR: npm not found!
    pause
    exit /b 1
)

echo.
echo Starting frontend on port 5173...
echo Press Ctrl+C to stop
echo.

call npm run dev
