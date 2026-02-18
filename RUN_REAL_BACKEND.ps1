Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting REAL Spring Boot Backend" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Java
Write-Host "Checking Java..." -ForegroundColor Yellow
java -version
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Java not found!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Starting Spring Boot application..." -ForegroundColor Green
Write-Host "This will take 2-3 minutes on first run..." -ForegroundColor Yellow
Write-Host ""

# Change to backend directory
Set-Location backend

# Set Maven project base directory
$env:MAVEN_PROJECTBASEDIR = $PWD.Path

# Run using the new Maven wrapper jar
java -classpath ".mvn\wrapper\maven-wrapper-new.jar" "-Dmaven.multiModuleProjectDirectory=$env:MAVEN_PROJECTBASEDIR" org.apache.maven.wrapper.MavenWrapperMain spring-boot:run
