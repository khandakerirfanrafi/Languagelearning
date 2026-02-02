# 🚀 IELTS SaaS Platform - সম্পূর্ণ বিস্তারিত গাইড

## 📋 Table of Contents
1. [Node.js ইনস্টল করা](#step-1-nodejs-install)
2. [Dependencies ইনস্টল করা](#step-2-dependencies-install)
3. [Supabase Setup করা](#step-3-supabase-setup)
4. [Environment Variables Setup](#step-4-environment-setup)
5. [Database Migration চালানো](#step-5-database-migration)
6. [Project চালানো](#step-6-run-project)
7. [Browser এ দেখা](#step-7-browser)

---

## Step 1: Node.js ইনস্টল করা {#step-1-nodejs-install}

### ১.১ Node.js ডাউনলোড করুন

1. **Browser খুলুন** (Chrome/Edge/Firefox)
2. এই লিংকে যান: **https://nodejs.org/**
3. আপনি দুইটা বাটন দেখবেন:
   - **LTS (Recommended)** - এটা নিন ✅
   - Current - এটা নয়
4. **Download** বাটনে ক্লিক করুন
5. ফাইল ডাউনলোড হবে (প্রায় 30-50 MB)

### ১.২ Node.js ইনস্টল করুন

1. ডাউনলোড করা ফাইলে **ডাবল ক্লিক** করুন
2. **Next** বাটনে ক্লিক করুন
3. **I accept the terms** এ টিক দিন
4. **Next** → **Next** → **Install** ক্লিক করুন
5. ইনস্টল শেষ হলে **Finish** ক্লিক করুন

### ১.৩ Node.js চেক করুন

1. **Windows Key** চাপুন
2. লিখুন: `powershell`
3. **PowerShell** খুলবে (নীল রঙের window)
4. এই কমান্ড লিখুন এবং **Enter** চাপুন:

```bash
node --version
```

**দেখবেন:** `v18.20.0` বা এরকম কিছু

5. আরেকটা কমান্ড লিখুন:

```bash
npm --version
```

**দেখবেন:** `10.5.0` বা এরকম কিছু

✅ যদি version দেখায়, তাহলে Node.js সফলভাবে ইনস্টল হয়েছে!

❌ যদি error আসে: PC **রিস্টার্ট** করুন এবং আবার চেষ্টা করুন

---

## Step 2: Dependencies ইনস্টল করা {#step-2-dependencies-install}

### ২.১ PowerShell খুলুন

1. **Windows Key** চাপুন
2. লিখুন: `powershell`
3. **PowerShell** খুলুন

### ২.২ প্রজেক্ট ফোল্ডারে যান

PowerShell এ এই কমান্ড লিখুন এবং **Enter** চাপুন:

```bash
cd "F:\Web Design & Development\Ielts SaaS"
```

**দেখবেন:** Path change হয়ে `F:\Web Design & Development\Ielts SaaS>` দেখাবে

### ২.৩ Dependencies ইনস্টল করুন

এই কমান্ড লিখুন:

```bash
npm install
```

**কি হবে:**
- অনেক লাইন text দেখাবে
- Packages ডাউনলোড হবে
- 2-5 মিনিট সময় লাগবে
- শেষে `added 500 packages` এরকম দেখাবে

✅ **সফল হলে:** কোনো error ছাড়া শেষ হবে

❌ **Error হলে:**
```bash
npm cache clean --force
npm install
```

---

## Step 3: Supabase Setup করা {#step-3-supabase-setup}

### ৩.১ Supabase Account তৈরি করুন

1. Browser এ যান: **https://supabase.com**
2. **Start your project** বাটনে ক্লিক করুন
3. **Sign up** করুন:
   - **GitHub** দিয়ে (সহজ) অথবা
   - **Email** দিয়ে

### ৩.২ নতুন Project তৈরি করুন

1. Login করার পর **New Project** বাটনে ক্লিক করুন
2. যদি Organization না থাকে, আগে **New Organization** তৈরি করুন
3. Project এর তথ্য দিন:

**Project Details:**
```
Name: ielts-saas
Database Password: [একটা strong password দিন - মনে রাখবেন!]
Region: Southeast Asia (Singapore)
Pricing Plan: Free
```

4. **Create new project** বাটনে ক্লিক করুন
5. **অপেক্ষা করুন** - 2-3 মিনিট লাগবে project setup হতে

### ৩.৩ API Keys কপি করুন

Project তৈরি হলে:

1. বাম পাশে **Settings** (⚙️ icon) এ ক্লিক করুন
2. **API** সেকশনে ক্লিক করুন
3. দুইটা জিনিস কপি করুন:

**প্রথমটা: Project URL**
```
URL: https://xxxxxxxxxxxxx.supabase.co
```
- **Copy** বাটনে ক্লিক করুন
- একটা notepad এ paste করে রাখুন

**দ্বিতীয়টা: anon public key**
```
anon public: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS...
```
- **Copy** বাটনে ক্লিক করুন
- notepad এ paste করে রাখুন

✅ এই দুইটা জিনিস পরে লাগবে!

---

## Step 4: Environment Variables Setup {#step-4-environment-setup}

### ৪.১ .env.local ফাইল তৈরি করুন

1. **VS Code** খুলুন
2. আপনার প্রজেক্ট ফোল্ডার খুলুন: `F:\Web Design & Development\Ielts SaaS`
3. `.env.local.example` ফাইলটি দেখবেন
4. এই ফাইলে **Right Click** করুন
5. **Copy** করুন
6. ফাইল explorer এ **Right Click** → **Paste** করুন
7. নতুন ফাইলের নাম দিন: `.env.local` (শেষে .example সরিয়ে দিন)

### ৪.২ .env.local ফাইল Edit করুন

`.env.local` ফাইল খুলুন এবং এভাবে পূরণ করুন:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenAI (পরে যোগ করবেন - এখন খালি রাখুন)
OPENAI_API_KEY=

# Stripe (পরে যোগ করবেন - এখন খালি রাখুন)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**গুরুত্বপূর্ণ:**
- `NEXT_PUBLIC_SUPABASE_URL` এ আপনার Supabase URL দিন
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` এ আপনার anon key দিন
- বাকিগুলো এখন খালি রাখতে পারেন

### ৪.৩ ফাইল Save করুন

**Ctrl + S** চাপুন অথবা **File → Save**

---

## Step 5: Database Migration চালানো {#step-5-database-migration}

### ৫.১ SQL ফাইল খুলুন

1. VS Code এ এই ফাইল খুলুন:
   ```
   F:\Web Design & Development\Ielts SaaS\supabase\migrations\001_initial_schema.sql
   ```

2. **সব কোড সিলেক্ট করুন:**
   - **Ctrl + A** চাপুন

3. **কোড কপি করুন:**
   - **Ctrl + C** চাপুন

### ৫.২ Supabase SQL Editor খুলুন

1. Browser এ Supabase Dashboard এ যান
2. আপনার **ielts-saas** project এ ক্লিক করুন
3. বাম পাশে **SQL Editor** (📝 icon) এ ক্লিক করুন
4. **New Query** বাটনে ক্লিক করুন

### ৫.৩ SQL Code Paste করুন

1. SQL Editor এ **Ctrl + V** চাপুন (কোড paste হবে)
2. নিচে **Run** বাটনে ক্লিক করুন
3. **অপেক্ষা করুন** - 5-10 সেকেন্ড

✅ **সফল হলে:** নিচে **"Success. No rows returned"** দেখাবে

❌ **Error হলে:**
- পুরো SQL কোড আবার কপি করুন
- নতুন query তে paste করুন
- আবার Run করুন

### ৫.৪ Tables চেক করুন

1. বাম পাশে **Table Editor** (📊 icon) এ ক্লিক করুন
2. আপনি এই tables দেখবেন:
   - ✅ profiles
   - ✅ courses
   - ✅ lessons
   - ✅ mock_tests
   - ✅ test_attempts
   - ✅ progress

✅ সব tables দেখলে Database setup সফল!

---

## Step 6: Project চালানো {#step-6-run-project}

### ৬.১ PowerShell খুলুন

1. **Windows Key** চাপুন
2. লিখুন: `powershell`
3. PowerShell খুলুন

### ৬.২ প্রজেক্ট ফোল্ডারে যান

```bash
cd "F:\Web Design & Development\Ielts SaaS"
```

### ৬.৩ Development Server চালান

```bash
npm run dev
```

**কি দেখবেন:**

```
  ▲ Next.js 14.2.0
  - Local:        http://localhost:3000
  - Environments: .env.local

 ✓ Ready in 2.5s
```

✅ এই মেসেজ দেখলে সফল!

❌ **Error দেখলে:**

**Error: Port 3000 already in use**
```bash
npm run dev -- -p 3001
```

**Error: Cannot find module**
```bash
npm install
npm run dev
```

**Error: Invalid environment variables**
- `.env.local` ফাইল চেক করুন
- Supabase URL এবং Key সঠিক আছে কিনা দেখুন

---

## Step 7: Browser এ দেখা {#step-7-browser}

### ৭.১ Browser খুলুন

1. **Chrome** বা **Edge** খুলুন
2. Address bar এ লিখুন: `http://localhost:3000`
3. **Enter** চাপুন

### ৭.২ Landing Page দেখবেন

আপনি দেখবেন:

```
🎯 IELTS Master

Master Your IELTS Exam with AI Precision

[Get Started] [Explore Features]
```

✅ এই পেজ দেখলে সফল! 🎉

### ৭.৩ Sign Up করুন

1. **Get Started** বাটনে ক্লিক করুন
2. Sign Up form দেখবেন
3. তথ্য দিন:
   ```
   Full Name: Your Name
   Email: your@email.com
   Password: password123
   Confirm Password: password123
   Current IELTS Level: Level 0 - Beginner
   ```
4. **Create Account** বাটনে ক্লিক করুন

### ৭.৪ Dashboard দেখবেন

Account তৈরি হলে আপনি **Dashboard** এ redirect হবেন:

```
Welcome back, Your Name!

📊 Stats:
- Current Level: Level 0
- Tests Taken: 0
- Average Band Score: N/A
- Subscription: Free
```

✅ Dashboard দেখলে সব কিছু ঠিক আছে!

---

## 🎯 এখন কি করবেন?

### ১. Explore করুন

- **My Courses** - কোর্স দেখুন
- **Mock Tests** - টেস্ট দেখুন
- **Settings** - প্রোফাইল দেখুন

### ২. Test Data যোগ করুন (Optional)

এখন database খালি আছে। আপনি চাইলে test data যোগ করতে পারেন।

**Supabase Dashboard এ যান:**
1. **Table Editor** খুলুন
2. **courses** table এ ক্লিক করুন
3. **Insert row** বাটনে ক্লিক করুন
4. Sample course data যোগ করুন:

```
title: Basic Grammar
description: Learn fundamental English grammar
level: 0
type: grammar
order_index: 1
```

5. **Save** করুন

এখন **My Courses** পেজে গেলে এই course দেখবেন!

---

## 🔧 Troubleshooting

### সমস্যা ১: Server চালু হচ্ছে না

**সমাধান:**
```bash
# PowerShell বন্ধ করুন (Ctrl + C)
# আবার চালান:
npm run dev
```

### সমস্যা ২: Login করতে পারছি না

**সমাধান:**
1. `.env.local` ফাইল চেক করুন
2. Supabase URL এবং Key সঠিক আছে কিনা দেখুন
3. Server রিস্টার্ট করুন (Ctrl + C, তারপর npm run dev)

### সমস্যা ৩: Database error

**সমাধান:**
1. Supabase Dashboard এ যান
2. SQL Editor এ আবার migration চালান
3. Tables তৈরি হয়েছে কিনা চেক করুন

### সমস্যা ৪: Page load হচ্ছে না

**সমাধান:**
1. Browser cache clear করুন (Ctrl + Shift + Delete)
2. Hard refresh করুন (Ctrl + Shift + R)
3. অন্য browser try করুন

---

## 📞 আরও সাহায্য প্রয়োজন?

যদি এখনও কোনো সমস্যা হয়:

1. **Error message টা পুরো কপি করুন**
2. **কোন ধাপে আটকে গেছেন সেটা বলুন**
3. **Screenshot নিন**
4. **আমাকে জানান**

আমি সাহায্য করব! 🚀

---

## ✅ Checklist

প্রতিটা ধাপ শেষ করার পর টিক দিন:

- [ ] Node.js ইনস্টল করেছি
- [ ] `npm install` চালিয়েছি
- [ ] Supabase account তৈরি করেছি
- [ ] Supabase project তৈরি করেছি
- [ ] `.env.local` ফাইল তৈরি করেছি
- [ ] API keys যোগ করেছি
- [ ] Database migration চালিয়েছি
- [ ] Tables তৈরি হয়েছে চেক করেছি
- [ ] `npm run dev` চালিয়েছি
- [ ] Browser এ http://localhost:3000 দেখেছি
- [ ] Sign up করেছি
- [ ] Dashboard দেখেছি

সব টিক হলে আপনি সফল! 🎉
