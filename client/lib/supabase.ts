import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

// Check if we're in development mode with placeholder values
const isDevMode = !supabaseUrl ||
                  !supabaseAnonKey ||
                  supabaseUrl === 'your_supabase_project_url' ||
                  supabaseAnonKey === 'your_supabase_anon_key'

// Mock Supabase client for development
const createMockSupabase = () => ({
  auth: {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signUp: () => Promise.resolve({
      data: { user: null },
      error: { message: 'Supabase not configured. Please connect to Supabase.' }
    }),
    signInWithPassword: () => Promise.resolve({
      data: { user: null },
      error: { message: 'Supabase not configured. Please connect to Supabase.' }
    }),
    signOut: () => Promise.resolve({ error: null }),
    resetPasswordForEmail: () => Promise.resolve({
      error: { message: 'Supabase not configured. Please connect to Supabase.' }
    })
  },
  from: () => ({
    select: () => ({ eq: () => ({ single: () => Promise.resolve({ data: null, error: null }) }) }),
    insert: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: null }) }) }),
    update: () => ({ eq: () => ({ select: () => ({ single: () => Promise.resolve({ data: null, error: null }) }) }) })
  })
})

let supabase: any

if (isDevMode) {
  console.warn('🟡 Supabase running in development mode. Please connect to Supabase to enable authentication.')
  console.warn('📝 To connect: Click "Connect to Supabase" in the MCP panel')
  supabase = createMockSupabase()
} else {
  try {
    if (!supabaseUrl.startsWith('https://')) {
      throw new Error('VITE_SUPABASE_URL must be a valid HTTPS URL starting with https://')
    }

    supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
      }
    })

    console.log('✅ Supabase connected successfully')
  } catch (error) {
    console.error('❌ Failed to create Supabase client:', error)
    supabase = createMockSupabase()
  }
}

export { supabase }
