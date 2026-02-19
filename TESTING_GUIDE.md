# Test Next.js App - Quick Reference

## 🐛 Intentional Bugs (15+)

### Import Errors (5)
1. `src/app/page.tsx:2` - Missing `useState` import
2. `src/app/page.tsx:9` - Using `useState` without import
3. `src/utils/calculator.ts:3` - Missing `format` from 'date-fns'
4. `src/utils/calculator.ts:37` - Using `format` without import
5. `src/components/Counter.tsx:2` - Missing `useState` import

### Logic Errors (6)
1. `src/app/page.tsx:12` - Should be `count < 10` not `count > 10`
2. `src/utils/calculator.ts:10` - Should be `a - b` not `b - a`
3. `src/utils/validator.ts:3` - Should return `email.includes('@')` not `!email.includes('@')`
4. `src/utils/validator.ts:10` - Should be `>=` not `<`
5. `src/components/Counter.tsx:18` - Missing braces causes wrong operation (decrements instead of increments)

### Linting Errors (5)
1. `src/app/page.tsx:7` - Should use `const` not `let`
2. `src/utils/calculator.ts:14` - Missing type annotations for parameters
3. `src/utils/calculator.ts:23` - Unused function `unusedHelper`
4. `src/utils/validator.ts:7` - Should use `const` not `var`
5. `src/utils/validator.ts:28` - Unused variable `unused`
6. `src/components/Counter.tsx:21` - Should use `const` not `let`

### Syntax Errors (3)
1. `src/utils/calculator.ts:19` - Missing closing brace
2. `src/utils/validator.ts:14` - Missing colon before type annotation

### Type Errors (3)
1. `src/utils/calculator.ts:6` - Returns string instead of number
2. `src/utils/validator.ts:21` - Age should be `number` not `string`
3. `src/utils/validator.ts:31` - Comparing string age to number

## 🧪 Test Failures

When you run `npm test`, 5 tests will fail:
- `add function` - Returns string "5" instead of number 5
- `subtract function` - Returns -2 instead of 2 (wrong logic)
- `validateEmail` - Returns false for valid email (inverted logic)
- `validatePassword` - Returns false for valid password (wrong comparison)

## 🚀 Setup Instructions

### 1. Push to GitHub

```powershell
cd C:\Users\risha\Desktop\Devops_agent\test-nextjs-app
.\setup-github.ps1
```

Or manually:
1. Create repo: https://github.com/new
2. Name: `test-nextjs-app`
3. Public
4. Don't add README/gitignore
5. Run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/test-nextjs-app.git
git branch -M main
git push -u origin main
```

### 2. Test with Agent

1. Make sure backend and frontend are running:
```powershell
# Terminal 1 - Backend
cd C:\Users\risha\Desktop\Devops_agent\backend
npm run dev

# Terminal 2 - Frontend
cd C:\Users\risha\Desktop\Devops_agent\Frontend
npm run dev
```

2. Open browser: http://localhost:5173/heal

3. Enter your repo URL:
```
https://github.com/YOUR_USERNAME/test-nextjs-app
```

4. Fill in:
   - Team Name: Your Team
   - Team Leader: Your Name

5. Click "Run Agent"

### 3. Watch the Magic

The agent will:
- ✅ Clone your repository
- ✅ Detect 15+ bugs
- ✅ Classify them with AI (IMPORT, LOGIC, LINTING, SYNTAX, TYPE_ERROR)
- ✅ Generate fixes
- ✅ Run tests to verify
- ✅ Commit with `[AI-AGENT]` prefix
- ✅ Create branch: `YOUR_TEAM_YOUR_NAME_AI_Fix`
- ✅ Push to GitHub

### 4. Verify Results

Check GitHub:
```powershell
start https://github.com/YOUR_USERNAME/test-nextjs-app/branches
```

You should see:
- New branch with all fixes
- Commits with `[AI-AGENT]` prefix
- All tests passing
- All linting errors fixed

## 🎯 Expected Agent Output

```
[INFO] Connecting to backend agent...
[AGENT] Starting run...
[AGENT] Cloning repository...
[AGENT] Found 6 source files, 2 test files
[AGENT] Running tests...
[AGENT] Found 15 failures
[AGENT] Classifying bugs with AI...
[AGENT] 5 IMPORT errors
[AGENT] 6 LOGIC errors
[AGENT] 5 LINTING errors
[AGENT] 3 SYNTAX errors
[AGENT] 3 TYPE_ERROR errors
[AGENT] Iteration 1/5: Generating fixes...
[AGENT] Applied 8 fixes
[AGENT] Committed: [AI-AGENT] Iteration 1: Applied 8 fixes
[AGENT] Pushed to origin/YOUR_TEAM_YOUR_NAME_AI_Fix
[AGENT] Running tests... Still failing
[AGENT] Iteration 2/5: Generating fixes...
[AGENT] Applied 5 fixes
[AGENT] All tests passing!
[AGENT] ✓ Successfully completed in 2 iterations
[SUCCESS] Agent completed successfully!
```

## 📊 Expected Score

- Base: 100 points
- Speed Bonus: +10 (completes in ~30s)
- Final Score: **110/110**

## ✅ Success Criteria

- [ ] Repository created on GitHub
- [ ] Agent detects all 15+ bugs
- [ ] New branch created and pushed
- [ ] All commits have `[AI-AGENT]` prefix
- [ ] Tests pass after fixes
- [ ] Linting errors resolved
- [ ] Score: 100-110 points
- [ ] Status: PASSED

---

**Ready to test! Run `.\setup-github.ps1` to get started** 🚀
