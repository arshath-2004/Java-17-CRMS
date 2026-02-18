@echo off
echo ========================================
echo Starting Spring Boot Backend
echo ========================================
echo.

cd backend

echo Checking Java...
java -version
if errorlevel 1 (
    echo ERROR: Java not found!
    pause
    exit /b 1
)

echo.
echo Starting Spring Boot application...
echo.

REM Clear JAVA_HOME to avoid issues
set JAVA_HOME=

REM Run Maven wrapper
call mvnw.cmd spring-boot:run

pause
