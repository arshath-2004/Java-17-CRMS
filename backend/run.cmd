@echo off
echo Starting Campus Resource Management Backend...
echo.

REM Set JAVA_HOME if not set
if "%JAVA_HOME%"=="" (
    set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot
)

echo Using JAVA_HOME: %JAVA_HOME%
echo.

REM Run Maven wrapper
call mvnw.cmd spring-boot:run
