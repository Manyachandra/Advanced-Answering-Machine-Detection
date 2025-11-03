# Quick Start Script - Run Everything

Write-Host "🚀 AMD Telephony System - Quick Start" -ForegroundColor Green
Write-Host ""

# Check if .env exists
if (-not (Test-Path .env)) {
    Write-Host "⚠️  .env file not found. Creating..." -ForegroundColor Yellow
    powershell -ExecutionPolicy Bypass -File setup-env.ps1
}

# Check Next.js server
Write-Host "Checking services..." -ForegroundColor Cyan
$nextjs = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
if ($nextjs) {
    Write-Host "✅ Next.js server is running on port 3000" -ForegroundColor Green
} else {
    Write-Host "❌ Next.js server not running. Starting..." -ForegroundColor Red
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"
    Start-Sleep -Seconds 5
}

# Check Python service
$python = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
if ($python) {
    Write-Host "✅ Python ML service is running on port 8000" -ForegroundColor Green
} else {
    Write-Host "⚠️  Python ML service not running (optional)" -ForegroundColor Yellow
    Write-Host "   To start: cd python-service; python app.py" -ForegroundColor Cyan
}

# Check PostgreSQL
$postgres = Get-NetTCPConnection -LocalPort 5432 -ErrorAction SilentlyContinue
if ($postgres) {
    Write-Host "✅ PostgreSQL is running on port 5432" -ForegroundColor Green
    
    # Try to push database schema
    Write-Host ""
    Write-Host "Setting up database..." -ForegroundColor Cyan
    npx prisma db push --skip-generate
} else {
    Write-Host "❌ PostgreSQL not running on port 5432" -ForegroundColor Red
    Write-Host "   Please install and start PostgreSQL" -ForegroundColor Yellow
    Write-Host "   Or use a cloud database and update DATABASE_URL in .env" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📋 Services Status:" -ForegroundColor Green
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "   Python API: http://localhost:8000" -ForegroundColor Cyan
Write-Host "   Database: localhost:5432" -ForegroundColor Cyan
Write-Host ""
Write-Host "Open http://localhost:3000 in your browser!" -ForegroundColor Green

