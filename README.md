# IELTS SaaS Platform

A comprehensive AI-powered IELTS preparation platform built with Next.js 14, Supabase, and OpenAI.

## Features

- 🎯 **Multi-Level Courses**: Structured learning paths from beginner to advanced
- 🤖 **AI-Powered Feedback**: Instant essay corrections and speaking analysis using GPT-4o
- 📝 **Mock Test Engine**: Full-length practice tests for all four IELTS components
- 📊 **Progress Tracking**: Detailed analytics and performance insights
- 💳 **Freemium Model**: Free tier with premium upgrade options via Stripe
- 🔐 **Secure Authentication**: Email/password and Google OAuth via Supabase

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Shadcn/UI
- **Backend**: Next.js API Routes (Serverless)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI**: OpenAI GPT-4o & Whisper
- **Payments**: Stripe
- **State Management**: Zustand
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account
- OpenAI API key
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/khandakerirfanrafi/Languagelearning.git
   cd ielts-saas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.local.example` to `.env.local` and fill in your API keys:
   ```bash
   cp .env.local.example .env.local
   ```

4. **Set up Supabase database**
   
   Run the SQL migration in your Supabase project:
   ```bash
   # Navigate to your Supabase project SQL editor
   # Copy and run the contents of supabase/migrations/001_initial_schema.sql
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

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

## Features Roadmap

### Phase 1: Foundation ✅
- [x] Project setup with Next.js 14
- [x] Supabase integration
- [x] Authentication system
- [x] Dashboard layout

### Phase 2: Core Features 🚧
- [x] Courses listing
- [x] Mock tests interface
- [x] AI integration (Writing & Speaking)
- [ ] Timer component
- [ ] Results display

### Phase 3: Advanced Features 📋
- [ ] Stripe payment integration
- [ ] Admin panel
- [ ] Analytics dashboard
- [ ] Mobile responsiveness

### Phase 4: Polish & Launch 🎨
- [ ] Performance optimization
- [ ] E2E testing
- [ ] Deployment to Vercel

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For support, email support@ieltsmaster.com or join our Discord community.
