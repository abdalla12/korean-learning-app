import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isDemoMode = !supabaseUrl || !supabaseKey;

export const supabase = isDemoMode
  ? null
  : createClient(supabaseUrl, supabaseKey);

// Auth helpers
export async function signUp(email: string, password: string, name: string) {
  if (isDemoMode || !supabase) return { user: { id: 'demo', email, name }, error: null };
  const { data, error } = await supabase.auth.signUp({
    email, password, options: { data: { full_name: name } },
  });
  return { user: data.user, error };
}

export async function signIn(email: string, password: string) {
  if (isDemoMode || !supabase) return { user: { id: 'demo', email }, error: null };
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { user: data.user, error };
}

export async function signOut() {
  if (isDemoMode || !supabase) return;
  await supabase.auth.signOut();
}

export async function getUser() {
  if (isDemoMode || !supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user;
}
