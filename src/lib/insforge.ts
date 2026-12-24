import { createClient as createInsForgeClient } from '@insforge/sdk';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';

const rawUrl = (
  process.env.NEXT_PUBLIC_INSFORGE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  ''
).trim();

const rawAnonKey = (
  process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  ''
).trim();

// A valid project URL must start with http:// or https://
export const isValidInsForgeUrl = rawUrl.startsWith('http://') || rawUrl.startsWith('https://');

// Detect if user accidentally placed the API access key (ik_...) as the URL
export const isKeyPastedAsUrl = rawUrl.startsWith('ik_') || rawUrl.startsWith('anon_');

export const isInsForgeLive =
  isValidInsForgeUrl &&
  !rawUrl.includes('mock-project.supabase.co') &&
  Boolean(rawAnonKey && rawAnonKey !== 'mock-anon-key');

export const isInsForgeConfigured = (): boolean => isInsForgeLive;
export const isInsForgeKeyMisconfigured = (): boolean => isKeyPastedAsUrl;

export const insforgeUrl = isValidInsForgeUrl ? rawUrl : 'https://mock-project.supabase.co';
export const insforgeAnonKey = rawAnonKey || 'mock-anon-key';

/**
 * Official InsForge SDK client for Viksit Bharat 2047
 */
export const insforge = isInsForgeLive
  ? createInsForgeClient({
      baseUrl: rawUrl,
      anonKey: rawAnonKey,
    })
  : null;

/**
 * Supabase-compatible client fallback
 */
export const supabase = createSupabaseClient(insforgeUrl, insforgeAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
