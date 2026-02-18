Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting Real Spring Boot Backend" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Java
Write-Host "Checking Java..." -ForegroundColor Yellow
$javaVersion = java -version 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Java not found!" -ForegroundColor Red
    Write-Host "Please install Java 17 or higher" -ForegroundColor Red
    exit 1
}
Write-Host "Java found: $($javaVersion[0])" -ForegroundColor Green
Write-Host ""

# Navigate to backend
Set-Location backend

# Set Maven properties
$env:MAVEN_PROJECTBASEDIR = (Get-Location).Path
Write-Host "Project directory: $env:MAVEN_PROJECTBASEDIR" -ForegroundColor Yellow
Write-Host ""

Write-Host "Starting Spring Boot application..." -ForegroundColor Yellow
Write-Host "This will take 2-3 minutes on first run (downloading dependencies)..." -ForegroundColor Yellow
Write-Host "Backend will be available at: http://localhost:8080" -ForegroundColor Green
Write-Host ""

# Run Maven wrapper with proper settings
java -Dmaven.multiModuleProjectDirectory="$env:MAVEN_PROJECTBASEDIR" `
     -cp ".mvn\wrapper\maven-wrapper.jar" `
     org.apache.maven.wrapper.MavenWrapperMain `
     spring-boot:run
