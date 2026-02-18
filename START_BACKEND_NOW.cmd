@echo off
echo ========================================
echo Starting Campus Resource Management Backend
echo Connected to Supabase PostgreSQL
echo ========================================
echo.

REM Set environment variables for this session
set "JAVA_HOME=C:\Users\Lenovo\AppData\Local\Programs\Eclipse Adoptium\jdk-17.0.18.8-hotspot"
set "PATH=%PATH%;%USERPROFILE%\Maven\bin"

echo Verifying Maven installation...
call mvn -version
if errorlevel 1 (
    echo ERROR: Maven not found!
    pause
    exit /b 1
)

echo.
echo Starting backend... (First run takes 2-3 minutes)
echo.

cd backend
call mvn spring-boot:run

pause
