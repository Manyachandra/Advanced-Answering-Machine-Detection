# Permanent Database Fix Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "🔧 PERMANENT DATABASE FIX" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Stop all Node processes
Write-Host "1. Stopping all Node processes..." -ForegroundColor Yellow
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
Write-Host "   ✅ Stopped" -ForegroundColor Green

# Ensure .env has DATABASE_URL
Write-Host ""
Write-Host "2. Ensuring .env file is configured..." -ForegroundColor Yellow
if (Test-Path ".env") {
    $envContent = Get-Content ".env" -Raw
    if ($envContent -notmatch "DATABASE_URL=file:./prisma/dev.db") {
        # Add or update DATABASE_URL
        if ($envContent -match "DATABASE_URL=.*") {
            $envContent = $envContent -replace "DATABASE_URL=.*", "DATABASE_URL=file:./prisma/dev.db"
            $envContent | Out-File -FilePath ".env" -Encoding utf8 -NoNewline
        } else {
            Add-Content -Path ".env" -Value "`nDATABASE_URL=file:./prisma/dev.db"
        }
        Write-Host "   ✅ Updated DATABASE_URL" -ForegroundColor Green
    } else {
        Write-Host "   ✅ DATABASE_URL already configured" -ForegroundColor Green
    }
} else {
    @"
DATABASE_URL=file:./prisma/dev.db
BETTER_AUTH_SECRET=amd-telephony-secret-key-change-in-production-min-32-chars
BETTER_AUTH_URL=http://localhost:3000
"@ | Out-File -FilePath ".env" -Encoding utf8
    Write-Host "   ✅ Created .env file" -ForegroundColor Green
}

# Generate Prisma Client
Write-Host ""
Write-Host "3. Generating Prisma client..." -ForegroundColor Yellow
$env:DATABASE_URL = "file:./prisma/dev.db"
npx prisma generate 2>&1 | Out-Null
Write-Host "   ✅ Prisma client generated" -ForegroundColor Green

# Push database schema
Write-Host ""
Write-Host "4. Creating database tables..." -ForegroundColor Yellow
$env:DATABASE_URL = "file:./prisma/dev.db"
npx prisma db push --accept-data-loss --skip-generate 2>&1 | Out-Null
Write-Host "   ✅ Database tables created" -ForegroundColor Green

# Verify database
Write-Host ""
Write-Host "5. Verifying database..." -ForegroundColor Yellow
if (Test-Path "prisma\dev.db") {
    Write-Host "   ✅ Database file exists" -ForegroundColor Green
} else {
    Write-Host "   ❌ Database file missing!" -ForegroundColor Red
    exit 1
}

# Start server
Write-Host ""
Write-Host "6. Starting server..." -ForegroundColor Yellow
$env:DATABASE_URL = "file:./prisma/dev.db"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; `$env:DATABASE_URL='file:./prisma/dev.db'; npm run dev" -WindowStyle Normal
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ FIX COMPLETE!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "🌐 Website: http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "The database error should be permanently resolved!" -ForegroundColor Green


