import { createClient } from '@supabase/supabase-js';
import { Database } from './database.types';

/**
 * Supabase client authenticated with the SECRET key. It bypasses Row Level
 * Security, so use it only in trusted server code (route handlers, server
 * actions) and never expose its results unfiltered.
 *
 * Import from "@super/supabase/admin" — it is deliberately not re-exported
 * from the package root so it cannot end up in a browser bundle by accident.
 */
export function createAdminSupabaseClient() {
  if (typeof window !== 'undefined') {
    throw new Error('createAdminSupabaseClient must only be used on the server.');
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !secretKey) {
    throw new Error(
      'Missing Env Variables: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY must be defined.'
    );
  }

  return createClient<Database>(supabaseUrl, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
