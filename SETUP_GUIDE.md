# IELTS SaaS Platform - Setup Guide

## Prerequisites Installation

### 1. Install Node.js
Download and install Node.js v18 or higher from: https://nodejs.org/

**Verify installation:**
```bash
node --version
npm --version
```

### 2. Install Project Dependencies
After Node.js is installed, run:
```bash
npm install
```

### 3. Set Up Environment Variables
Create a `.env.local` file in the root directory with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Set Up Supabase Database
1. Create a new project at https://supabase.com
2. Run the SQL migrations in `supabase/migrations/`
3. Copy your project URL and anon key to `.env.local`

### 5. Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000

## Project Structure

```
ielts-saas/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Protected dashboard pages
│   ├── api/               # API routes
│   └── page.tsx           # Landing page
├── components/            # Reusable components
│   ├── ui/               # Shadcn/UI components
│   ├── layout/           # Layout components
│   ├── courses/          # Course components
│   └── mock-tests/       # Test components
├── lib/                   # Utilities and configs
│   ├── supabase/         # Supabase client
│   ├── stripe/           # Stripe integration
│   └── ai/               # AI service layer
├── store/                 # Zustand state management
├── supabase/             # Database migrations
└── public/               # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests
