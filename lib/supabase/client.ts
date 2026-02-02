import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
    // Validate environment variables
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === 'your_supabase_project_url') {
        throw new Error(
            '⚠️ Supabase credentials not configured!\n\n' +
            'Please follow these steps:\n' +
            '1. Go to https://supabase.com/dashboard\n' +
            '2. Create a new project\n' +
            '3. Go to Settings → API\n' +
            '4. Copy your Project URL and anon key\n' +
            '5. Update the .env.local file in your project root\n' +
            '6. Restart the development server\n\n' +
            'See setup_guide.md for detailed instructions.'
        )
    }

    return createBrowserClient(
        supabaseUrl,
        supabaseAnonKey
    )
}
