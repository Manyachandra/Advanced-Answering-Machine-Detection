# PowerShell script to create .env file

Write-Host "Creating .env file..." -ForegroundColor Green

$envContent = @"
# Database Configuration
DATABASE_URL="postgresql://amd_user:amd_password@localhost:5432/amd_db?schema=public"

# Better Auth Configuration  
BETTER_AUTH_SECRET="amd-telephony-secret-key-change-in-production-min-32-chars-required-for-security"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"

# Twilio Configuration (Add your real credentials)
TWILIO_ACCOUNT_SID="your_twilio_account_sid_here"
TWILIO_AUTH_TOKEN="your_twilio_auth_token_here"
TWILIO_PHONE_NUMBER="+1234567890"

# Python ML Service
PYTHON_ML_SERVICE_URL="http://localhost:8000"

# Gemini API (Optional)
GEMINI_API_KEY=""

# Hugging Face (Optional)
HUGGINGFACE_API_TOKEN=""

# Upstash Redis (Optional)
UPSTASH_REDIS_REST_URL=""
UPSTASH_REDIS_REST_TOKEN=""
"@

$envContent | Out-File -FilePath ".env" -Encoding utf8

Write-Host "✅ .env file created!" -ForegroundColor Green
Write-Host ""
Write-Host "⚠️  Next steps:" -ForegroundColor Yellow
Write-Host "1. Update DATABASE_URL with your PostgreSQL connection string" -ForegroundColor Cyan
Write-Host "2. Add your Twilio credentials (if you have them)" -ForegroundColor Cyan
Write-Host "3. Run: npx prisma db push" -ForegroundColor Cyan


