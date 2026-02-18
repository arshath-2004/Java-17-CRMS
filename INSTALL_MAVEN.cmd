@echo off
echo ========================================
echo Maven Installation Script
echo ========================================
echo.

REM Check if Maven is already installed
where mvn >nul 2>&1
if %errorlevel% equ 0 (
    echo Maven is already installed!
    mvn -version
    echo.
    echo Press any key to continue anyway or close this window to exit.
    pause
)

echo Step 1: Checking if you have Chocolatey (Windows Package Manager)...
where choco >nul 2>&1
if %errorlevel% equ 0 (
    echo Chocolatey found! Installing Maven via Chocolatey...
    echo.
    choco install maven -y
    echo.
    echo Maven installed! Please close and reopen this terminal.
    pause
    exit /b 0
)

echo.
echo Chocolatey not found. Installing Maven manually...
echo.

REM Create temp directory
set TEMP_DIR=%TEMP%\maven_install
if not exist "%TEMP_DIR%" mkdir "%TEMP_DIR%"

echo Step 2: Downloading Maven 3.9.6...
echo This may take a minute...
echo.

REM Download Maven using PowerShell
powershell -Command "& {[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri 'https://dlcdn.apache.org/maven/maven-3/3.9.6/binaries/apache-maven-3.9.6-bin.zip' -OutFile '%TEMP_DIR%\maven.zip'}"

if not exist "%TEMP_DIR%\maven.zip" (
    echo ERROR: Download failed!
    echo.
    echo Please download manually from: https://maven.apache.org/download.cgi
    pause
    exit /b 1
)

echo Step 3: Extracting Maven...
powershell -Command "Expand-Archive -Path '%TEMP_DIR%\maven.zip' -DestinationPath '%TEMP_DIR%' -Force"

echo Step 4: Installing to C:\Program Files\Apache\Maven...
if not exist "C:\Program Files\Apache" mkdir "C:\Program Files\Apache"
if exist "C:\Program Files\Apache\Maven" rmdir /s /q "C:\Program Files\Apache\Maven"
move "%TEMP_DIR%\apache-maven-3.9.6" "C:\Program Files\Apache\Maven"

echo Step 5: Setting up environment variables...
echo.
echo Adding Maven to PATH...

REM Add to User PATH
setx PATH "%PATH%;C:\Program Files\Apache\Maven\bin"

echo.
echo ========================================
echo Maven Installation Complete!
echo ========================================
echo.
echo IMPORTANT: You must close and reopen your terminal for changes to take effect!
echo.
echo After reopening terminal, verify with: mvn -version
echo.
echo Cleaning up temporary files...
rmdir /s /q "%TEMP_DIR%"

pause
