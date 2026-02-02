export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    email: string
                    full_name: string | null
                    subscription_tier: 'free' | 'premium'
                    current_level: number
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id: string
                    email: string
                    full_name?: string | null
                    subscription_tier?: 'free' | 'premium'
                    current_level?: number
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    email?: string
                    full_name?: string | null
                    subscription_tier?: 'free' | 'premium'
                    current_level?: number
                    created_at?: string
                    updated_at?: string
                }
            }
            courses: {
                Row: {
                    id: string
                    title: string
                    description: string
                    level: number
                    type: 'grammar' | 'vocabulary'
                    order_index: number
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    description: string
                    level: number
                    type: 'grammar' | 'vocabulary'
                    order_index: number
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string
                    level?: number
                    type?: 'grammar' | 'vocabulary'
                    order_index?: number
                    created_at?: string
                }
            }
            lessons: {
                Row: {
                    id: string
                    course_id: string
                    title: string
                    content: string
                    video_url: string | null
                    order_index: number
                    is_premium: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    course_id: string
                    title: string
                    content: string
                    video_url?: string | null
                    order_index: number
                    is_premium?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    course_id?: string
                    title?: string
                    content?: string
                    video_url?: string | null
                    order_index?: number
                    is_premium?: boolean
                    created_at?: string
                }
            }
            mock_tests: {
                Row: {
                    id: string
                    title: string
                    type: 'listening' | 'reading' | 'writing' | 'speaking'
                    difficulty: 'beginner' | 'intermediate' | 'advanced'
                    content_json: Json
                    duration_minutes: number
                    is_premium: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    type: 'listening' | 'reading' | 'writing' | 'speaking'
                    difficulty: 'beginner' | 'intermediate' | 'advanced'
                    content_json: Json
                    duration_minutes: number
                    is_premium?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    type?: 'listening' | 'reading' | 'writing' | 'speaking'
                    difficulty?: 'beginner' | 'intermediate' | 'advanced'
                    content_json?: Json
                    duration_minutes?: number
                    is_premium?: boolean
                    created_at?: string
                }
            }
            test_attempts: {
                Row: {
                    id: string
                    user_id: string
                    test_id: string
                    answers_json: Json
                    score: number
                    band_score: number
                    ai_feedback: Json | null
                    completed_at: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    test_id: string
                    answers_json: Json
                    score: number
                    band_score: number
                    ai_feedback?: Json | null
                    completed_at?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    test_id?: string
                    answers_json?: Json
                    score?: number
                    band_score?: number
                    ai_feedback?: Json | null
                    completed_at?: string
                    created_at?: string
                }
            }
            progress: {
                Row: {
                    id: string
                    user_id: string
                    lesson_id: string
                    completed: boolean
                    completed_at: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    lesson_id: string
                    completed?: boolean
                    completed_at?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    lesson_id?: string
                    completed?: boolean
                    completed_at?: string | null
                    created_at?: string
                }
            }
        }
    }
}
