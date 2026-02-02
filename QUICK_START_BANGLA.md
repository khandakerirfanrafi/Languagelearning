# 🚀 দ্রুত শুরু করার গাইড (Quick Start Guide)

এই ফাইলটি পড়ুন যদি আপনি দ্রুত প্রজেক্ট চালু করতে চান।

## ✅ প্রয়োজনীয় জিনিস

1. **Node.js** (v18 বা তার উপরে)
2. **Supabase Account** (Database এর জন্য)
3. **OpenAI API Key** (AI feedback এর জন্য)
4. **Stripe Account** (Payment এর জন্য - optional)

---

## 📝 ধাপে ধাপে সেটআপ

### ধাপ ১: Node.js ইনস্টল করুন

1. https://nodejs.org/ এ যান
2. **LTS Version** ডাউনলোড করুন
3. ইনস্টল করুন
4. PowerShell খুলে চেক করুন:

```bash
node --version
npm --version
```

যদি version দেখায়, তাহলে সফল! ✅

---

### ধাপ ২: প্রজেক্ট ফোল্ডারে যান

PowerShell খুলুন এবং লিখুন:

```bash
cd "F:\Web Design & Development\Ielts SaaS"
```

---

### ধাপ ৩: Dependencies ইনস্টল করুন

```bash
npm install
```

এটি 2-3 মিনিট সময় নিতে পারে। অপেক্ষা করুন...

---

### ধাপ ৪: Environment Variables সেটআপ করুন

#### 4.1: `.env.local` ফাইল তৈরি করুন

`.env.local.example` ফাইলটি কপি করে নাম দিন `.env.local`

#### 4.2: Supabase Setup

1. https://supabase.com এ যান
2. **New Project** তৈরি করুন
3. Project name দিন: `ielts-saas`
4. Database password দিন (মনে রাখবেন!)
5. Region select করুন: `Southeast Asia (Singapore)`
6. **Create Project** ক্লিক করুন

#### 4.3: Supabase Keys নিন

1. Project Dashboard এ যান
2. **Settings** → **API** এ ক্লিক করুন
3. এই দুইটা কপি করুন:
   - `Project URL`
   - `anon public` key

#### 4.4: `.env.local` ফাইলে যোগ করুন

```env
NEXT_PUBLIC_SUPABASE_URL=আপনার_project_url_এখানে
NEXT_PUBLIC_SUPABASE_ANON_KEY=আপনার_anon_key_এখানে
```

#### 4.5: OpenAI API Key (Optional - পরে যোগ করতে পারবেন)

1. https://platform.openai.com এ যান
2. **API Keys** সেকশনে যান
3. **Create new secret key** ক্লিক করুন
4. Key কপি করুন

`.env.local` এ যোগ করুন:
```env
OPENAI_API_KEY=আপনার_openai_key_এখানে
```

---

### ধাপ ৫: Database Migration চালান

#### 5.1: Supabase SQL Editor খুলুন

1. Supabase Dashboard এ যান
2. বাম পাশে **SQL Editor** ক্লিক করুন
3. **New Query** ক্লিক করুন

#### 5.2: SQL Code কপি করুন

1. এই ফাইল খুলুন: `F:\Web Design & Development\Ielts SaaS\supabase\migrations\001_initial_schema.sql`
2. সব কোড কপি করুন (Ctrl+A, Ctrl+C)

#### 5.3: SQL চালান

1. Supabase SQL Editor তে paste করুন (Ctrl+V)
2. **Run** বাটনে ক্লিক করুন
3. সফল হলে "Success" দেখাবে ✅

---

### ধাপ ৬: Development Server চালান

PowerShell এ লিখুন:

```bash
npm run dev
```

সফল হলে দেখবেন:

```
✓ Ready in 2.5s
○ Local:   http://localhost:3000
```

---

### ধাপ ৭: Browser এ দেখুন

Browser খুলে যান: **http://localhost:3000**

আপনার landing page দেখতে পাবেন! 🎉

---

## 🎯 এখন কি করবেন?

### 1. Sign Up করুন
- **Get Started** বাটনে ক্লিক করুন
- Email ও password দিয়ে account তৈরি করুন

### 2. Dashboard দেখুন
- Login করার পর dashboard দেখবেন
- Stats, courses, mock tests দেখতে পারবেন

### 3. Explore করুন
- **My Courses** - কোর্স দেখুন
- **Mock Tests** - টেস্ট দেখুন
- **Settings** - প্রোফাইল এডিট করুন

---

## ❌ Common Errors ও সমাধান

### Error 1: `node is not recognized`
**সমস্যা:** Node.js ইনস্টল নেই

**সমাধান:**
1. Node.js ইনস্টল করুন
2. PC রিস্টার্ট করুন
3. আবার চেষ্টা করুন

---

### Error 2: `Module not found`
**সমস্যা:** Dependencies ইনস্টল হয়নি

**সমাধান:**
```bash
npm install
```

---

### Error 3: `Port 3000 is already in use`
**সমস্যা:** Port 3000 ব্যবহৃত

**সমাধান:**
```bash
npm run dev -- -p 3001
```
তারপর যান: http://localhost:3001

---

### Error 4: Supabase connection error
**সমস্যা:** Environment variables ঠিক নেই

**সমাধান:**
1. `.env.local` ফাইল চেক করুন
2. Supabase URL ও Key সঠিক আছে কিনা দেখুন
3. Server রিস্টার্ট করুন (Ctrl+C, তারপর `npm run dev`)

---

## 📂 গুরুত্বপূর্ণ ফাইল

| ফাইল | কাজ |
|------|-----|
| `app/page.tsx` | Landing page |
| `app/(auth)/login/page.tsx` | Login page |
| `app/(dashboard)/dashboard/page.tsx` | Dashboard |
| `.env.local` | API keys (গোপনীয়!) |
| `package.json` | Dependencies list |

---

## 🆘 সাহায্য প্রয়োজন?

যদি কোনো সমস্যা হয়:

1. Error message টা পুরো কপি করুন
2. আমাকে জানান
3. আমি সমাধান দেব!

---

## 🎓 পরবর্তী ধাপ

একবার প্রজেক্ট চালু হলে:

1. ✅ Landing page দেখুন
2. ✅ Sign up করুন
3. ✅ Dashboard explore করুন
4. ⏳ Timer component বানান
5. ⏳ Test modules complete করুন
6. ⏳ Stripe payment যোগ করুন

---

**শুভকামনা! 🚀**

যেকোনো প্রশ্ন থাকলে জিজ্ঞেস করুন!
