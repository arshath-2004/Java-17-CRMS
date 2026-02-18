@echo off
echo ========================================
echo Starting Backend with Supabase
echo ========================================
echo.

set "JAVA_HOME=C:\Users\Lenovo\AppData\Local\Programs\Eclipse Adoptium\jdk-17.0.18.8-hotspot"
set "PATH=%PATH%;%USERPROFILE%\Maven\bin"

echo Checking Maven...
call mvn -version
if errorlevel 1 (
    echo ERROR: Maven not found!
    pause
    exit /b 1
)

echo.
echo Starting backend on port 8080...
echo Press Ctrl+C to stop
echo.

cd backend
call mvn spring-boot:run
