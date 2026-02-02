# ✅ IELTS SaaS Setup Checklist

এই checklist follow করুন। প্রতিটা ধাপ শেষ করার পর ✅ দিন।

---

## 📋 Pre-Setup (শুরু করার আগে)

- [ ] Windows PC আছে
- [ ] Internet connection আছে
- [ ] VS Code ইনস্টল আছে
- [ ] প্রজেক্ট ফোল্ডার খোলা আছে: `F:\Web Design & Development\Ielts SaaS`

---

## 1️⃣ Node.js Setup

- [ ] https://nodejs.org/ এ গিয়েছি
- [ ] LTS version ডাউনলোড করেছি
- [ ] Node.js ইনস্টল করেছি
- [ ] PC রিস্টার্ট করেছি (optional কিন্তু recommended)
- [ ] PowerShell খুলেছি
- [ ] `node --version` চালিয়েছি → Version দেখাচ্ছে ✅
- [ ] `npm --version` চালিয়েছি → Version দেখাচ্ছে ✅

**যদি version না দেখায়:** PC রিস্টার্ট করুন

---

## 2️⃣ Dependencies Install

- [ ] PowerShell খুলেছি
- [ ] `cd "F:\Web Design & Development\Ielts SaaS"` চালিয়েছি
- [ ] Path change হয়েছে ✅
- [ ] `npm install` চালিয়েছি
- [ ] অপেক্ষা করেছি (2-5 মিনিট)
- [ ] "added XXX packages" দেখাচ্ছে ✅
- [ ] কোনো error নেই ✅

**যদি error আসে:**
```bash
npm cache clean --force
npm install
```

---

## 3️⃣ Supabase Account

- [ ] https://supabase.com এ গিয়েছি
- [ ] Sign up করেছি (GitHub বা Email দিয়ে)
- [ ] Email verify করেছি (যদি email signup করেন)
- [ ] Dashboard দেখতে পাচ্ছি ✅

---

## 4️⃣ Supabase Project

- [ ] "New Project" বাটনে ক্লিক করেছি
- [ ] Organization তৈরি করেছি (যদি না থাকে)
- [ ] Project details দিয়েছি:
  - [ ] Name: `ielts-saas`
  - [ ] Database Password: দিয়েছি (মনে রেখেছি!)
  - [ ] Region: `Southeast Asia (Singapore)`
  - [ ] Plan: `Free`
- [ ] "Create new project" ক্লিক করেছি
- [ ] অপেক্ষা করেছি (2-3 মিনিট)
- [ ] Project তৈরি হয়েছে ✅

---

## 5️⃣ Supabase API Keys

- [ ] Settings (⚙️) এ গিয়েছি
- [ ] API সেকশনে ক্লিক করেছি
- [ ] Project URL কপি করেছি
- [ ] Notepad এ paste করেছি
- [ ] `anon public` key কপি করেছি
- [ ] Notepad এ paste করেছি
- [ ] দুইটা key safe জায়গায় রেখেছি ✅

---

## 6️⃣ Environment Variables

- [ ] VS Code এ প্রজেক্ট খুলেছি
- [ ] `.env.local.example` ফাইল দেখতে পাচ্ছি
- [ ] `.env.local.example` কপি করেছি
- [ ] নাম দিয়েছি: `.env.local`
- [ ] `.env.local` ফাইল খুলেছি
- [ ] `NEXT_PUBLIC_SUPABASE_URL=` এ আমার URL paste করেছি
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY=` এ আমার key paste করেছি
- [ ] File save করেছি (Ctrl+S) ✅

**Example:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

---

## 7️⃣ Database Migration

- [ ] VS Code এ `supabase/migrations/001_initial_schema.sql` খুলেছি
- [ ] সব কোড সিলেক্ট করেছি (Ctrl+A)
- [ ] কোড কপি করেছি (Ctrl+C)
- [ ] Supabase Dashboard খুলেছি
- [ ] SQL Editor এ গিয়েছি
- [ ] "New Query" ক্লিক করেছি
- [ ] কোড paste করেছি (Ctrl+V)
- [ ] "Run" বাটনে ক্লিক করেছি
- [ ] "Success. No rows returned" দেখাচ্ছে ✅
- [ ] Table Editor এ গিয়েছি
- [ ] এই tables দেখতে পাচ্ছি:
  - [ ] profiles
  - [ ] courses
  - [ ] lessons
  - [ ] mock_tests
  - [ ] test_attempts
  - [ ] progress

**সব tables দেখলে সফল!** ✅

---

## 8️⃣ Run Development Server

- [ ] PowerShell খুলেছি
- [ ] `cd "F:\Web Design & Development\Ielts SaaS"` চালিয়েছি
- [ ] `npm run dev` চালিয়েছি
- [ ] অপেক্ষা করেছি (10-30 সেকেন্ড)
- [ ] এই message দেখাচ্ছে:
  ```
  ✓ Ready in 2.5s
  ○ Local: http://localhost:3000
  ```
- [ ] কোনো error নেই ✅

**যদি Port 3000 busy থাকে:**
```bash
npm run dev -- -p 3001
```

---

## 9️⃣ Browser Test

- [ ] Browser খুলেছি (Chrome/Edge)
- [ ] `http://localhost:3000` এ গিয়েছি
- [ ] Landing page দেখতে পাচ্ছি ✅
- [ ] "IELTS Master" heading দেখাচ্ছে
- [ ] "Get Started" button দেখাচ্ছে
- [ ] Page সুন্দর দেখাচ্ছে (colors, design) ✅

---

## 🔟 Sign Up Test

- [ ] "Get Started" বাটনে ক্লিক করেছি
- [ ] Sign up page খুলেছে
- [ ] Form fill করেছি:
  - [ ] Full Name
  - [ ] Email
  - [ ] Password
  - [ ] Confirm Password
  - [ ] Level selection
- [ ] "Create Account" ক্লিক করেছি
- [ ] Account তৈরি হয়েছে ✅
- [ ] Dashboard এ redirect হয়েছে ✅

---

## 1️⃣1️⃣ Dashboard Test

- [ ] Dashboard দেখতে পাচ্ছি
- [ ] আমার নাম দেখাচ্ছে
- [ ] Stats cards দেখাচ্ছে:
  - [ ] Current Level
  - [ ] Tests Taken
  - [ ] Average Band Score
  - [ ] Subscription (Free)
- [ ] Sidebar দেখাচ্ছে:
  - [ ] Dashboard
  - [ ] My Courses
  - [ ] Mock Tests
  - [ ] My Progress
  - [ ] Settings
- [ ] Header এ user icon দেখাচ্ছে ✅

---

## 1️⃣2️⃣ Navigation Test

- [ ] "My Courses" এ ক্লিক করেছি → Page খুলেছে ✅
- [ ] "Mock Tests" এ ক্লিক করেছি → Page খুলেছে ✅
- [ ] "Dashboard" এ ক্লিক করেছি → Back to dashboard ✅
- [ ] সব navigation কাজ করছে ✅

---

## 1️⃣3️⃣ Logout Test

- [ ] Header এ user icon ক্লিক করেছি
- [ ] Dropdown menu খুলেছে
- [ ] আমার email দেখাচ্ছে
- [ ] "Free" badge দেখাচ্ছে
- [ ] "Logout" বাটনে ক্লিক করেছি
- [ ] Landing page এ redirect হয়েছে ✅

---

## 1️⃣4️⃣ Login Test

- [ ] Landing page এ আছি
- [ ] "Get Started" ক্লিক করেছি
- [ ] Sign up page এ "Already have an account? Login" ক্লিক করেছি
- [ ] Login page খুলেছে
- [ ] Email ও Password দিয়েছি
- [ ] "Sign In" ক্লিক করেছি
- [ ] Dashboard এ login হয়েছে ✅

---

## ✅ Final Checklist

সব কিছু ঠিক আছে কিনা চেক করুন:

- [ ] ✅ Node.js installed এবং working
- [ ] ✅ Dependencies installed (node_modules folder আছে)
- [ ] ✅ Supabase project তৈরি হয়েছে
- [ ] ✅ Database tables তৈরি হয়েছে
- [ ] ✅ `.env.local` ফাইল সঠিক keys সহ আছে
- [ ] ✅ Development server চালু হচ্ছে
- [ ] ✅ Landing page দেখা যাচ্ছে
- [ ] ✅ Sign up কাজ করছে
- [ ] ✅ Login কাজ করছে
- [ ] ✅ Dashboard দেখা যাচ্ছে
- [ ] ✅ Navigation কাজ করছে
- [ ] ✅ Logout কাজ করছে

---

## 🎉 Success!

যদি সব checklist ✅ হয়, তাহলে আপনার setup **সম্পূর্ণ সফল!**

---

## 🚀 Next Steps

এখন আপনি করতে পারেন:

1. **Explore Features:**
   - [ ] Courses page দেখুন
   - [ ] Mock Tests page দেখুন
   - [ ] Settings page দেখুন

2. **Add Test Data:**
   - [ ] Supabase Table Editor এ যান
   - [ ] `courses` table এ sample data যোগ করুন
   - [ ] `mock_tests` table এ sample data যোগ করুন

3. **Customize:**
   - [ ] Landing page text change করুন
   - [ ] Colors customize করুন
   - [ ] Logo যোগ করুন

4. **Build More Features:**
   - [ ] Timer component বানান
   - [ ] Test modules complete করুন
   - [ ] Stripe payment যোগ করুন

---

## 📞 সাহায্য প্রয়োজন?

যদি কোনো checkbox ✅ না হয়:

1. Error message কপি করুন
2. কোন ধাপে আটকে গেছেন বলুন
3. আমাকে জানান

আমি সাহায্য করব! 🚀

---

**Happy Coding!** 💻✨
