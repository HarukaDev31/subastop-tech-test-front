export const env = {
  API_URL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api',
  API_KEY: process.env.NEXT_PUBLIC_API_KEY ?? 'changeme-local-dev',
} as const
