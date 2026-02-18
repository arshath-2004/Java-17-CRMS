@echo off
echo ========================================
echo Starting Backend Server...
echo ========================================
echo.

REM Set JAVA_HOME (remove any extra spaces)
set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot"

echo Using Java: %JAVA_HOME%
echo.

cd backend

echo Downloading dependencies and starting server...
echo This may take a few minutes on first run...
echo.

call mvnw.cmd spring-boot:run

pause
