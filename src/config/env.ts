export const env = {
  // En Docker: el navegador debe llamar al host (localhost:8000),
  // pero el SSR dentro del contenedor necesita una URL interna (http://nginx/api).
  API_URL:
    (typeof window === 'undefined'
      ? (process.env.INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL)
      : process.env.NEXT_PUBLIC_API_URL) ?? 'http://localhost:8000/api',
  API_KEY: process.env.NEXT_PUBLIC_API_KEY ?? 'changeme-local-dev',
} as const
