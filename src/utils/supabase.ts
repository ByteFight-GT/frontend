import { createClient } from '@supabase/supabase-js';
import { isGoAuth } from './authProvider';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = isGoAuth 
  ? null 
  : createClient(supabaseUrl, supabaseAnonKey);