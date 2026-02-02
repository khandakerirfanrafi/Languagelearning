# ⚠️ Known Issues & Fixes

## Current Status
✅ **Fixed Issues:**
- Header component `cn` function import
- ESLint configuration
- Prettier configuration

## Remaining Tasks

### 🔧 To Fix Before Running

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/
   - Version required: 18+

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Create `.env.local` file**
   - Copy `.env.local.example` to `.env.local`
   - Add your API keys

4. **Run Database Migration**
   - Execute `supabase/migrations/001_initial_schema.sql` in Supabase

### 🚧 Components to Build

These components are referenced but not yet created:

1. **Timer Component** (`components/mock-tests/Timer.tsx`)
   - Countdown timer
   - Auto-submit functionality

2. **Test Modules:**
   - `components/mock-tests/ListeningTest.tsx`
   - `components/mock-tests/ReadingTest.tsx`
   - `components/mock-tests/WritingTest.tsx`
   - `components/mock-tests/SpeakingTest.tsx`

3. **Pages:**
   - `app/(dashboard)/upgrade/page.tsx` - Pricing/upgrade page
   - `app/(dashboard)/settings/page.tsx` - User settings
   - `app/(dashboard)/progress/page.tsx` - Progress tracking
   - `app/(dashboard)/courses/[courseId]/page.tsx` - Course detail
   - `app/(dashboard)/mock-tests/[testId]/page.tsx` - Test interface
   - `app/(dashboard)/mock-tests/[testId]/results/page.tsx` - Results page

4. **Stripe Integration:**
   - `lib/stripe/client.ts`
   - `app/api/stripe/create-checkout/route.ts`
   - `app/api/stripe/webhook/route.ts`

### 📝 Expected Warnings (Safe to Ignore)

When you run `npm run dev`, you might see:

1. **Unused variables** - These are for future features
2. **Missing environment variables** - Add them to `.env.local`
3. **Experimental features** - Next.js 14 features, safe to use

### ✅ How to Verify Everything Works

After setup, test these:

1. **Landing Page**: http://localhost:3000
   - Should show hero, features, pricing

2. **Sign Up**: http://localhost:3000/signup
   - Create account with email/password
   - Or use Google OAuth

3. **Dashboard**: http://localhost:3000/dashboard
   - Should show stats after login
   - Sidebar navigation works

4. **Courses**: http://localhost:3000/courses
   - Shows course list
   - Premium courses locked for free users

5. **Mock Tests**: http://localhost:3000/mock-tests
   - Shows test list
   - Free users limited to 3 tests/month

## Error Solutions

### `Cannot find module '@/...'`
**Fix:** Run `npm install` again

### `Supabase client error`
**Fix:** Check `.env.local` has correct Supabase URL and keys

### `OpenAI API error`
**Fix:** Add valid `OPENAI_API_KEY` to `.env.local`

### TypeScript errors
**Fix:** Run `npm run build` to check for real errors vs IDE warnings

## Next Steps

1. ✅ Review `PROJECT_OVERVIEW.md` for structure
2. ✅ Follow `QUICK_START_BANGLA.md` for setup
3. ⏳ Build remaining components from task list
4. ⏳ Test all features
5. ⏳ Deploy to Vercel
