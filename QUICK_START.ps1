$ErrorActionPreference = "Stop"

Write-Host "=== Advanced Answering Machine Detection (AMD) Telephony System ===" -ForegroundColor Green
Write-Host ""

Write-Host "Step 1: Clone the repository" -ForegroundColor Cyan
Write-Host "git clone https://github.com/Manyachandra/Advanced-Answering-Machine-Detection.git"
Write-Host "cd Advanced-Answering-Machine-Detection"
Write-Host ""

Write-Host "Step 2: Install dependencies" -ForegroundColor Cyan
Write-Host "npm install"
Write-Host ""

Write-Host "Step 3: Set up PostgreSQL database and configure .env" -ForegroundColor Cyan
Write-Host "cp .env.example .env"
Write-Host "# Edit .env with your DATABASE_URL and API credentials"
Write-Host ""

Write-Host "Step 4: Generate Prisma client and push schema" -ForegroundColor Cyan
Write-Host "npx prisma generate"
Write-Host "npx prisma db push"
Write-Host ""

Write-Host "Step 5: Start the Python ML service (optional)" -ForegroundColor Cyan
Write-Host "cd python-service"
Write-Host "pip install -r requirements.txt"
Write-Host "python app.py"
Write-Host ""

Write-Host "Step 6: Start the Next.js application" -ForegroundColor Cyan
Write-Host "npm run dev"
Write-Host ""

Write-Host "Visit http://localhost:3000 and sign up to start making calls." -ForegroundColor Green
