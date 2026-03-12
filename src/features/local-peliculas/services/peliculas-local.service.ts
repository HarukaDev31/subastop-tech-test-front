import { apiClient } from '@/shared/lib/api-client'
import type { PaginatedResponse, ApiResponse } from '@/shared/types/api.types'
import type { PeliculaLocal, CreatePeliculaLocal, UpdatePeliculaLocal } from '../types/pelicula-local.types'
import { toStorePeliculaLocalPayload, toUpdatePeliculaLocalPayload } from '../lib/map-pelicula-local-to-api'

export const peliculasLocalService = {
  getAll: (pagina = 1, titulo?: string, perPage = 25, signal?: AbortSignal) => {
    const params = new URLSearchParams({ page: String(pagina), per_page: String(Math.min(Math.max(perPage, 1), 50)) })
    if (titulo) params.set('titulo', titulo)
    return apiClient.get<PaginatedResponse<PeliculaLocal>>(`/peliculas?${params}`, { signal })
  },
  getById: (id: number) => apiClient.get<ApiResponse<PeliculaLocal>>(`/peliculas/${id}`),
  create: (payload: CreatePeliculaLocal) =>
    apiClient.post<ApiResponse<PeliculaLocal>>('/peliculas', toStorePeliculaLocalPayload(payload)),
  update: (id: number, payload: UpdatePeliculaLocal) =>
    apiClient.put<ApiResponse<PeliculaLocal>>(`/peliculas/${id}`, toUpdatePeliculaLocalPayload(payload)),
  remove: (id: number) => apiClient.delete<void>(`/peliculas/${id}`),
}
