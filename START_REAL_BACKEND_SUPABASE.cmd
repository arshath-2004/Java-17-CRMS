@echo off
echo ========================================
echo Starting Campus Resource Management Backend
echo Connected to Supabase PostgreSQL
echo ========================================
echo.
echo This will take 2-3 minutes on first run...
echo.

cd backend
call mvnw.cmd clean spring-boot:run

pause
