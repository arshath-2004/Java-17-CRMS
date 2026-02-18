Write-Host "========================================"
Write-Host "Starting Campus Resource Management Backend"
Write-Host "Connected to Supabase PostgreSQL"
Write-Host "========================================"
Write-Host ""

$env:JAVA_HOME = 'C:\Users\Lenovo\AppData\Local\Programs\Eclipse Adoptium\jdk-17.0.18.8-hotspot'
$env:Path += ';' + $env:USERPROFILE + '\Maven\bin'

Write-Host "Verifying Maven installation..."
mvn -version

if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Maven not found!"
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "Starting backend... (First run takes 2-3 minutes)"
Write-Host ""

Set-Location backend
mvn spring-boot:run
