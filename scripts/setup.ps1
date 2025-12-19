# PowerShell setup script for AMD Telephony System

Write-Host "🚀 Setting up AMD Telephony System..." -ForegroundColor Green

# Check Node.js
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js is not installed. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Node.js found: $(node --version)" -ForegroundColor Green

# Check Python
if (-not (Get-Command python -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Python is not installed. Please install Python 3.11+ first." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Python found: $(python --version)" -ForegroundColor Green

# Install Node dependencies
Write-Host "📦 Installing Node.js dependencies..." -ForegroundColor Yellow
npm install

# Generate Prisma client
Write-Host "🔧 Generating Prisma client..." -ForegroundColor Yellow
npx prisma generate

# Check if .env exists
if (-not (Test-Path .env)) {
    Write-Host "⚠️  .env file not found. Please create one based on .env.example" -ForegroundColor Yellow
    Write-Host "   Copy the example: Copy-Item .env.example .env" -ForegroundColor Yellow
    Write-Host "   Then update with your credentials." -ForegroundColor Yellow
}

# Setup Python service
Write-Host "🐍 Setting up Python ML service..." -ForegroundColor Yellow
Set-Location python-service
if (-not (Test-Path venv)) {
    python -m venv venv
}
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
deactivate
Set-Location ..

Write-Host ""
Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Update .env with your credentials"
Write-Host "2. Run database migrations: npx prisma db push"
Write-Host "3. Start Python service: cd python-service; .\venv\Scripts\Activate.ps1; python app.py"
Write-Host "4. Start Next.js app: npm run dev"
Write-Host ""
Write-Host "Visit http://localhost:3000 to get started!" -ForegroundColor Green

