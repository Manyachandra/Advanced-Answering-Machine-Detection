# Update DATABASE_URL in .env file
$envPath = ".env"
$newDbUrl = 'DATABASE_URL="file:./prisma/dev.db"'

if (Test-Path $envPath) {
    $content = Get-Content $envPath
    $updated = $content | ForEach-Object {
        if ($_ -match '^DATABASE_URL=') {
            $newDbUrl
        } else {
            $_
        }
    }
    
    # Check if DATABASE_URL exists, if not add it
    $hasDbUrl = $content | Select-String -Pattern '^DATABASE_URL='
    if (-not $hasDbUrl) {
        $updated += $newDbUrl
    }
    
    Set-Content $envPath -Value $updated
    Write-Host "✅ Updated DATABASE_URL in .env" -ForegroundColor Green
} else {
    Write-Host "⚠️  .env file not found" -ForegroundColor Yellow
}


