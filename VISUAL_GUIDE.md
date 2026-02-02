# 🎯 IELTS SaaS - Visual Setup Flow

## 📊 Setup Process Diagram

```
START
  ↓
┌─────────────────────────────────────┐
│  Step 1: Node.js ইনস্টল করুন        │
│  ✓ nodejs.org থেকে ডাউনলোড         │
│  ✓ Install করুন                     │
│  ✓ node --version চেক করুন          │
└─────────────────────────────────────┘
  ↓
┌─────────────────────────────────────┐
│  Step 2: Dependencies ইনস্টল        │
│  ✓ cd "F:\...\Ielts SaaS"          │
│  ✓ npm install                      │
│  ✓ অপেক্ষা করুন (2-5 মিনিট)        │
└─────────────────────────────────────┘
  ↓
┌─────────────────────────────────────┐
│  Step 3: Supabase Setup             │
│  ✓ supabase.com এ account তৈরি      │
│  ✓ New Project তৈরি করুন           │
│  ✓ API Keys কপি করুন                │
└─────────────────────────────────────┘
  ↓
┌─────────────────────────────────────┐
│  Step 4: Environment Variables      │
│  ✓ .env.local ফাইল তৈরি করুন       │
│  ✓ Supabase URL যোগ করুন           │
│  ✓ Supabase Key যোগ করুন           │
└─────────────────────────────────────┘
  ↓
┌─────────────────────────────────────┐
│  Step 5: Database Migration         │
│  ✓ SQL ফাইল কপি করুন               │
│  ✓ Supabase SQL Editor এ paste      │
│  ✓ Run করুন                         │
│  ✓ Tables চেক করুন                  │
└─────────────────────────────────────┘
  ↓
┌─────────────────────────────────────┐
│  Step 6: Project চালান              │
│  ✓ npm run dev                      │
│  ✓ Server চালু হওয়ার জন্য অপেক্ষা  │
│  ✓ "Ready in 2.5s" দেখুন            │
└─────────────────────────────────────┘
  ↓
┌─────────────────────────────────────┐
│  Step 7: Browser এ দেখুন            │
│  ✓ http://localhost:3000 খুলুন      │
│  ✓ Landing page দেখুন               │
│  ✓ Sign up করুন                     │
│  ✓ Dashboard explore করুন           │
└─────────────────────────────────────┘
  ↓
SUCCESS! 🎉
```

---

## 🔄 Project Structure Flow

```
User Opens Browser
       ↓
http://localhost:3000
       ↓
┌──────────────────────────────────┐
│   Landing Page (app/page.tsx)   │
│   - Hero Section                 │
│   - Features                     │
│   - Pricing                      │
│   [Get Started Button]           │
└──────────────────────────────────┘
       ↓ (Click Get Started)
┌──────────────────────────────────┐
│   Sign Up (/signup)              │
│   - Email & Password             │
│   - Google OAuth                 │
│   - Level Selection              │
└──────────────────────────────────┘
       ↓ (After Sign Up)
┌──────────────────────────────────┐
│   Dashboard (/dashboard)         │
│   ┌────────────┬───────────────┐ │
│   │  Sidebar   │   Main Area   │ │
│   │  - Courses │   - Stats     │ │
│   │  - Tests   │   - Actions   │ │
│   │  - Progress│   - Recent    │ │
│   │  - Settings│               │ │
│   └────────────┴───────────────┘ │
└──────────────────────────────────┘
       ↓
┌──────────────────────────────────┐
│   My Courses (/courses)          │
│   - Level 0 (Free)               │
│   - Level 1-3 (Premium) 🔒       │
└──────────────────────────────────┘
       ↓
┌──────────────────────────────────┐
│   Mock Tests (/mock-tests)       │
│   - Listening 🎧                 │
│   - Reading 📖                   │
│   - Writing ✍️                   │
│   - Speaking 🗣️                  │
└──────────────────────────────────┘
```

---

## 💾 Database Structure

```
Supabase Database
    ↓
┌─────────────────────────────────────────┐
│  profiles                               │
│  - id (user id)                         │
│  - email                                │
│  - full_name                            │
│  - subscription_tier (free/premium)     │
│  - current_level (0-3)                  │
└─────────────────────────────────────────┘
    ↓
┌─────────────────────────────────────────┐
│  courses                                │
│  - id                                   │
│  - title                                │
│  - level (0-3)                          │
│  - type (grammar/vocabulary)            │
└─────────────────────────────────────────┘
    ↓
┌─────────────────────────────────────────┐
│  lessons                                │
│  - id                                   │
│  - course_id                            │
│  - title                                │
│  - content                              │
│  - is_premium (true/false)              │
└─────────────────────────────────────────┘
    ↓
┌─────────────────────────────────────────┐
│  mock_tests                             │
│  - id                                   │
│  - title                                │
│  - type (listening/reading/etc)         │
│  - difficulty                           │
│  - duration_minutes                     │
└─────────────────────────────────────────┘
    ↓
┌─────────────────────────────────────────┐
│  test_attempts                          │
│  - id                                   │
│  - user_id                              │
│  - test_id                              │
│  - score                                │
│  - band_score                           │
│  - ai_feedback (JSON)                   │
└─────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
User
  ↓
Sign Up Form
  ↓
┌─────────────────────┐
│  Email/Password     │ ──→ Supabase Auth
│  or                 │
│  Google OAuth       │ ──→ Google → Supabase
└─────────────────────┘
  ↓
Supabase creates user
  ↓
Trigger: Create Profile
  ↓
profiles table updated
  ↓
Redirect to Dashboard
  ↓
User logged in ✅
```

---

## 🎨 Component Hierarchy

```
app/
├── page.tsx (Landing Page)
│   └── Uses: Button, Card components
│
├── (auth)/
│   ├── login/page.tsx
│   │   └── Uses: Input, Button, Card
│   └── signup/page.tsx
│       └── Uses: Input, Button, Card
│
└── (dashboard)/
    ├── layout.tsx
    │   ├── Sidebar.tsx
    │   └── Header.tsx
    │
    ├── dashboard/page.tsx
    │   └── Uses: Card, Button
    │
    ├── courses/page.tsx
    │   └── Uses: Card, Button
    │
    └── mock-tests/page.tsx
        └── Uses: Card, Button
```

---

## 🚀 Development Workflow

```
1. Code Change
     ↓
2. Save File (Ctrl+S)
     ↓
3. Next.js Hot Reload
     ↓
4. Browser Auto Refresh
     ↓
5. See Changes Instantly
```

**No need to restart server!** 🎉

---

## 📦 File Organization

```
Important Files:
├── 📄 DETAILED_SETUP_GUIDE.md ⭐ (শুরু করার জন্য)
├── 📄 PROJECT_OVERVIEW.md (Structure বুঝার জন্য)
├── 📄 QUICK_START_BANGLA.md (দ্রুত setup)
├── 📄 KNOWN_ISSUES.md (Error সমাধান)
├── 📄 README.md (English documentation)
│
Config Files:
├── 📄 package.json (Dependencies list)
├── 📄 next.config.js (Next.js settings)
├── 📄 tailwind.config.ts (Styling)
├── 📄 tsconfig.json (TypeScript)
├── 📄 .env.local ⚠️ (API Keys - গোপনীয়!)
│
Main Folders:
├── 📂 app/ (All pages)
├── 📂 components/ (Reusable UI)
├── 📂 lib/ (Helper functions)
└── 📂 supabase/ (Database)
```

---

## ⚡ Quick Commands Reference

```bash
# Project এ যান
cd "F:\Web Design & Development\Ielts SaaS"

# Dependencies ইনস্টল
npm install

# Development server চালান
npm run dev

# Production build
npm run build

# Production server
npm start

# Code format করুন
npm run lint
```

---

## 🎯 Success Indicators

### ✅ Setup সফল হয়েছে যদি:

1. **Node.js installed:**
   ```bash
   node --version  # Shows v18.x.x
   ```

2. **Dependencies installed:**
   ```bash
   ls node_modules  # Shows many folders
   ```

3. **Server running:**
   ```
   ✓ Ready in 2.5s
   ○ Local: http://localhost:3000
   ```

4. **Database connected:**
   - Sign up works
   - Login works
   - Dashboard shows data

5. **Pages loading:**
   - Landing page ✅
   - Login page ✅
   - Dashboard ✅
   - Courses page ✅

---

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| `node not found` | Install Node.js, restart PC |
| `npm install fails` | Run `npm cache clean --force` |
| `Port 3000 in use` | Use `npm run dev -- -p 3001` |
| `Cannot connect to Supabase` | Check `.env.local` keys |
| `Database error` | Re-run SQL migration |
| `Page not loading` | Clear browser cache |
| `Login not working` | Check Supabase Auth settings |

---

## 📞 Need Help?

যদি কোনো ধাপে আটকে যান:

1. Error message পুরো কপি করুন
2. কোন ধাপে সমস্যা হচ্ছে বলুন
3. Screenshot নিন
4. আমাকে জানান

আমি সাহায্য করব! 🚀

---

**এই গাইড follow করলে আপনার project 100% চালু হবে!** ✅
