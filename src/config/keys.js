// API keys are read from .env (copy .env.example to .env and fill it in).
// Expo SDK 49+ inlines EXPO_PUBLIC_* variables at build time.
export const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY || 'YOUR_OPENAI_API_KEY';
export const OPENWEATHER_API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY || 'YOUR_OPENWEATHER_API_KEY';
