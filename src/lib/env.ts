export const OPENAI_API_KEY = process.env.NEXT_PUBLIC_OPENAI_API_KEY ?? '';
export const OPENAI_API_ENDPOINT = process.env.NEXT_PUBLIC_OPENAI_API_ENDPOINT ?? 'https://api.openai.com/v1';
export const DEFAULT_MODEL = process.env.NEXT_PUBLIC_OPENAI_DEFAULT_MODEL ?? 'gpt-4o';
export const IS_DEV = process.env.NODE_ENV === 'development';

export function validateEnv(): boolean {
  if (!OPENAI_API_KEY) {
    console.warn('NEXT_PUBLIC_OPENAI_API_KEY is not set. API calls will fail.');
    return false;
  }
  return true;
}
