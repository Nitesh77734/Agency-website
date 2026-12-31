import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

const looksLikePlaceholder = (val) =>
  !val ||
  val.includes('your_supabase_project_url') ||
  val.includes('your_supabase_anon_key');

export const isSupabaseConfigured =
  !looksLikePlaceholder(supabaseUrl) && !looksLikePlaceholder(supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

export const STORAGE_BUCKET = 'project-media';
