# ============================================
# SCRIPT KHỞI ĐỘNG HỆ THỐNG TRAVEL WEBSITE
# ============================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   TRAVEL WEBSITE - STARTUP SCRIPT" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Kiểm tra Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}
Write-Host "Node.js version: $nodeVersion" -ForegroundColor Green
Write-Host ""

# Kiểm tra npm
Write-Host "Checking npm..." -ForegroundColor Yellow
$npmVersion = npm --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: npm is not installed!" -ForegroundColor Red
    exit 1
}
Write-Host "npm version: $npmVersion" -ForegroundColor Green
Write-Host ""

# Kiểm tra PostgreSQL
Write-Host "Checking PostgreSQL..." -ForegroundColor Yellow
$pgVersion = psql --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "WARNING: PostgreSQL command line tools not found in PATH" -ForegroundColor Yellow
    Write-Host "Make sure PostgreSQL is installed and running" -ForegroundColor Yellow
} else {
    Write-Host "PostgreSQL: $pgVersion" -ForegroundColor Green
}
Write-Host ""

# Hỏi người dùng có muốn cài đặt dependencies không
Write-Host "Do you want to install/update dependencies? (y/n)" -ForegroundColor Yellow
$installDeps = Read-Host
Write-Host ""

if ($installDeps -eq "y" -or $installDeps -eq "Y") {
    # Cài đặt Backend dependencies
    Write-Host "Installing Backend dependencies..." -ForegroundColor Cyan
    Set-Location backend
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install backend dependencies!" -ForegroundColor Red
        exit 1
    }
    Write-Host "Backend dependencies installed successfully!" -ForegroundColor Green
    Set-Location ..
    Write-Host ""

    # Cài đặt Frontend dependencies
    Write-Host "Installing Frontend dependencies..." -ForegroundColor Cyan
    Set-Location FRONT-END
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install frontend dependencies!" -ForegroundColor Red
        exit 1
    }
    Write-Host "Frontend dependencies installed successfully!" -ForegroundColor Green
    Set-Location ..
    Write-Host ""
}

# Kiểm tra file .env của backend
Write-Host "Checking Backend configuration..." -ForegroundColor Yellow
if (-not (Test-Path "backend/.env")) {
    Write-Host "WARNING: backend/.env not found!" -ForegroundColor Yellow
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item "backend/.env.example" "backend/.env"
    Write-Host "Please edit backend/.env with your database credentials!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Press any key to continue after editing .env file..." -ForegroundColor Yellow
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}
Write-Host ""

# Kiểm tra file .env của frontend
Write-Host "Checking Frontend configuration..." -ForegroundColor Yellow
if (-not (Test-Path "FRONT-END/.env")) {
    Write-Host "WARNING: FRONT-END/.env not found!" -ForegroundColor Yellow
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item "FRONT-END/.env.example" "FRONT-END/.env"
}
Write-Host "Frontend configuration OK!" -ForegroundColor Green
Write-Host ""

# Khởi động Backend
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   STARTING BACKEND SERVER" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Backend will start at: http://localhost:5000" -ForegroundColor Green
Write-Host "API endpoint: http://localhost:5000/api" -ForegroundColor Green
Write-Host ""

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; Write-Host 'BACKEND SERVER' -ForegroundColor Cyan; npm start"

# Đợi 5 giây để backend khởi động
Write-Host "Waiting for backend to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5
Write-Host ""

# Khởi động Frontend
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   STARTING FRONTEND SERVER" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Frontend will start at: http://localhost:3000" -ForegroundColor Green
Write-Host ""

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd FRONT-END; Write-Host 'FRONTEND SERVER' -ForegroundColor Cyan; npm start"

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "   SYSTEM STARTED SUCCESSFULLY!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C in each terminal to stop the servers" -ForegroundColor Yellow
Write-Host ""
