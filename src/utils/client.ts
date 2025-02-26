import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
    let { NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY } = process.env;
    if (!NEXT_PUBLIC_SUPABASE_URL || !NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        NEXT_PUBLIC_SUPABASE_URL = 'https://example.com';
        NEXT_PUBLIC_SUPABASE_ANON_KEY = 'example-key';
    }
    return createBrowserClient(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY);
  }