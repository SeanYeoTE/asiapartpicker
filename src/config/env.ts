const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
  openAiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY ?? '',
  appEnv: (process.env.NEXT_PUBLIC_APP_ENV ?? 'development') as 'development' | 'uat' | 'production',
} as const;

// Fail loudly at startup if required vars are missing
if (!env.supabaseUrl || !env.supabaseAnonKey) {
  throw new Error('Missing required Supabase env vars. Check .env.local against .env.example.');
}

export default env;
