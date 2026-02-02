# 🎯 IELTS SaaS Platform - প্রজেক্ট ওভারভিউ

## 📁 প্রজেক্ট স্ট্রাকচার (সহজ ভাষায়)

```
F:/Web Design & Development/Ielts SaaS/
│
├── 📄 package.json              # সব dependencies এর তালিকা
├── 📄 next.config.js            # Next.js কনফিগারেশন
├── 📄 tailwind.config.ts        # Tailwind CSS সেটিংস
├── 📄 tsconfig.json             # TypeScript সেটিংস
├── 📄 .env.local.example        # Environment variables এর উদাহরণ
├── 📄 README.md                 # প্রজেক্ট ডকুমেন্টেশন
│
├── 📂 app/                      # মূল অ্যাপ্লিকেশন
│   ├── 📄 layout.tsx            # রুট লেআউট (সব পেজে common)
│   ├── 📄 page.tsx              # হোম/ল্যান্ডিং পেজ
│   ├── 📄 globals.css           # গ্লোবাল CSS স্টাইল
│   │
│   ├── 📂 (auth)/               # Authentication পেজগুলো
│   │   ├── login/page.tsx       # লগইন পেজ
│   │   └── signup/page.tsx      # সাইনআপ পেজ
│   │
│   ├── 📂 (dashboard)/          # Dashboard পেজগুলো (লগইন করার পর)
│   │   ├── layout.tsx           # Dashboard লেআউট
│   │   ├── dashboard/page.tsx   # মূল Dashboard
│   │   ├── courses/page.tsx     # কোর্স লিস্ট
│   │   └── mock-tests/page.tsx  # মক টেস্ট লিস্ট
│   │
│   ├── 📂 api/                  # Backend API routes
│   │   ├── ai/
│   │   │   ├── analyze-writing/route.ts   # Writing analysis API
│   │   │   └── analyze-speaking/route.ts  # Speaking analysis API
│   │   └── auth/
│   │       └── callback/route.ts          # OAuth callback
│   │
├── 📂 components/               # Reusable components
│   ├── 📂 ui/                   # UI components (Button, Card, Input)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── input.tsx
│   │
│   └── 📂 layout/               # Layout components
│       ├── Header.tsx           # টপ হেডার
│       └── Sidebar.tsx          # সাইড নেভিগেশন
│
├── 📂 lib/                      # Helper functions ও utilities
│   ├── 📂 supabase/             # Database connection
│   │   ├── client.ts            # Browser client
│   │   ├── server.ts            # Server client
│   │   └── database.types.ts   # Database types
│   │
│   ├── 📂 ai/                   # AI integration
│   │   └── service.ts           # OpenAI service
│   │
│   └── utils.ts                 # Common utilities
│
├── 📂 supabase/                 # Database migrations
│   └── migrations/
│       └── 001_initial_schema.sql  # Database schema
│
└── 📂 node_modules/             # Installed packages (npm install এর পর তৈরি হবে)
```

---

## 🔑 মূল ফাইলগুলোর কাজ

### 1️⃣ **Landing Page** (প্রথম পেজ)
📄 `app/page.tsx`
- হোম পেজ যেখানে features, pricing দেখানো হয়
- এখানে "Get Started" বাটন আছে

### 2️⃣ **Authentication** (লগইন/সাইনআপ)
📄 `app/(auth)/login/page.tsx` - লগইন পেজ
📄 `app/(auth)/signup/page.tsx` - সাইনআপ পেজ
- Email/Password দিয়ে লগইন
- Google দিয়ে লগইন

### 3️⃣ **Dashboard** (লগইন করার পর)
📄 `app/(dashboard)/dashboard/page.tsx`
- User এর stats দেখায়
- Recent tests দেখায়
- Quick actions

### 4️⃣ **Courses** (কোর্স সিস্টেম)
📄 `app/(dashboard)/courses/page.tsx`
- সব কোর্স দেখায়
- Level অনুযায়ী filter
- Premium/Free access control

### 5️⃣ **Mock Tests** (পরীক্ষা)
📄 `app/(dashboard)/mock-tests/page.tsx`
- Listening, Reading, Writing, Speaking tests
- Timer সহ
- AI feedback

### 6️⃣ **AI Integration** (AI ফিডব্যাক)
📄 `lib/ai/service.ts` - OpenAI integration
📄 `app/api/ai/analyze-writing/route.ts` - Writing analysis
📄 `app/api/ai/analyze-speaking/route.ts` - Speaking analysis

### 7️⃣ **Database** (ডাটাবেস)
📄 `supabase/migrations/001_initial_schema.sql`
- Users, Courses, Tests, Results এর table
- Security policies

---

## 🚀 কিভাবে চালাবেন

### ধাপ ১: Node.js ইনস্টল করুন
https://nodejs.org/ থেকে ডাউনলোড করুন

### ধাপ ২: Dependencies ইনস্টল করুন
```bash
cd "F:\Web Design & Development\Ielts SaaS"
npm install
```

### ধাপ ৩: Environment Variables সেটআপ করুন
`.env.local` ফাইল তৈরি করুন এবং API keys যোগ করুন:
```env
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
OPENAI_API_KEY=your_openai_key
```

### ধাপ ৪: Database Migration চালান
Supabase dashboard এ SQL চালান

### ধাপ ৫: Server চালান
```bash
npm run dev
```

### ধাপ ৬: Browser এ দেখুন
http://localhost:3000

---

## 📊 ফিচার লিস্ট

✅ **সম্পন্ন:**
- ✓ Landing page with pricing
- ✓ Login/Signup (Email + Google)
- ✓ Dashboard with stats
- ✓ Courses listing
- ✓ Mock tests listing
- ✓ AI Writing analysis
- ✓ AI Speaking analysis
- ✓ Database schema
- ✓ Authentication system

⏳ **বাকি আছে:**
- ⏳ Timer component
- ⏳ Test modules (Listening, Reading, Writing, Speaking)
- ⏳ Stripe payment integration
- ⏳ Admin panel
- ⏳ Results page with charts

---

## 🛠️ Technology Stack

| Component | Technology |
|-----------|-----------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| AI | OpenAI GPT-4o, Whisper |
| Payments | Stripe |
| UI | Shadcn/UI |

---

## 📞 সাহায্য প্রয়োজন?

যদি কোনো error আসে বা কিছু বুঝতে সমস্যা হয়, আমাকে জানান!

**Common Errors:**
1. `node is not recognized` → Node.js ইনস্টল করুন
2. `Module not found` → `npm install` চালান
3. `Port 3000 in use` → `npm run dev -- -p 3001` চালান
