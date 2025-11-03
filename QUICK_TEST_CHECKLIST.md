# ⚡ Quick Test Checklist (5-Minute Test)

Quick validation to ensure core features work.

## 🔴 Critical Tests (Must Pass)

### 1. Authentication Works ✅
- [ ] **Sign Up**: Create new account → Should redirect to dashboard
- [ ] **Login**: Sign in with credentials → Should access dashboard
- [ ] **No Database Errors**: No "database not connected" messages

### 2. Dark Mode Toggle Works ✅
- [ ] **Toggle Button Visible**: Moon/sun icon in top bar
- [ ] **Theme Changes**: Click toggles light/dark instantly
- [ ] **Persists**: Refresh page, theme stays the same

### 3. Dashboard Loads ✅
- [ ] **Sidebar Visible**: Blue sidebar on left with navigation
- [ ] **Top Bar**: User profile and logout button visible
- [ ] **Dial Interface**: Form visible and usable
- [ ] **Call History**: Section visible (can be empty)

### 4. No Console Errors ✅
- [ ] **Open DevTools** (F12)
- [ ] **Check Console**: No red errors
- [ ] **Navigate Pages**: Still no errors

## 🟡 Quick Functional Tests

### 5. Navigation Works
- [ ] Click sidebar items → Page scrolls/navigates
- [ ] Active route highlighted

### 6. Form Validation
- [ ] Dial form validates phone number format
- [ ] Button disabled when invalid

### 7. Responsive
- [ ] Resize browser → Layout adapts
- [ ] No horizontal scroll

---

## ✅ All Green? System is Working! 🎉

## ❌ Issues Found?
- Note which test failed
- Check browser console for errors
- Try refreshing page
- Report specific issue

**Time Estimate:** 5 minutes  
**Priority:** Run these first before detailed testing


