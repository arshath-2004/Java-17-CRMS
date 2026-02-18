@echo off
title Campus Resource Management - Backend Server
color 0A

echo ========================================
echo   CAMPUS RESOURCE MANAGEMENT SYSTEM
echo   Backend Server Startup
echo ========================================
echo.

REM Set JAVA_HOME
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot

echo [1/4] Setting JAVA_HOME...
echo       %JAVA_HOME%
echo.

echo [2/4] Navigating to backend directory...
cd /d "%~dp0backend"
echo       %CD%
echo.

echo [3/4] Starting Maven Build...
echo       This may take 2-3 minutes on first run
echo       Please wait...
echo.

echo [4/4] Starting Spring Boot Application...
echo.
echo ========================================
echo   WAIT FOR THIS MESSAGE:
echo   "Started CampusResourceManagementApplication"
echo ========================================
echo.

call mvnw.cmd spring-boot:run

echo.
echo ========================================
echo   Backend Server Stopped
echo ========================================
pause
