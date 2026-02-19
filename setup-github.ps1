# 🚀 Setup Test Next.js App for GitHub

Write-Host "🔧 Setting up test-nextjs-app..." -ForegroundColor Cyan

# Navigate to project
Set-Location "C:\Users\risha\Desktop\Devops_agent\test-nextjs-app"

# Initialize git
Write-Host "`n📦 Initializing git repository..." -ForegroundColor Yellow
git init
git add .
git commit -m "Initial commit with bugs for testing DevOps agent"

# Create GitHub repo using GitHub CLI (if installed) or manual instructions
Write-Host "`n" -ForegroundColor Green
Write-Host "✅ Project created with 15+ intentional bugs!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Bugs included:" -ForegroundColor Cyan
Write-Host "  - 5 Import errors (missing useState, format)"
Write-Host "  - 6 Logic errors (inverted conditions, wrong operations)"
Write-Host "  - 5 Linting errors (let vs const, unused vars)"
Write-Host "  - 3 Syntax errors (missing braces, colons)"
Write-Host "  - 3 Type errors (wrong return types)"
Write-Host ""

# Check if GitHub CLI is installed
$ghInstalled = Get-Command gh -ErrorAction SilentlyContinue

if ($ghInstalled) {
    Write-Host "🌐 Creating GitHub repository..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Enter repository name (default: test-nextjs-app): " -NoNewline
    $repoName = Read-Host
    if ([string]::IsNullOrWhiteSpace($repoName)) {
        $repoName = "test-nextjs-app"
    }
    
    Write-Host "Make repository public? (Y/n): " -NoNewline
    $isPublic = Read-Host
    $visibility = if ($isPublic -eq "n" -or $isPublic -eq "N") { "private" } else { "public" }
    
    # Create repo on GitHub
    gh repo create $repoName --$visibility --source=. --push
    
    Write-Host ""
    Write-Host "✅ Repository created and pushed!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🔗 Repository URL: https://github.com/$(gh api user --jq .login)/$repoName" -ForegroundColor Cyan
    
} else {
    Write-Host "❌ GitHub CLI (gh) not found." -ForegroundColor Red
    Write-Host ""
    Write-Host "📝 Manual setup instructions:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. Go to: https://github.com/new" -ForegroundColor White
    Write-Host "2. Repository name: test-nextjs-app" -ForegroundColor White
    Write-Host "3. Description: Test repo for DevOps Agent with intentional bugs" -ForegroundColor White
    Write-Host "4. Make it PUBLIC" -ForegroundColor White
    Write-Host "5. DO NOT add README, .gitignore, or license" -ForegroundColor White
    Write-Host "6. Click 'Create repository'" -ForegroundColor White
    Write-Host ""
    Write-Host "7. Then run these commands:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "   cd C:\Users\risha\Desktop\Devops_agent\test-nextjs-app" -ForegroundColor Cyan
    Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/test-nextjs-app.git" -ForegroundColor Cyan
    Write-Host "   git branch -M main" -ForegroundColor Cyan
    Write-Host "   git push -u origin main" -ForegroundColor Cyan
    Write-Host ""
}

Write-Host ""
Write-Host "🧪 Test the bugs locally (optional):" -ForegroundColor Yellow
Write-Host "   npm install" -ForegroundColor Cyan
Write-Host "   npm test        # Will show 5 failing tests" -ForegroundColor Cyan
Write-Host "   npm run lint    # Will show linting errors" -ForegroundColor Cyan
Write-Host ""

Write-Host "🤖 Ready to test with DevOps Agent!" -ForegroundColor Green
Write-Host "   Use the repository URL in your agent dashboard at:" -ForegroundColor White
Write-Host "   http://localhost:5173/heal" -ForegroundColor Cyan
Write-Host ""
