/**
 * Environment variables configuration
 * 
 * This file provides type-safe access to environment variables.
 * In production, these should be set in your hosting environment.
 * For local development, use a .env file.
 */

// OpenAI API key - this should be set in the environment
export const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

// OpenAI API endpoint - defaults to the standard endpoint
export const OPENAI_API_ENDPOINT = import.meta.env.VITE_OPENAI_API_ENDPOINT || 'https://api.openai.com/v1';

// Default model to use
export const DEFAULT_MODEL = import.meta.env.VITE_OPENAI_DEFAULT_MODEL || 'gpt-4o';

// Whether we're in development mode
export const IS_DEV = import.meta.env.DEV;

// Function to check if required environment variables are set
export function validateEnv(): boolean {
  if (!OPENAI_API_KEY) {
    console.warn('VITE_OPENAI_API_KEY is not set. API calls will fail.');
    return false;
  }
  return true;
}
