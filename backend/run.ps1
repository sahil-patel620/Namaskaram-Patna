# Namaskaram Patna Portable Backend Runner
# Automatically downloads Maven if not installed and boots Spring Boot REST API.

$mavenVersion = "3.9.6"
$mavenDir = "$PSScriptRoot\maven"
$mavenZip = "$PSScriptRoot\maven.zip"
$mavenBin = "$mavenDir\apache-maven-$mavenVersion\bin\mvn.cmd"

# 1. Download Maven if missing
if (-not (Test-Path $mavenBin)) {
    Write-Host "Portable Maven not found. Downloading Apache Maven $mavenVersion..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Force -Path $mavenDir | Out-Null
    
    $downloadUrl = "https://archive.apache.org/dist/maven/maven-3/$mavenVersion/binaries/apache-maven-$mavenVersion-bin.zip"
    
    try {
        Invoke-WebRequest -Uri $downloadUrl -OutFile $mavenZip -UserAgent "Mozilla/5.0"
        Write-Host "Download complete. Extracting files..." -ForegroundColor Green
        
        Expand-Archive -Path $mavenZip -DestinationPath $mavenDir -Force
        Remove-Item $mavenZip -Force
        Write-Host "Maven installed successfully inside backend\maven\" -ForegroundColor Green
    }
    catch {
        Write-Error "Failed to install Maven automatically. Exception: $_"
        Exit 1
    }
}

# 2. Run Spring Boot Application
Write-Host "Starting Namaskaram Patna REST API on Port 8080..." -ForegroundColor Cyan
& $mavenBin spring-boot:run
