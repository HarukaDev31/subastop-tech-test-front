import { env } from '@/config/env'

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type RequestOptions = {
  signal?: AbortSignal
}

async function request<T>(
  path: string,
  method: HttpMethod = 'GET',
  body?: unknown,
  options?: RequestOptions
): Promise<T> {
  const res = await fetch(`${env.API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-API-KEY': env.API_KEY,
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    signal: options?.signal,
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Error desconocido' }))
    throw new Error((error as { message?: string }).message ?? `HTTP ${res.status}`)
  }

  return res.json() as Promise<T>
}

export const apiClient = {
  get:    <T>(path: string, options?: RequestOptions) => request<T>(path, 'GET', undefined, options),
  post:   <T>(path: string, body: unknown, options?: RequestOptions) => request<T>(path, 'POST', body, options),
  put:    <T>(path: string, body: unknown, options?: RequestOptions) => request<T>(path, 'PUT', body, options),
  delete: <T>(path: string, options?: RequestOptions) => request<T>(path, 'DELETE', undefined, options),
}
