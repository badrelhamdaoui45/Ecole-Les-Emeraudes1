import { createClient } from '@supabase/supabase-js';

// Safely access environment variables with a fallback to empty object
// This prevents "TypeError: import.meta.env is undefined" crashes
const env = (import.meta as any).env || {};

const supabaseUrl = env.VITE_SUPABASE_URL || '';
const supabaseKey = env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase URL or Key is missing. Please check your .env file (Local) or Environment Variables (Vercel).');
}

export const supabase = createClient(supabaseUrl, supabaseKey);