@echo off
echo ========================================
echo Starting Campus Resource Management Backend
echo Connected to Supabase PostgreSQL
echo ========================================
echo.

REM Fix JAVA_HOME if it has spaces
set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot"

echo Checking Java installation...
java -version
if errorlevel 1 (
    echo ERROR: Java not found!
    echo Please install Java 17 or higher
    pause
    exit /b 1
)

echo.
echo Starting backend... (This takes 2-3 minutes on first run)
echo.

cd backend
call mvnw.cmd spring-boot:run

pause
