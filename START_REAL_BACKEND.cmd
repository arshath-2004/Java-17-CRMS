@echo off
echo ========================================
echo Starting Real Spring Boot Backend
echo ========================================
echo.

cd backend

echo Checking Java...
java -version
if errorlevel 1 (
    echo ERROR: Java not found!
    echo Please install Java 17 or higher
    pause
    exit /b 1
)

echo.
echo Starting Spring Boot application...
echo This will take 2-3 minutes on first run...
echo.

REM Use Java directly to run Maven wrapper
java -cp .mvn\wrapper\maven-wrapper.jar org.apache.maven.wrapper.MavenWrapperMain spring-boot:run

pause
